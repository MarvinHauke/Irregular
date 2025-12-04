# Project Overview: Ableton Live LSP

## Purpose

Vim-like keybindings and LSP-style server functionality for Ableton Live. This project enables keyboard-driven control of Ableton Live through a Python Remote Script that exposes Live's API via a local socket server, controlled by Hammerspoon automation.

## Tech Stack

### Python Remote Script (runs inside Ableton Live)
- **Python 2.7** - Ableton Live's embedded Python interpreter
- **Live API** - Ableton's Remote Script framework (`_Framework.ControlSurface`)
- **Threading** - Background socket server with main thread execution via `schedule_message()`
- **Socket Server** - TCP server on port 9001 for command/response communication

### Hammerspoon Automation (macOS)
- **Lua** - Hammerspoon scripting language
- **hs.eventtap** - Low-level keyboard event capture
- **hs.application.watcher** - Detect Ableton Live open/close
- **hs.timer** - Eventtap monitoring and auto-recovery
- **netcat (nc)** - Socket communication with Remote Script

## Architecture

```
Hammerspoon (Lua) → Socket (port 9001) → Remote Script (Python) → Live API
```

**Key Design Patterns:**
- **Thread-safe API calls**: Uses `schedule_message()` to execute Live API calls in main thread
- **Fast path optimization**: Direct execution for read-only commands (GET_VIEW)
- **Modular command registry**: Easy to add new commands
- **Auto-recovery**: Eventtaps monitored every 5 seconds, app watcher stored at module level

## Project Type

- **Development mode**: Uses symlinks for rapid iteration
- **Version**: Early development
- **Platform**: macOS only (Hammerspoon requirement)
