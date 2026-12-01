#!/usr/bin/env node
/**
 * Noodles Analyzer (unslop-xyz/noodles port for Node.js & TypeScript AST)
 * Parses .ts/.tsx/.js/.jsx source files, builds the function call graph
 * (including nested game loop functions inside minigame engines),
 * enriches nodes & edges with human-readable descriptions, splits deep branches
 * into [+] drill-down Mermaid sub-diagrams, and outputs viewer_bundle.json + viewer.html.
 */

import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const SKIP_DIRS = new Set([
  '.git',
  'node_modules',
  'dist',
  'build',
  '.agents',
  '.claude',
  'public'
]);

const SUPPORTED_EXTS = new Set(['.ts', '.tsx', '.js', '.jsx']);

const MAX_NODES_PER_DIAGRAM = 18;
const BRANCH_SIZE_THRESHOLD = 5;
const HIGH_INDEGREE_THRESHOLD = 3;

const STYLE_DEFS = [
  '    classDef start fill:#e0f2f1,stroke:#00897b,stroke-width:2.5px,color:#004d40',
  '    classDef process fill:#e3f2fd,stroke:#1e88e5,stroke-width:2px,color:#0d47a1',
  '    classDef endpoint fill:#fce4ec,stroke:#e53935,stroke-width:2px,color:#880e4f',
  '    classDef updated fill:#fff9c4,stroke:#f9a825,stroke-width:2px,color:#f57f17',
  '    classDef new fill:#c8e6c9,stroke:#43a047,stroke-width:2px,color:#1b5e20'
].join('\n');

const SEMANTIC_VERB_MAP = {
  bootstrapApp: ['Bootstrap Application', 'Entry point that initializes HocGiChoiNayApp on DOMContentLoaded.'],
  'HocGiChoiNayApp.constructor': ['Initialize App State', 'Loads subjects, saved lesson packs, active pack, and renders initial step.'],
  'TactileSoundEngine.constructor': ['Init Web Audio Engine', 'Restores persisted mute state from localStorage for Web Audio synthesizer.'],
  render: ['Render Active Wizard Screen', 'Unmounts previous game, renders header stepper and current step screen, and binds events.'],
  renderCurrentStepScreen: ['Route Wizard Step View', 'Dispatches rendering to Step 1 (Subject/Grade), Step 2 (Unit/Editor), Step 3 (Game Lobby), or Step 4 (Play).'],
  renderStep1SubjectAndGrade: ['Render Step 1: Subject & Grade', 'Displays subject cards and Grade 1–9 cards for curriculum selection.'],
  renderStep2UnitAndEditor: ['Render Step 2: Unit & Editor', 'Displays separated Units for the active Grade plus inline item add/remove editor.'],
  renderStep3PickGame: ['Render Step 3: 7-Game Lobby', 'Displays the 7 tactile cartoon minigame cards for the selected Unit.'],
  renderStep4PlayGame: ['Render Step 4: Focused Game Arena', 'Renders the minimal game topbar and mounts the active minigame canvas.'],
  renderJsonAiModal: ['Render JSON & AI Generator Modal', 'Displays quick raw-note builder, AI System Prompt generator, and JSON Schema validator.'],
  renderAddSubjectModal: ['Render Custom Subject Modal', 'Displays form to extend the platform with new subjects (Physics, Biology, History...).'],
  renderAiImageModal: ['Render Visual Mode Config Modal', 'Configures Offline Tactile SVG Card vs Pollinations AI Cartoon image hook.'],
  renderArchitectureModal: ['Render Noodles Codebase Map', 'Embeds the interactive Noodles call-graph diagram viewer inside the app.'],
  bindEvents: ['Bind UI & Wizard Events', 'Attaches event listeners for stepper navigation, subject/grade/unit selection, and modals.'],
  handleSelectSubject: ['Select Active Subject', 'Switches current subject, syncs matching grade pack, and re-renders Step 1.'],
  handleSelectGrade: ['Select Grade (1–9) & Advance', 'Selects Grade 1–9, loads its separated units, and transitions to Step 2.'],
  handleSelectUnit: ['Select Unit Lesson Pack', 'Loads the chosen Unit pack for the active Grade and updates state.'],
  handleDeleteUnit: ['Delete Unit Lesson Pack', 'Deletes a unit from the current grade while keeping at least 1 unit safe.'],
  handleLaunchGameFromUnit: ['Advance from Unit to Game Lobby', 'Selects the target Unit and transitions to Step 3 (7-Game Lobby).'],
  handleLaunchMinigame: ['Launch Chosen Minigame', 'Sets active minigame ID and transitions to Step 4 (Focused Game Arena).'],
  handleCreateCustomItem: ['Add Custom Knowledge Item', 'Creates a new LessonItem in the active Unit and synthesizes updated train tracks.'],
  handleQuickBuildJson: ['Generate Pack from Raw Notes', 'Parses pipe-delimited teacher notes into a validated LessonPack with distractors and tracks.'],
  handleValidateAndApplyJson: ['Validate & Apply Custom JSON', 'Runs strict schema validation on editor JSON and loads the pack if valid.'],
  mountActiveMinigame: ['Mount Selected Minigame Engine', 'Dispatches container mounting to one of the 7 interactive simulation minigames.'],
  mountWordTyperGame: ['Game 1: Đoán Hình Gõ Chữ', 'Mounts Picture & Clue Word Typer with scrambled wooden letter tiles and keyboard input.'],
  mountFlipMatchGame: ['Game 2: Lật Thẻ Ghép Cặp', 'Mounts 3D Cartoon Card Flip & Match with peek helper and safe-failure bounce.'],
  mountConceptPopGame: ['Game 3: Bong Bóng Khái Niệm', 'Mounts physics loop for floating concept bubbles and central target dock.'],
  mountSortingJarsGame: ['Game 4: Hũ Phân Loại', 'Derives dynamic glass jars from jar_bucket values and handles drag/tap sorting.'],
  mountChainTrainGame: ['Game 5: Đoàn Tàu Nối Chuỗi', 'Mounts steam locomotive and sequential carriage coupling assembly yard.'],
  mountWhackMoleGame: ['Game 6: Đập Chuột Khái Niệm', 'Mounts 6-burrow garden where hardhat moles pop up holding concept placards.'],
  mountBalanceScaleGame: ['Game 7: Cân Đòn Cân Bằng', 'Mounts laboratory balance scale where candidate weights balance the left clue pan.'],
  validateLessonPack: ['Validate Unified JSON Schema', 'Verifies lesson_id, meta, items, and train_tracks with Vietnamese diagnostic errors.'],
  synthesizeTrainTracksFromItems: ['Auto-Synthesize Train Tracks', 'Generates 3-carriage knowledge chain tracks from lesson items when tracks are omitted.'],
  buildAISystemPrompt: ['Build AI Lesson System Prompt', 'Creates schema-enforcing system prompt for ChatGPT/Gemini/Claude lesson generation.'],
  buildUnitCatalogPack: ['Build Curriculum Unit Pack', 'Constructs a TopicCatalogPack for Grades 1–9 (Global Success & Kết nối tri thức).'],
  topicCatalogToLessonPack: ['Clone Topic into LessonPack', 'Converts a starter TopicCatalogPack into a mutable runtime LessonPack.'],
  loadSavedLessonPacks: ['Load All Saved Lesson Packs', 'Reads and validates persisted lesson packs from localStorage, merging all 78 starter units.'],
  upsertLessonPack: ['Save / Update Lesson Pack', 'Inserts or updates a LessonPack in localStorage and sets it as active.'],
  deleteLessonPack: ['Delete Saved Lesson Pack', 'Removes a pack by ID from localStorage with starter pack fallback.'],
  resetStarterPacks: ['Reset All 78 Starter Units', 'Restores localStorage to the default Grades 1–9 curriculum units.'],
  loadActiveLessonPack: ['Load Current Active Pack', 'Restores the last active LessonPack from localStorage.'],
  saveActiveLessonPack: ['Persist Active Lesson Pack', 'Saves current active LessonPack state to localStorage.'],
  loadAllSubjects: ['Load Built-in & Custom Subjects', 'Merges English, Chemistry/KHTN, Math with user-created subjects from localStorage.'],
  addCustomSubject: ['Register New Custom Subject', 'Persists an extensible subject definition into localStorage.'],
  renderItemVisualHTML: ['Render Bespoke SVG Visual Card', 'Renders ai_cartoon, formula_card, or math_visual with bespoke SVG art and AI image hook.'],
  renderSubjectSvgIllustration: ['Draw Bespoke Subject SVG Art', 'Generates crisp vector laboratory/geometric/editorial SVG art for each visual mode.'],
  getGeneratedImageUrl: ['Resolve AI Cartoon Image URL', 'Builds Pollinations/custom endpoint URL from visual.prompt when AI mode is enabled.'],
  getImageGenConfig: ['Load Image Generation Config', 'Reads offline SVG vs AI image provider settings from localStorage.'],
  saveImageGenConfig: ['Save Image Generation Config', 'Persists image provider configuration to localStorage.'],
  playPop: ['Synthesize Bubble Pop SFX', 'Web Audio API frequency sweep upward for tactile clicks and bubble pops.'],
  playCardFlip: ['Synthesize Wooden Tile Flip SFX', 'Web Audio API crisp triangle wave envelope for card flips.'],
  playBubbleChime: ['Synthesize Marimba Success Chime', 'Web Audio API ascending C5-E5-G5-C6 arpeggio on correct match.'],
  playSpringBounce: ['Synthesize Safe-Failure Boing SFX', 'Web Audio API LFO-modulated spring bounce + soft thud on mismatch.'],
  playCouplerLock: ['Synthesize Train Coupler Lock SFX', 'Web Audio API mechanical latch chime when a carriage locks onto the train.'],
  playTrainWhistle: ['Synthesize Steam Train Whistle', 'Web Audio API dual-burst harmonic chord whistle on train launch.'],
  speak: ['Speak Text via Web Speech TTS', 'Pronounces English vocabulary or Vietnamese clues using browser speechSynthesis.'],
  toggleMute: ['Toggle Global Audio Mute', 'Mutes/unmutes Web Audio synthesizer and speechSynthesis, persisting preference.']
};

function sanitizeId(raw) {
  return String(raw).replace(/[^a-zA-Z0-9_]/g, '_');
}

function sanitizeText(text) {
  return String(text || '')
    .replace(/"/g, "'")
    .replace(/\n/g, ' ')
    .replace(/\r/g, '')
    .replace(/\|/g, '/')
    .replace(/`/g, "'");
}

function makeShortLabel(nodeId) {
  if (!nodeId.includes('::')) return nodeId;
  const [filePart, funcPart] = nodeId.split('::');
  let p = filePart.replace(/\\/g, '/');
  if (p.startsWith('src/')) p = p.slice(4);
  p = p.replace(/\.(ts|tsx|js|jsx|py)$/, '');
  return `${p}:${funcPart}`;
}

function humanizeFunctionName(qualifiedName, filePath) {
  if (SEMANTIC_VERB_MAP[qualifiedName]) {
    return SEMANTIC_VERB_MAP[qualifiedName];
  }
  const bare = qualifiedName.split('.').pop() || qualifiedName;
  if (SEMANTIC_VERB_MAP[bare]) {
    return SEMANTIC_VERB_MAP[bare];
  }
  const parentPrefix = qualifiedName.includes('.')
    ? qualifiedName.split('.')[0].replace(/^mount/, '').replace(/Game$/, '') + ': '
    : '';
  const words = bare
    .replace(/^_/, '')
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/_/g, ' ');
  const cap = words.charAt(0).toUpperCase() + words.slice(1);
  return [`${parentPrefix}${cap}`, `Executes ${qualifiedName} in ${filePath}.`];
}

function humanizeEdgeLabel(calleeId) {
  const qualified = calleeId.split('::').pop() || calleeId;
  if (SEMANTIC_VERB_MAP[qualified]) {
    return SEMANTIC_VERB_MAP[qualified][0].toLowerCase();
  }
  const bare = qualified.split('.').pop() || qualified;
  if (SEMANTIC_VERB_MAP[bare]) {
    return SEMANTIC_VERB_MAP[bare][0].toLowerCase();
  }
  return bare.replace(/([a-z0-9])([A-Z])/g, '$1 $2').toLowerCase();
}

function iterSourceFiles(dirPath, rootPath, results = []) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      iterSourceFiles(full, rootPath, results);
    } else if (entry.isFile() && SUPPORTED_EXTS.has(path.extname(entry.name))) {
      results.push(full);
    }
  }
  return results;
}

export function buildCallGraph(repoPath) {
  const absRepo = path.resolve(repoPath);
  const files = iterSourceFiles(absRepo, absRepo);

  const funcDefs = new Map();
  const nameToIndices = new Map();

  for (const filePath of files) {
    const relPath = path.relative(absRepo, filePath).replace(/\\/g, '/');
    const code = fs.readFileSync(filePath, 'utf8');
    const sf = ts.createSourceFile(filePath, code, ts.ScriptTarget.Latest, true);

    function visitForDefs(node, scopeStack = []) {
      if (ts.isClassDeclaration(node) && node.name) {
        const clsName = node.name.text;
        ts.forEachChild(node, (child) => visitForDefs(child, [...scopeStack, clsName]));
        return;
      }

      let funcName = null;
      let funcNode = null;

      if (ts.isFunctionDeclaration(node) && node.name) {
        funcName = node.name.text;
        funcNode = node;
      } else if (ts.isMethodDeclaration(node) && node.name && ts.isIdentifier(node.name)) {
        funcName = node.name.text;
        funcNode = node;
      } else if (ts.isConstructorDeclaration(node) && scopeStack.length > 0) {
        funcName = 'constructor';
        funcNode = node;
      } else if (
        ts.isVariableDeclaration(node) &&
        ts.isIdentifier(node.name) &&
        node.initializer &&
        (ts.isArrowFunction(node.initializer) || ts.isFunctionExpression(node.initializer)) &&
        scopeStack.length === 0
      ) {
        funcName = node.name.text;
        funcNode = node.initializer;
      }

      // Register top-level functions, class methods, AND named inner FunctionDeclarations ( up to depth 1 inside mount*Game)
      if (funcName && funcNode && scopeStack.length <= 1) {
        const qualified = [...scopeStack, funcName].join('.');
        const index = `${relPath}::${qualified}`;
        if (!funcDefs.has(index)) {
          const line = sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1;
          funcDefs.set(index, {
            filePath,
            relPath,
            qualifiedName: qualified,
            bareName: funcName,
            scopePrefix: scopeStack.join('.'),
            line,
            node: funcNode,
            sourceFile: sf
          });
          if (!nameToIndices.has(funcName)) {
            nameToIndices.set(funcName, []);
          }
          nameToIndices.get(funcName).push(index);
        }
        // Recurse into top-level functions so named inner helper functions inside mount*Game are discovered!
        if (scopeStack.length === 0 && funcNode.body) {
          ts.forEachChild(funcNode.body, (child) => visitForDefs(child, [funcName]));
        }
        return;
      }

      ts.forEachChild(node, (child) => visitForDefs(child, scopeStack));
    }

    visitForDefs(sf);
  }

  // Phase 2: Collect calls inside each function (stopping at child FunctionDeclarations that are registered as their own nodes)
  const callGraphMap = new Map();
  const isReturnedMap = new Map();
  const callRowMap = new Map();

  for (const [index, def] of funcDefs.entries()) {
    const calls = [];
    const sf = def.sourceFile;

    function collectCalls(node) {
      // Stop recursing into nested named FunctionDeclarations that are their own node in funcDefs
      if (ts.isFunctionDeclaration(node) && node.name && node !== def.node) {
        const childQualified = `${def.qualifiedName}.${node.name.text}`;
        const childIndex = `${def.relPath}::${childQualified}`;
        if (funcDefs.has(childIndex)) {
          return;
        }
      }

      if (ts.isCallExpression(node)) {
        let calleeName = null;
        let hasReceiver = false;
        const expr = node.expression;
        if (ts.isIdentifier(expr)) {
          calleeName = expr.text;
        } else if (ts.isPropertyAccessExpression(expr) && ts.isIdentifier(expr.name)) {
          calleeName = expr.name.text;
          hasReceiver = true;
        }
        if (calleeName) {
          const isReturned = !(node.parent && ts.isExpressionStatement(node.parent));
          const row = sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1;
          calls.push({ calleeName, hasReceiver, isReturned, row });
        }
      } else if (ts.isNewExpression(node)) {
        const expr = node.expression;
        if (ts.isIdentifier(expr)) {
          const clsName = expr.text;
          const ctorIndices = (nameToIndices.get('constructor') || []).filter((id) =>
            id.includes(`::${clsName}.constructor`)
          );
          if (ctorIndices.length > 0) {
            const row = sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1;
            calls.push({ directTarget: ctorIndices[0], isReturned: true, row });
          }
        }
      }
      ts.forEachChild(node, collectCalls);
    }

    if (def.node.body) {
      collectCalls(def.node.body);
    }

    const connections = new Map();
    for (const c of calls) {
      let matched = [];
      if (c.directTarget) {
        matched = [c.directTarget];
      } else if (c.calleeName && nameToIndices.has(c.calleeName)) {
        const candidates = nameToIndices.get(c.calleeName);
        // 1. Prefer same-file functions in the same scope (e.g. mountFlipMatchGame.render)
        const sameFile = candidates.filter((cand) => cand.startsWith(`${def.relPath}::`));
        if (sameFile.length > 0) {
          matched = sameFile;
        } else {
          // 2. Across files: only match exported top-level functions or public singleton methods (never match another class's private .render())
          matched = candidates.filter((cand) => {
            const qName = cand.split('::')[1] || '';
            if (!c.hasReceiver && qName.includes('.')) {
              return false; // bare function call foo() cannot call Class.foo() in another file
            }
            return true;
          });
        }
      }
      for (const calleeIdx of matched) {
        if (calleeIdx === index) continue;
        if (connections.has(calleeIdx)) {
          const prev = connections.get(calleeIdx);
          connections.set(calleeIdx, {
            isReturned: prev.isReturned || c.isReturned,
            row: Math.min(prev.row, c.row)
          });
        } else {
          connections.set(calleeIdx, { isReturned: c.isReturned, row: c.row });
        }
      }
    }

    const sortedCallees = Array.from(connections.keys()).sort();
    callGraphMap.set(index, sortedCallees);
    for (const [calleeIdx, info] of connections.entries()) {
      isReturnedMap.set(`${index}-->${calleeIdx}`, info.isReturned);
      callRowMap.set(`${index}-->${calleeIdx}`, info.row);
    }
  }

  // Phase 3: Reverse callers map & node classification
  const callersMap = new Map();
  for (const [callerIdx, callees] of callGraphMap.entries()) {
    for (const calleeIdx of callees) {
      if (!callersMap.has(calleeIdx)) callersMap.set(calleeIdx, []);
      callersMap.get(calleeIdx).push(callerIdx);
    }
  }

  const startPoints = [];
  const endPoints = [];
  const orphans = [];
  const nodes = [];
  const edges = [];

  for (const index of Array.from(callGraphMap.keys()).sort()) {
    const def = funcDefs.get(index);
    const callees = callGraphMap.get(index) || [];
    const callers = (callersMap.get(index) || []).sort();
    const hasOut = callees.length > 0;
    const hasIn = callers.length > 0;

    let nodeType = 'orphan';
    if (hasOut && hasIn) {
      nodeType = 'process';
    } else if (hasOut) {
      nodeType = 'start_point';
      startPoints.push(index);
    } else if (hasIn) {
      nodeType = 'end_point';
      endPoints.push(index);
    } else {
      nodeType = 'orphan';
      orphans.push(index);
    }

    const [humanName, humanDesc] = humanizeFunctionName(def.qualifiedName, def.relPath);

    nodes.push({
      id: index,
      name: humanName,
      description: humanDesc,
      type: nodeType,
      tag: 'source',
      status: 'unchanged',
      line: def.line,
      callers,
      callees
    });

    const calleesByRow = [...callees].sort(
      (a, b) => (callRowMap.get(`${index}-->${a}`) || 0) - (callRowMap.get(`${index}-->${b}`) || 0)
    );

    calleesByRow.forEach((calleeIdx, seq) => {
      const key = `${index}-->${calleeIdx}`;
      edges.push({
        from: index,
        to: calleeIdx,
        label: humanizeEdgeLabel(calleeIdx),
        description: `Calls ${calleeIdx.split('::').pop()} during ${humanName}.`,
        is_returned: Boolean(isReturnedMap.get(key)),
        index: seq
      });
    });
  }

  return {
    callGraph: { nodes, edges },
    startPoints,
    endPoints,
    orphans
  };
}

export function buildDiagrams(callGraph, startPoints) {
  const excludeIds = new Set(
    callGraph.nodes
      .filter((n) => n.tag === 'test' || n.type === 'orphan')
      .map((n) => n.id)
  );
  const nodes = callGraph.nodes.filter((n) => !excludeIds.has(n.id));
  const edges = callGraph.edges.filter((e) => !excludeIds.has(e.from) && !excludeIds.has(e.to));
  const validStartPoints = startPoints.filter((sp) => !excludeIds.has(sp));

  const nodeIndex = new Map(nodes.map((n) => [n.id, n]));
  const edgeIndex = new Map();
  for (const e of edges) {
    if (!edgeIndex.has(e.from)) edgeIndex.set(e.from, []);
    edgeIndex.get(e.from).push(e);
  }

  const allNodeIds = new Set(nodeIndex.keys());
  const reachable = collectReachable(validStartPoints, edgeIndex, allNodeIds);

  if (reachable.size === 0) {
    return { main: 'graph LR\n', sub_diagrams: {} };
  }

  if (reachable.size <= MAX_NODES_PER_DIAGRAM) {
    return {
      main: renderFlat(reachable, edgeIndex, nodeIndex),
      sub_diagrams: {}
    };
  }

  const protectedMainNodes = new Set(validStartPoints);
  for (const sp of validStartPoints) {
    for (const e of edgeIndex.get(sp) || []) {
      protectedMainNodes.add(e.to);
      if (e.to.endsWith('.constructor')) {
        for (const ce of edgeIndex.get(e.to) || []) {
          if (ce.to.endsWith('.render')) protectedMainNodes.add(ce.to);
        }
      }
    }
  }

  const rawSubRoots = computeSubRoots(reachable, edgeIndex, BRANCH_SIZE_THRESHOLD);
  const subRoots = new Set(Array.from(rawSubRoots).filter((r) => !protectedMainNodes.has(r)));
  const mainNodes = collectMainDiagramNodes(validStartPoints, edgeIndex, reachable, subRoots);

  const subDiagramNodeSets = new Map();
  for (const rootId of Array.from(subRoots).sort()) {
    subDiagramNodeSets.set(
      rootId,
      collectSubDiagramNodes(rootId, edgeIndex, reachable, subRoots)
    );
  }

  splitHighIndegreeEndNodes(reachable, edgeIndex, nodeIndex, mainNodes, subDiagramNodeSets);

  const activeMainSubRoots = new Set(
    Array.from(subRoots).filter((r) => mainNodes.has(r))
  );
  const mainMmd = renderFlat(mainNodes, edgeIndex, nodeIndex, activeMainSubRoots);

  const subDiagrams = {};
  for (const rootId of Array.from(subRoots).sort()) {
    const subNodes = subDiagramNodeSets.get(rootId);
    const name = uniqueSubName(rootId, nodeIndex, subDiagrams);
    const nested = new Set(
      Array.from(subRoots).filter((r) => subNodes.has(r) && r !== rootId)
    );
    subDiagrams[name] = renderFlat(subNodes, edgeIndex, nodeIndex, nested);
  }

  return { main: mainMmd, sub_diagrams: subDiagrams };
}

function collectReachable(entryIds, edgeIndex, scope) {
  const reachable = new Set();
  const stack = [...entryIds];
  while (stack.length > 0) {
    const nid = stack.pop();
    if (reachable.has(nid) || !scope.has(nid)) continue;
    reachable.add(nid);
    for (const e of edgeIndex.get(nid) || []) {
      if (scope.has(e.to)) stack.push(e.to);
    }
  }
  return reachable;
}

function computeSubRoots(reachable, edgeIndex, threshold) {
  const WHITE = 0, GRAY = 1, BLACK = 2;
  const color = new Map();
  for (const nid of reachable) color.set(nid, WHITE);
  const branchSize = new Map();
  const subRoots = new Set();

  function dfs(nid) {
    if (!reachable.has(nid)) return 0;
    if (color.get(nid) === BLACK) {
      return subRoots.has(nid) ? 1 : branchSize.get(nid);
    }
    if (color.get(nid) === GRAY) return 1;

    color.set(nid, GRAY);
    const outEdges = (edgeIndex.get(nid) || [])
      .filter((e) => reachable.has(e.to))
      .sort((a, b) => (a.index || 0) - (b.index || 0));

    const seen = new Set();
    let total = 1;
    for (const e of outEdges) {
      if (!seen.has(e.to)) {
        seen.add(e.to);
        total += dfs(e.to);
      }
    }

    branchSize.set(nid, total);
    color.set(nid, BLACK);

    if (total > threshold) {
      subRoots.add(nid);
      return 1;
    }
    return total;
  }

  for (const nid of reachable) {
    if (color.get(nid) === WHITE) dfs(nid);
  }
  return subRoots;
}

function collectMainDiagramNodes(entryIds, edgeIndex, reachable, subRoots) {
  const nodes = new Set();
  const stack = [...entryIds];
  while (stack.length > 0) {
    const nid = stack.pop();
    if (nodes.has(nid) || !reachable.has(nid)) continue;
    nodes.add(nid);
    if (subRoots.has(nid)) continue;
    for (const e of edgeIndex.get(nid) || []) {
      if (reachable.has(e.to)) stack.push(e.to);
    }
  }
  return nodes;
}

function collectSubDiagramNodes(rootId, edgeIndex, reachable, subRoots) {
  const nodes = new Set();
  const stack = [rootId];
  while (stack.length > 0) {
    const nid = stack.pop();
    if (nodes.has(nid) || !reachable.has(nid)) continue;
    nodes.add(nid);
    if (nid !== rootId && subRoots.has(nid)) continue;
    for (const e of edgeIndex.get(nid) || []) {
      if (reachable.has(e.to)) stack.push(e.to);
    }
  }
  return nodes;
}

function splitHighIndegreeEndNodes(reachable, edgeIndex, nodeIndex, mainNodes, subDiagramNodeSets) {
  const callersOf = new Map();
  for (const nid of reachable) {
    for (const e of edgeIndex.get(nid) || []) {
      if (reachable.has(e.to)) {
        if (!callersOf.has(e.to)) callersOf.set(e.to, new Set());
        callersOf.get(e.to).add(nid);
      }
    }
  }

  for (const nid of Array.from(mainNodes)) {
    const node = nodeIndex.get(nid);
    if (!node || node.type !== 'end_point') continue;
    const callers = callersOf.get(nid) || new Set();
    if (callers.size <= HIGH_INDEGREE_THRESHOLD) continue;

    for (const subNodes of subDiagramNodeSets.values()) {
      const hasCallerInSub = Array.from(callers).some((c) => subNodes.has(c));
      if (hasCallerInSub) subNodes.add(nid);
    }
    mainNodes.delete(nid);
  }
}

function uniqueSubName(rootId, nodeIndex, existing) {
  const node = nodeIndex.get(rootId);
  const base = sanitizeId(node?.name || rootId.split('::').pop());
  if (!(base in existing)) return base;
  let i = 2;
  while (`${base}_${i}` in existing) i++;
  return `${base}_${i}`;
}

function formatMermaidNode(node, hasSub = false) {
  const mid = sanitizeId(node.id);
  let label = sanitizeText(node.name || makeShortLabel(node.id));
  if (hasSub) label += ' [+]';

  let shape = `["${label}"]`;
  let cls = 'process';
  if (node.type === 'start_point') {
    shape = `{{"${label}"}}`;
    cls = 'start';
  } else if (node.type === 'end_point') {
    shape = `(["${label}"])`;
    cls = 'endpoint';
  }
  return `${mid}${shape}:::${cls}`;
}

function formatMermaidEdge(fromId, toId, edge) {
  const sfrom = sanitizeId(fromId);
  const sto = sanitizeId(toId);
  const arrow = edge?.is_returned ? '-.->' : '-->';
  const label = sanitizeText(edge?.label || '');
  if (label) {
    return `${sfrom} ${arrow}|"${label}"| ${sto}`;
  }
  return `${sfrom} ${arrow} ${sto}`;
}

function renderFlat(nodeIds, edgeIndex, nodeIndex, subRoots = new Set()) {
  const sortedIds = Array.from(nodeIds).sort();
  const lines = ['graph LR', STYLE_DEFS];

  for (const nid of sortedIds) {
    const node = nodeIndex.get(nid);
    if (node) {
      lines.push(`    ${formatMermaidNode(node, subRoots.has(nid))}`);
    }
  }
  for (const nid of sortedIds) {
    if (subRoots.has(nid)) {
      lines.push(`    style ${sanitizeId(nid)} stroke-width:4px`);
    }
  }
  const emitted = new Set();
  for (const nid of sortedIds) {
    for (const e of edgeIndex.get(nid) || []) {
      if (nodeIds.has(e.to)) {
        const key = `${e.from}-->${e.to}`;
        if (!emitted.has(key)) {
          emitted.add(key);
          lines.push(`    ${formatMermaidEdge(e.from, e.to, e)}`);
        }
      }
    }
  }
  return lines.join('\n') + '\n';
}

export function buildViewerBundle(callGraph, diagramsObj) {
  const diagrams = {
    main: diagramsObj.main,
    ...diagramsObj.sub_diagrams
  };

  const id_map = {};
  const nodes = {};
  for (const node of callGraph.nodes) {
    const sanitized = sanitizeId(node.id);
    id_map[sanitized] = node.id;
    const parts = node.id.split('::');
    nodes[node.id] = {
      name: node.name || parts[parts.length - 1],
      description: node.description || '',
      type: node.type || 'process',
      tag: node.tag || 'source',
      file_path: parts.length > 1 ? parts[0] : '',
      function: parts[parts.length - 1],
      status: node.status || 'unchanged',
      update: ''
    };
  }

  const edges = {};
  for (const edge of callGraph.edges) {
    const key = `${sanitizeId(edge.from)} -> ${sanitizeId(edge.to)}`;
    edges[key] = {
      label: edge.label || '',
      description: edge.description || '',
      args: '',
      condition: null,
      is_returned: Boolean(edge.is_returned),
      index: edge.index ?? 0
    };
  }

  const availableDiagrams = new Set(Object.keys(diagrams));
  const mermaidIdToSub = {};
  for (const node of callGraph.nodes) {
    const name = node.name || node.id.split('::').pop();
    const sanitizedName = sanitizeId(name);
    const mermaidId = sanitizeId(node.id);
    if (availableDiagrams.has(sanitizedName)) {
      mermaidIdToSub[mermaidId] = sanitizedName;
    } else {
      for (let i = 2; i < 10; i++) {
        if (availableDiagrams.has(`${sanitizedName}_${i}`)) {
          mermaidIdToSub[mermaidId] = `${sanitizedName}_${i}`;
          break;
        }
      }
    }
  }

  const navigation = {};
  for (const [diagName, source] of Object.entries(diagrams)) {
    const nav = {};
    for (const line of source.split('\n')) {
      const stripped = line.trim();
      const match = stripped.match(/^(\w+)\s*[\(\[\{"']/);
      if (!match) continue;
      const mid = match[1];
      if (mermaidIdToSub[mid] && mermaidIdToSub[mid] !== diagName) {
        nav[mid] = mermaidIdToSub[mid];
      }
    }
    if (Object.keys(nav).length > 0) {
      navigation[diagName] = nav;
    }
  }

  return { diagrams, navigation, nodes, edges, id_map };
}

export function generateViewerHtml(bundle) {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Noodles Interactive Codebase Viewer — Học Gì Chơi Nấy</title>
<script src="https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.min.js"></script>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: 'Nunito', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: #FAF7F0;
    color: #231912;
    height: 100vh;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  #breadcrumb-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 10px 16px;
    background: #F2ECE1;
    border-bottom: 2px solid #231912;
    flex-shrink: 0;
  }
  .bar-left {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }
  #back-btn, #reset-zoom-btn {
    background: #E9C46A;
    border: 2px solid #231912;
    color: #231912;
    font-weight: 800;
    padding: 4px 12px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 13px;
    box-shadow: 0 2px 0 #231912;
  }
  #back-btn:disabled { opacity: 0.35; cursor: default; box-shadow: none; }
  #breadcrumb {
    display: flex;
    align-items: center;
    gap: 4px;
    flex-wrap: wrap;
    font-size: 14px;
    font-weight: 700;
  }
  .crumb {
    color: #0d47a1;
    cursor: pointer;
    padding: 3px 8px;
    border-radius: 6px;
    background: #e3f2fd;
    border: 1.5px solid #231912;
  }
  .crumb.current {
    background: #B7E4C7;
    color: #231912;
    cursor: default;
    font-weight: 800;
  }
  .crumb-sep { color: #68594E; margin: 0 3px; font-weight: 900; }
  #diagram-area {
    flex: 1;
    overflow: hidden;
    position: relative;
    cursor: grab;
    background-image: radial-gradient(#d8cbb3 1px, transparent 1px);
    background-size: 20px 20px;
  }
  #diagram-area.panning { cursor: grabbing; }
  #svg-container {
    position: absolute;
    transform-origin: 0 0;
  }
  #svg-container .node.clickable { cursor: pointer; }
  #svg-container .node.clickable:hover rect,
  #svg-container .node.clickable:hover polygon {
    filter: brightness(0.95);
    stroke-width: 3.5px !important;
  }
  #tooltip {
    display: none;
    position: fixed;
    z-index: 1000;
    background: #FAF7F0;
    border: 2px solid #231912;
    border-radius: 10px;
    padding: 12px 14px;
    max-width: 400px;
    font-size: 13px;
    line-height: 1.45;
    box-shadow: 0 4px 0 #231912;
    pointer-events: none;
  }
  #tooltip .tt-name { font-weight: 800; font-size: 14px; color: #231912; margin-bottom: 4px; }
  #tooltip .tt-badge {
    display: inline-block;
    font-size: 11px;
    padding: 1px 7px;
    border-radius: 99px;
    margin-left: 6px;
    font-weight: 800;
    border: 1.5px solid #231912;
  }
  #tooltip .tt-badge.start_point { background: #e0f2f1; color: #004d40; }
  #tooltip .tt-badge.process { background: #e3f2fd; color: #0d47a1; }
  #tooltip .tt-badge.end_point { background: #fce4ec; color: #880e4f; }
  #tooltip .tt-desc { color: #555; margin-bottom: 6px; font-weight: 600; }
  #tooltip .tt-file { color: #68594E; font-size: 12px; font-family: monospace; background: #F2ECE1; padding: 2px 6px; border-radius: 4px; }
  #legend {
    position: absolute;
    top: 12px;
    right: 12px;
    z-index: 100;
    background: rgba(250, 247, 240, 0.96);
    border: 2px solid #231912;
    border-radius: 10px;
    padding: 10px 14px;
    font-size: 12px;
    font-weight: 700;
    color: #231912;
    box-shadow: 0 3px 0 #231912;
  }
  #legend .legend-row { display: flex; align-items: center; gap: 8px; height: 22px; }
  #legend .legend-sep { border-top: 1.5px dashed #d8cbb3; margin: 6px 0; }
  #legend .legend-hint { color: #68594E; font-size: 11px; }
</style>
</head>
<body>
<div id="breadcrumb-bar">
  <div class="bar-left">
    <button id="back-btn" disabled>&larr; Quay lại (Esc)</button>
    <div id="breadcrumb"></div>
  </div>
  <button id="reset-zoom-btn">Căn giữa sơ đồ</button>
</div>
<div id="diagram-area">
  <div id="svg-container"></div>
  <div id="legend">
    <div style="font-weight:900; margin-bottom:4px;">NOODLES CALL GRAPH</div>
    <div class="legend-row">
      <svg width="20" height="16" viewBox="0 0 20 16"><polygon points="5,0 15,0 20,8 15,16 5,16 0,8" fill="#e0f2f1" stroke="#00897b" stroke-width="1.5"/></svg>
      <span>Điểm bắt đầu (Start Point)</span>
    </div>
    <div class="legend-row">
      <svg width="20" height="16" viewBox="0 0 20 16"><rect x="1" y="1" width="18" height="14" fill="#e3f2fd" stroke="#1e88e5" stroke-width="1.5"/></svg>
      <span>Luồng xử lý (Process)</span>
    </div>
    <div class="legend-row">
      <svg width="20" height="16" viewBox="0 0 20 16"><rect x="1" y="1" width="18" height="14" rx="7" fill="#fce4ec" stroke="#e53935" stroke-width="1.5"/></svg>
      <span>Đích / Tiện ích (End Point)</span>
    </div>
    <div class="legend-sep"></div>
    <div class="legend-row">
      <span style="font-size:11px;font-weight:900;color:#0d47a1;width:20px;text-align:center">[+]</span>
      <span>Bấm để mở sơ đồ nhánh con</span>
    </div>
    <div class="legend-sep"></div>
    <div class="legend-hint">• Kéo chuột để di chuyển (Pan)</div>
    <div class="legend-hint">• Lăn chuột để phóng to/thu nhỏ</div>
    <div class="legend-hint">• Di chuột lên nút để xem File::Hàm</div>
  </div>
</div>
<div id="tooltip"></div>
<script>
(function() {
  function escapeHtml(str) {
    if (str == null) return '';
    const div = document.createElement('div');
    div.textContent = String(str);
    return div.innerHTML;
  }
  const DATA = ${JSON.stringify(bundle)};
  let navStack = [];
  let currentDiagram = null;
  let zoom = 1, panX = 0, panY = 0, isPanning = false, panStartX = 0, panStartY = 0, panStartPanX = 0, panStartPanY = 0;
  const MIN_ZOOM = 0.15, MAX_ZOOM = 4.5;
  const area = document.getElementById('diagram-area');
  const container = document.getElementById('svg-container');
  const tooltip = document.getElementById('tooltip');
  const breadcrumb = document.getElementById('breadcrumb');
  const backBtn = document.getElementById('back-btn');
  const resetZoomBtn = document.getElementById('reset-zoom-btn');

  mermaid.initialize({
    startOnLoad: false,
    theme: 'default',
    flowchart: { curve: 'basis', useMaxWidth: false },
    securityLevel: 'strict'
  });

  let renderCounter = 0;
  async function renderDiagram(name) {
    currentDiagram = name;
    const source = DATA.diagrams[name];
    if (!source) return;
    renderCounter++;
    try {
      const { svg } = await mermaid.render('mermaid-' + renderCounter, source);
      container.innerHTML = svg;
      resetView();
      attachInteractions();
    } catch (err) {
      container.innerHTML = '<p style="padding:30px;color:#c62828">Render error: ' + err.message + '</p>';
    }
  }

  function resetView() {
    zoom = 1; panX = 0; panY = 0;
    container.style.transform = 'none';
    const svgEl = container.querySelector('svg');
    if (svgEl) {
      svgEl.style.maxWidth = 'none';
      svgEl.style.height = 'auto';
      const svgRect = svgEl.getBoundingClientRect();
      const areaRect = area.getBoundingClientRect();
      if (svgRect.width > 0 && svgRect.height > 0) {
        const scaleX = areaRect.width / svgRect.width;
        const scaleY = areaRect.height / svgRect.height;
        zoom = Math.min(scaleX, scaleY, 1.35) * 0.88;
        panX = (areaRect.width - svgRect.width * zoom) / 2;
        panY = (areaRect.height - svgRect.height * zoom) / 2;
      }
    }
    applyTransform();
  }

  function applyTransform() {
    container.style.transform = 'translate(' + panX + 'px, ' + panY + 'px) scale(' + zoom + ')';
  }

  function extractNodeId(nodeEl) {
    const id = nodeEl.id || '';
    const match = id.match(/^flowchart-(.+)-\\d+$/);
    if (match) return match[1];
    return nodeEl.dataset ? nodeEl.dataset.id : null;
  }

  function attachInteractions() {
    const svgEl = container.querySelector('svg');
    if (!svgEl) return;
    const nav = DATA.navigation[currentDiagram] || {};
    svgEl.querySelectorAll('.node').forEach(nodeEl => {
      const mermaidId = extractNodeId(nodeEl);
      if (!mermaidId) return;
      const originalId = DATA.id_map[mermaidId];
      const meta = originalId ? DATA.nodes[originalId] : null;
      nodeEl.addEventListener('mouseenter', e => {
        if (!meta) {
          tooltip.innerHTML = '<div class="tt-name">' + escapeHtml(mermaidId) + '</div>';
        } else {
          const badge = '<span class="tt-badge ' + escapeHtml(meta.type) + '">' + escapeHtml(meta.type.replace('_', ' ')) + '</span>';
          tooltip.innerHTML = '<div class="tt-name">' + escapeHtml(meta.name) + badge + '</div>' +
            (meta.description ? '<div class="tt-desc">' + escapeHtml(meta.description) + '</div>' : '') +
            (meta.file_path ? '<div class="tt-file">' + escapeHtml(meta.file_path) + ' :: ' + escapeHtml(meta.function) + '()</div>' : '');
        }
        tooltip.style.display = 'block';
      });
      nodeEl.addEventListener('mousemove', e => {
        tooltip.style.left = Math.min(window.innerWidth - 360, e.clientX + 14) + 'px';
        tooltip.style.top = Math.min(window.innerHeight - 130, e.clientY + 14) + 'px';
      });
      nodeEl.addEventListener('mouseleave', () => { tooltip.style.display = 'none'; });

      if (nav[mermaidId]) {
        nodeEl.classList.add('clickable');
        nodeEl.addEventListener('click', e => {
          e.stopPropagation();
          tooltip.style.display = 'none';
          navigateTo(nav[mermaidId], meta ? meta.name : nav[mermaidId]);
        });
      }
    });
  }

  function navigateTo(diagramName, title) {
    navStack.push({ name: diagramName, title: title || diagramName });
    renderDiagram(diagramName);
    updateBreadcrumb();
  }

  function navigateBack() {
    if (navStack.length <= 1) return;
    navStack.pop();
    renderDiagram(navStack[navStack.length - 1].name);
    updateBreadcrumb();
  }

  function updateBreadcrumb() {
    backBtn.disabled = navStack.length <= 1;
    breadcrumb.innerHTML = navStack.map((item, i) => {
      const sep = i > 0 ? '<span class="crumb-sep">›</span>' : '';
      const cls = i === navStack.length - 1 ? 'crumb current' : 'crumb';
      return sep + '<span class="' + cls + '" data-idx="' + i + '">' + escapeHtml(item.title) + '</span>';
    }).join('');
    breadcrumb.querySelectorAll('.crumb:not(.current)').forEach(el => {
      el.addEventListener('click', () => {
        const idx = parseInt(el.dataset.idx, 10);
        navStack = navStack.slice(0, idx + 1);
        renderDiagram(navStack[navStack.length - 1].name);
        updateBreadcrumb();
      });
    });
  }

  backBtn.addEventListener('click', navigateBack);
  resetZoomBtn.addEventListener('click', resetView);

  area.addEventListener('mousedown', e => {
    if (e.button !== 0 || e.target.closest('.node')) return;
    isPanning = true;
    area.classList.add('panning');
    panStartX = e.clientX; panStartY = e.clientY;
    panStartPanX = panX; panStartPanY = panY;
    e.preventDefault();
  });
  window.addEventListener('mousemove', e => {
    if (!isPanning) return;
    panX = panStartPanX + (e.clientX - panStartX);
    panY = panStartPanY + (e.clientY - panStartY);
    applyTransform();
  });
  window.addEventListener('mouseup', () => { isPanning = false; area.classList.remove('panning'); });

  area.addEventListener('wheel', e => {
    e.preventDefault();
    const rect = area.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    const factor = Math.pow(1.1, -e.deltaY / 50);
    const newZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom * factor));
    panX = mx - (mx - panX) * (newZoom / zoom);
    panY = my - (my - panY) * (newZoom / zoom);
    zoom = newZoom;
    applyTransform();
  }, { passive: false });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') navigateBack();
  });

  setTimeout(() => navigateTo('main', 'Kiến trúc tổng thể (Main Flow)'), 0);
})();
</script>
</body>
</html>`;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'))) {
  const args = process.argv.slice(2);
  const targetRepo = args.find((a) => !a.startsWith('--')) || '.';
  let outDir = path.join(targetRepo, 'public', 'noodles');
  const outIdx = args.indexOf('--output-dir');
  if (outIdx !== -1 && args[outIdx + 1]) {
    outDir = args[outIdx + 1];
  }

  fs.mkdirSync(outDir, { recursive: true });
  const { callGraph, startPoints, endPoints, orphans } = buildCallGraph(targetRepo);
  const diagramsObj = buildDiagrams(callGraph, startPoints);
  const bundle = buildViewerBundle(callGraph, diagramsObj);
  const html = generateViewerHtml(bundle);

  fs.writeFileSync(path.join(outDir, 'call_graph.json'), JSON.stringify(callGraph, null, 2));
  fs.writeFileSync(path.join(outDir, 'start_points.json'), JSON.stringify(startPoints, null, 2));
  fs.writeFileSync(path.join(outDir, 'end_points.json'), JSON.stringify(endPoints, null, 2));
  fs.writeFileSync(path.join(outDir, 'orphans.json'), JSON.stringify(orphans, null, 2));
  fs.writeFileSync(path.join(outDir, 'diagram_main.mmd'), diagramsObj.main);
  for (const [subName, subContent] of Object.entries(diagramsObj.sub_diagrams)) {
    fs.writeFileSync(path.join(outDir, `diagram_${subName}.mmd`), subContent);
  }
  fs.writeFileSync(path.join(outDir, 'viewer_bundle.json'), JSON.stringify(bundle, null, 2));
  fs.writeFileSync(path.join(outDir, 'viewer.html'), html);

  console.log(`Noodles analysis complete -> ${path.resolve(outDir)}`);
  console.log(`  Nodes: ${callGraph.nodes.length} | Edges: ${callGraph.edges.length}`);
  console.log(`  Start points: ${startPoints.length} | End points: ${endPoints.length} | Orphans: ${orphans.length}`);
  console.log(`  Sub-diagrams: ${Object.keys(diagramsObj.sub_diagrams).length}`);
}
