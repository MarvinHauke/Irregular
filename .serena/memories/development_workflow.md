# Development Workflow

## Setup

1. **Symlink Remote Script**:
   ```bash
   ln -s "$(pwd)/src/remote_script" ~/Music/Ableton/User\ Library/Remote\ Scripts/LiveState
   ```

2. **Symlink Hammerspoon Scripts**:
   ```bash
   mkdir -p ~/.hammerspoon/keys
   ln -s "$(pwd)/src/hammerspoon/ableton.lua" ~/.hammerspoon/
   ln -s "$(pwd)/src/hammerspoon/app_watcher.lua" ~/.hammerspoon/
   ln -s "$(pwd)/src/hammerspoon/config.lua" ~/.hammerspoon/
   ln -s "$(pwd)/src/hammerspoon/live_state.lua" ~/.hammerspoon/
   ln -s "$(pwd)/src/hammerspoon/status_check.lua" ~/.hammerspoon/
   ln -s "$(pwd)/src/hammerspoon/utils.lua" ~/.hammerspoon/
   ln -s "$(pwd)/src/hammerspoon/keys/navigation.lua" ~/.hammerspoon/keys/
   ln -s "$(pwd)/src/hammerspoon/keys/editing.lua" ~/.hammerspoon/keys/
   ln -s "$(pwd)/src/hammerspoon/keys/views.lua" ~/.hammerspoon/keys/
   ```

3. **Enable in Ableton**: Preferences → Link/Tempo/MIDI → Control Surface → "LiveState"

## Testing

### Test Remote Script
```bash
# Check if server is running
lsof -i :9001

# Test commands
echo "GET_VIEW" | nc 127.0.0.1 9001
echo "GET_STATE" | nc 127.0.0.1 9001
echo "SELECT_FIRST_TRACK" | nc 127.0.0.1 9001
```

### Test Hammerspoon
Open Hammerspoon console and run:
```lua
liveState = require("live_state")
liveState.getCurrentView()
liveState.selectFirstTrack()
```

### Check Logs
```bash
# Ableton's log
tail -f ~/Library/Preferences/Ableton/Live\ */Log.txt

# Hammerspoon console
# Menu bar icon → Console
```

## Iteration Cycle

1. **Edit Python**: Changes reflected after reloading Remote Script in Ableton (Preferences → toggle off/on)
2. **Edit Lua**: Changes reflected after reloading Hammerspoon (Menu bar → Reload Config)
3. **Verify**: Test in Ableton Live, check console output

## Debugging

### Python Side
- Add: `self.log_message("Debug: ...")`
- View: `tail -f ~/Library/Preferences/Ableton/Live\ */Log.txt`
- Syntax check: `python3 -m py_compile src/remote_script/LiveState.py`

### Lua Side
- Add: `print("Debug: ...")`
- View: Hammerspoon Console (Menu bar icon)
- Monitor eventtaps: Look for "WARNING - eventtap was disabled" messages

## Adding New Commands

1. **Python**: Add handler in `LiveState.py`, register in `_register_commands()`
2. **Lua**: Add wrapper in `live_state.lua`
3. **Keybinding**: Add to appropriate module in `keys/`
4. **Test**: Reload both Ableton and Hammerspoon
