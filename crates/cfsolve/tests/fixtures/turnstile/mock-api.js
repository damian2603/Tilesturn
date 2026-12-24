/* Offline test double. This is not Cloudflare's api.js. */
(function installTurnstileFixture(global) {
  "use strict";

  var config = global.__TURNSTILE_FIXTURE__ || {};
  var mode = config.mode || "success";
  var token = "0.TEST_FIXTURE_ONLY.NOT_A_REAL_TOKEN";
  var counter = 0;
  var widgets = new Map();

  function invoke(callback, value) {
    if (typeof callback === "function") {
      callback(value);
    }
  }

  function findContainer(container) {
    if (typeof container === "string") {
      return global.document.querySelector(container);
    }
    return container;
  }

  function writeToken(widget) {
    widget.input.value = token;
    invoke(widget.options.callback, token);
  }

  function render(container, options) {
    container = findContainer(container);
    options = options || {};

    if (!container || typeof container.appendChild !== "function") {
      throw new Error("fixture: render target was not found");
    }

    var id = "fixture-widget-" + (++counter);
    var input = global.document.createElement("input");
    input.type = "hidden";
    input.name = "cf-turnstile-response";
    input.id = id + "_response";
    container.appendChild(input);

    var widget = { id: id, container: container, input: input, options: options };
    widgets.set(id, widget);

    global.setTimeout(function () {
      switch (mode) {
        case "success":
          writeToken(widget);
          break;
        case "interactive":
          invoke(options["before-interactive-callback"]);
          break;
        case "error":
          invoke(options["error-callback"], "fixture_error");
          break;
        case "expired":
          invoke(options["expired-callback"]);
          break;
        case "unsupported":
          invoke(options["unsupported-callback"]);
          break;
        case "timeout":
          invoke(options["timeout-callback"]);
          break;
        default:
          invoke(options["error-callback"], "fixture_unknown_mode");
      }
    }, 0);

    return id;
  }

  function reset(widgetId) {
    var widget = widgets.get(widgetId);
    if (!widget) return;
    widget.input.value = "";
  }

  function remove(widgetId) {
    var widget = widgets.get(widgetId);
    if (!widget) return;
    if (widget.input.parentNode) {
      widget.input.parentNode.removeChild(widget.input);
    }
    widgets.delete(widgetId);
  }

  function getResponse(widgetId) {
    var widget = widgets.get(widgetId);
    return widget ? widget.input.value : "";
  }

  config.complete = function complete(widgetId) {
    var widget = widgets.get(widgetId);
    if (!widget || mode !== "interactive") return false;
    writeToken(widget);
    invoke(widget.options["after-interactive-callback"]);
    return true;
  };

  global.__TURNSTILE_FIXTURE__ = config;
  global.turnstile = {
    render: render,
    reset: reset,
    remove: remove,
    getResponse: getResponse
  };
})(window);
