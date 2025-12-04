# Task Completion Checklist

When adding new features or fixing bugs, ensure:

## Code Changes

- [ ] Python syntax valid: `python3 -m py_compile src/remote_script/LiveState.py`
- [ ] Command handler added to `_register_commands()`
- [ ] Thread safety: Use `_execute_in_main_thread()` for Live API access
- [ ] Error handling: Try/except with proper error dict
- [ ] Logging: Add appropriate `self.log_message()` calls
- [ ] Lua wrapper added to `live_state.lua`
- [ ] Keybinding registered in appropriate module
- [ ] Module-level storage for watchers/eventtaps

## Testing

- [ ] Reload Ableton Remote Script (Preferences → toggle)
- [ ] Reload Hammerspoon config (Menu → Reload Config)
- [ ] Test command manually: `echo "COMMAND" | nc 127.0.0.1 9001`
- [ ] Test keybinding in Ableton Live
- [ ] Check Ableton's Log.txt for errors
- [ ] Check Hammerspoon console for errors
- [ ] Test after view toggle (Session ↔ Arrangement)
- [ ] Test after closing/reopening Ableton

## Performance

- [ ] Response time < 100ms for user-facing commands
- [ ] No blocking operations in command handlers
- [ ] Fast-path commands skip thread switching
- [ ] Minimal logging for frequently-called commands

## Documentation

- [ ] Update README.md with new features
- [ ] Add command to "Available Commands" table
- [ ] Update keybindings section if applicable
- [ ] Add troubleshooting tips if needed

## Known Issues to Avoid

- ❌ Don't call `self.song()` from background thread
- ❌ Don't create eventtaps as local variables
- ❌ Don't skip error handling in command handlers
- ❌ Don't forget to start watchers/eventtaps
- ❌ Don't use `schedule_message(1, ...)` (use 0 for speed)
