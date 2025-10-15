# Pathfinding Visualizer

A world-class, interactive web application to visualize A* and Dijkstra’s pathfinding algorithms on a grid. Built with p5.js for dynamic rendering and Tailwind CSS for a modern, responsive design.

## Features
- **Interactive Grid**: Set start/end points, draw walls, and visualize pathfinding.
- **Animated Pathfinding**: Step-by-step animations for A* and Dijkstra’s algorithms with robust error handling.
- **Responsive Design**: Sleek UI with dark/light theme toggle, gradients, and hover effects.
- **Real-Time Feedback**: Info panel shows algorithm status, path length, and error messages (e.g., blocked points).
- **Clean Code**: Modular JavaScript with reliable pathfinding logic.

## Demo
Try it live at [https://your-username.github.io/pathfinding-visualizer](https://your-username.github.io/pathfinding-visualizer).

![Demo GIF](assets/demo.gif)

## Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/pathfinding-visualizer.git
   ```
2. Open `index.html` in a modern browser (no server required).

## Usage
1. Press 's' to set the start point (green), 'e' for the end point (red), or 'w' to draw walls (black). Click or drag to place.
2. Select A* or Dijkstra’s algorithm and adjust animation speed with the slider (10–500ms).
3. Click "Find Path" to visualize the pathfinding process.
4. Use "Clear Grid" to remove walls or "Reset Points" to restore default start/end.
5. Toggle dark/light mode with "Toggle Theme".

## Tech Stack
- **Frontend**: HTML, JavaScript, p5.js (grid visualization)
- **Styling**: Tailwind CSS (responsive, modern design)
- **Fonts**: Inter (via Tailwind)

## Algorithm Complexity
- A*: O((V + E) log V) with Manhattan distance heuristic
- Dijkstra’s: O((V + E) log V)
- Space: O(V) for grid storage

## Future Enhancements
- Add more algorithms (e.g., BFS, Greedy Best-First).
- Support diagonal movements or weighted grids.
- Include maze generation algorithms.

## License
MIT License