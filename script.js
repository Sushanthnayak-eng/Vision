document.getElementById("simulateBtn").addEventListener("click", () => {
  const n = parseInt(document.getElementById("n").value);
  const m = parseInt(document.getElementById("m").value);
  const edgesText = document.getElementById("edges").value.trim();

  if (!n || !m || !edgesText) {
    document.getElementById("result-text").innerText = "⚠️ Please fill all inputs!";
    return;
  }

  const edges = edgesText.split("\n").map(line => line.trim().split(" ").map(Number));
  const graph = new Map();

  // Build adjacency list
  for (let [u, v] of edges) {
    if (!graph.has(u)) graph.set(u, []);
    graph.get(u).push(v);
  }

  const destroyed = new Set();
  const targets = [];

  while (destroyed.size < n) {
    let bestNode = null;
    let bestReach = 0;

    for (let i = 1; i <= n; i++) {
      if (!destroyed.has(i)) {
        const reach = getReachable(i, graph, destroyed).size;
        if (reach > bestReach) {
          bestReach = reach;
          bestNode = i;
        }
      }
    }

    if (!bestNode) break;
    targets.push(bestNode);
    for (let node of getReachable(bestNode, graph, destroyed)) destroyed.add(node);
  }

  document.getElementById("result-text").innerText = 
    `💣 Minimum systems to destroy: ${targets.length}\n🎯 Targets: ${targets.join(", ")}`;
});

function getReachable(start, graph, destroyed) {
  const visited = new Set();
  const queue = [start];
  while (queue.length) {
    const node = queue.shift();
    if (!destroyed.has(node) && !visited.has(node)) {
      visited.add(node);
      if (graph.has(node)) queue.push(...graph.get(node));
    }
  }
  return visited;
}
