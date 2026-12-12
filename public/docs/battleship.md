## Battleship Bot

A single-player Battleship web game where a player deploys a fleet and battles a neural-network-powered AI. The project combines a Flask REST API, a Python game engine, trained placement and targeting models, and a browser-based interface.

### Features

- 10x10 Battleship board with the standard five ships
- Manual ship placement with horizontal/vertical orientation controls
- AI ship placement
- Neural-network-based shot selection with tactical follow-up for unresolved hits
- Hit, miss, sunk-ship, victory, and defeat rendering
- Snapshot-based API mutations for stateless game flow
- NumPy checkpoint support for inference without TensorFlow

### Technology

- **Backend:** Python, Flask
- **AI and game engine:** NumPy
- **Web interface:** HTML, CSS, JavaScript
- **Model formats:** TensorFlow `.h5` or NumPy `.npz`

The trained NumPy checkpoints included in `AI/checkpoints/` allow the web app to run without TensorFlow.

### Project Structure

```text
backend/
  main.py                 Flask application entry point
  app/routes.py           HTTP routes
  app/services/gameLogic.py
                            Placement and fire operations
frontend/
  templates/              Jinja/HTML templates
  static/                 JavaScript and CSS
game/
  game.py                 Board, ship, turn, and rule logic
AI/
  agent.py                PlacementNet and TargetingNet wrapper
  trainer.py              Genetic-algorithm training runner
  model.py                TensorFlow/NumPy model implementations
  checkpoints/            Saved trained weights
docs/
  GAME_AI_SOFTWARE_ARCHITECTURE.md
  BACKEND_INTEGRATION.md
  FRONTEND_INTEGRATION.md
```

### Requirements

- Python 3.10 or newer
- Flask
- NumPy

TensorFlow is not required to play. It is only needed to train with TensorFlow `.h5` checkpoints.

### Run Locally

From the project root:

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt

cd backend
PYTHONPATH=.. python main.py
```

Open <http://127.0.0.1:5000>.

The server runs in Flask debug mode by default. Stop it with `Ctrl+C`.

### Playing

1. Select a ship from the placement panel.
2. Choose horizontal or vertical orientation.
3. Click a cell on **Your Fleet** to deploy the ship.
4. Place Carrier, Battleship, Cruiser, Submarine, and Destroyer.
5. Select a target on **Enemy Fleet** and confirm the shot.
6. The player and AI shots are resolved in the same battle request.

Each ship is represented once placement is complete. Hit, miss, sunk, and game-over states are rendered on the boards.

### API

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` or `POST` | `/api/game/new` | Creates a game and places the AI fleet |
| `POST` | `/api/game/place-ship` | Places one human ship |
| `POST` | `/api/game/fire` | Fires a player shot and optionally resolves the AI turn |

#### Start a game

```bash
curl -X POST http://127.0.0.1:5000/api/game/new
```

#### Place a ship

```json
{
  "snapshot": {},
  "player": 1,
  "ship": "Carrier",
  "row": 0,
  "col": 0,
  "orientation": 0
}
```

`orientation` is `0` for horizontal and `1` for vertical.

#### Fire

```json
{
  "snapshot": {},
  "player": 1,
  "row": 4,
  "col": 7,
  "ai_player": 2,
  "autoResolveAiTurn": true
}
```

The API returns an updated `snapshot` and player-safe state. The snapshot is the authoritative representation used to restore a `Game` across requests.

### Train the AI

Run the neuroevolution trainer from the project root:

```bash
python -m AI.trainer
```

Training configuration lives in `AI/config.py`. The trainer uses NumPy by default and falls back to TensorFlow/Keras when TensorFlow is available.

For TensorFlow training or `.h5` checkpoint generation:

```bash
python -m pip install tensorflow
python -m AI.trainer
```

To export existing `.h5` checkpoints as NumPy `.npz` files:

```bash
python AI/export_npz_checkpoints.py --checkpoints-dir AI/checkpoints
```

### Design Documents

- [Software architecture](docs/GAME_AI_SOFTWARE_ARCHITECTURE.md)
- [Backend integration](backend/BACKEND_INTEGRATION.md)
- [Frontend integration](frontend/FRONTEND_INTEGRATION.md)

### License

Released under the [MIT License](LICENSE).
### **You can view the Repository here:**
*[https://github.com/Voidyll/Battleship-Bot]*
