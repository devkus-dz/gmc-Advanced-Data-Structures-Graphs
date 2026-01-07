class Graph {
  constructor(isDirected = false) {
    this.adjacencyList = new Map();
    this.isDirected = isDirected;
  }

  // Adds a vertex to the graph.
  addVertex(vertex) {
    if (!vertex) throw new Error("Vertex name cannot be empty.");
    if (!this.adjacencyList.has(vertex)) {
      this.adjacencyList.set(vertex, []);
    }
  }

  
  // Adds an edge between two vertices.
  addEdge(v1, v2) {
    try {
      // Ensure both vertices exist
      if (!this.adjacencyList.has(v1)) this.addVertex(v1);
      if (!this.adjacencyList.has(v2)) this.addVertex(v2);

      // Add connection
      this.adjacencyList.get(v1).push(v2);

      // If undirected, add the reverse connection
      if (!this.isDirected) {
        this.adjacencyList.get(v2).push(v1);
      }
    } catch (error) {
      console.error(`Failed to add edge: ${error.message}`);
    }
  }

 
  // Removes an edge between two vertices.
  removeEdge(v1, v2) {
    if (!this.adjacencyList.has(v1) || !this.adjacencyList.has(v2)) {
      console.warn("One or both vertices do not exist.");
      return;
    }

    this.adjacencyList.set(
      v1,
      this.adjacencyList.get(v1).filter((v) => v !== v2)
    );

    if (!this.isDirected) {
      this.adjacencyList.set(
        v2,
        this.adjacencyList.get(v2).filter((v) => v !== v1)
      );
    }
  }


  // Checks if an edge exists between two vertices.
  hasEdge(v1, v2) {
    if (!this.adjacencyList.has(v1)) return false;
    return this.adjacencyList.get(v1).includes(v2);
  }

  // Display the adjacency list.
  printGraph() {
    for (let [vertex, neighbors] of this.adjacencyList) {
      console.log(`${vertex} -> ${neighbors.join(", ")}`);
    }
  }


  // BFS (Breadth-First Search)
  bfs(startNode) {
    if (!this.adjacencyList.has(startNode)) {
      console.error("Start node not found.");
      return;
    }

    const visited = new Set();
    const queue = [startNode];
    const result = [];

    visited.add(startNode);

    while (queue.length > 0) {
      const vertex = queue.shift(); // Dequeue
      result.push(vertex);

      const neighbors = this.adjacencyList.get(vertex);
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor); // Enqueue
        }
      }
    }
    console.log(`BFS Order: ${result.join(" -> ")}`);
    return result;
  }


  // DFS (Depth-First Search)
  dfs(startNode) {
    if (!this.adjacencyList.has(startNode)) {
      console.error("Start node not found.");
      return;
    }

    const visited = new Set();
    const result = [];

    const traverse = (vertex) => {
      visited.add(vertex);
      result.push(vertex);

      const neighbors = this.adjacencyList.get(vertex);
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          traverse(neighbor);
        }
      }
    };

    traverse(startNode);
    console.log(`DFS Order: ${result.join(" -> ")}`);
    return result;
  }
}


// Initialize Graph => false (undirected)
const myGraph = new Graph(false); 

// Building the Graph
myGraph.addEdge("A", "B");
myGraph.addEdge("A", "C");
myGraph.addEdge("B", "D");
myGraph.addEdge("C", "D");

console.log("--- Graph Structure ---");
myGraph.printGraph();

console.log("\n--- Traversal Testing ---");

myGraph.bfs("A"); 

myGraph.dfs("A");

// Error Handling Test
console.log("\n--- Error Handling Test ---");
myGraph.bfs("Z");