# Code Style and Conventions

## Python (Remote Script)

### Naming
- **Classes**: `PascalCase` (e.g., `LiveState`)
- **Methods**: `snake_case` with leading underscore for private (e.g., `_handle_get_view`)
- **Constants**: `UPPER_SNAKE_CASE` (e.g., `HOST`, `PORT`)

### Command Handlers
- Pattern: `_handle_<command_name>(self, params=None)`
- Always return dict with `{"success": True/False}` or data
- Use try/except with error dict: `{"success": False, "error": str(e)}`
- Access Live API only via `self.song()`, `self.application.view`

### Thread Safety
- **Never** call `self.song()` directly from background thread
- **Always** use `self._execute_in_main_thread(handler, params)` for Live API access
- **Exception**: Read-only commands that don't touch `self.song()` (e.g., GET_VIEW)

### Logging
- Use `self.log_message(f"Message: {variable}")`
- Log command execution for debugging
- Minimal logging for fast-path commands

## Lua (Hammerspoon)

### Naming
- **Modules**: lowercase (e.g., `liveState`)
- **Functions**: `camelCase` (e.g., `selectFirstTrack`)
- **Local variables**: `camelCase` (e.g., `appWatcher`)

### Module Pattern
```lua
local M = {}

-- Module-level storage (prevent garbage collection)
local someWatcher = nil

function M.setup()
    -- Initialize
end

function M.stop()
    -- Cleanup
end

return M
```

### Eventtap Storage
- **Always** store eventtaps at module level
- **Never** create as local variables inside functions
- **Always** add monitoring timer to auto-restart

### Command Wrappers
```lua
function M.commandName()
    return sendCommand("COMMAND_NAME")
end
```

## Documentation

### Python Docstrings
```python
def _handle_command(self, params=None):
    """Handle COMMAND_NAME command
    
    Description of what it does.
    """
```

### Lua Comments
```lua
-- Single-line comment for explanations
-- Function to do something
```

## Error Handling

### Python
- Catch exceptions in handlers, return error dict
- Log errors for debugging
- Server must never crash on command errors

### Lua
- Check return values from commands
- Print errors to console
- Eventtap callbacks should never throw
