# Codebase Structure

## Directory Layout

```
/
├── src/
│   ├── remote_script/              # Python Remote Script (runs inside Ableton Live)
│   │   ├── __init__.py            # Entry point with create_instance()
│   │   └── LiveState.py           # Main controller with socket server
│   └── hammerspoon/               # Lua automation scripts
│       ├── ableton.lua            # Entry point - loads all modules
│       ├── app_watcher.lua        # Detect Live open/close
│       ├── config.lua             # Configuration (timeouts, etc.)
│       ├── live_state.lua         # Socket communication with Remote Script
│       ├── status_check.lua       # Connection verification
│       ├── utils.lua              # createSequence, createDoubleTap helpers
│       └── keys/                  # Keybinding modules
│           ├── navigation.lua     # gg, G commands with eventtap monitoring
│           ├── editing.lua        # dd, za commands
│           └── views.lua          # Browser toggle
├── README.md                       # Comprehensive documentation
└── INSTALLATION.md                 # Legacy (merged into README)
```

## Key Files

### Python Remote Script

**LiveState.py** (300+ lines):
- `LiveState` class extends `ControlSurface`
- Socket server runs in daemon thread
- Command handlers execute in main thread via `schedule_message()`
- Observers for view changes (Session/Arrangement)
- Command registry pattern for modularity

### Hammerspoon Scripts

**ableton.lua**: Loads all keybinding modules
**live_state.lua**: Socket client, sends commands via `nc`
**app_watcher.lua**: Watches for Live launch/terminate events
**utils.lua**: Helper functions for creating eventtaps
**keys/*.lua**: Modular keybinding definitions

## Installation Locations

- Remote Script: `~/Music/Ableton/User Library/Remote Scripts/LiveState/` (symlink)
- Hammerspoon: `~/.hammerspoon/` (symlinks for dev)

## Important Patterns

1. **Module-level storage**: All watchers/eventtaps stored at module level to prevent garbage collection
2. **Monitoring timers**: Every 5 seconds, check if eventtaps are still enabled
3. **Thread-safe execution**: `_execute_in_main_thread()` + `schedule_message(0, ...)`
4. **Fast path**: GET_VIEW skips thread switching for speed
