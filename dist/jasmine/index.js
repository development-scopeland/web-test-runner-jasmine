var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/jasmine-core/lib/jasmine-core/jasmine.js
var require_jasmine = __commonJS({
  "node_modules/jasmine-core/lib/jasmine-core/jasmine.js"(exports, module) {
    var getJasmineRequireObj = (function() {
      "use strict";
      let jasmineRequire2;
      if (typeof module !== "undefined" && module.exports && typeof exports !== "undefined") {
        jasmineRequire2 = exports;
      } else {
        jasmineRequire2 = globalThis.jasmineRequire = {};
      }
      function getJasmineRequire() {
        return jasmineRequire2;
      }
      const loadedAsBrowserEsm = globalThis.document && !globalThis.document.currentScript;
      getJasmineRequire().core = function(jRequire) {
        const j$ = {};
        Object.defineProperty(j$, "private", {
          enumerable: true,
          value: {}
        });
        jRequire.base(j$, globalThis);
        j$.private.deprecateMonkeyPatching = jRequire.deprecateMonkeyPatching(j$);
        j$.private.util = jRequire.util(j$);
        j$.private.errors = jRequire.errors();
        j$.private.formatErrorMsg = jRequire.formatErrorMsg(j$);
        j$.private.AllOf = jRequire.AllOf(j$);
        j$.private.Any = jRequire.Any(j$);
        j$.private.Anything = jRequire.Anything(j$);
        j$.private.CallTracker = jRequire.CallTracker(j$);
        j$.private.MockDate = jRequire.MockDate(j$);
        j$.private.getStackClearer = jRequire.StackClearer(j$);
        j$.private.Clock = jRequire.Clock(j$);
        j$.private.DelayedFunctionScheduler = jRequire.DelayedFunctionScheduler(j$);
        j$.private.Deprecator = jRequire.Deprecator(j$);
        j$.private.Configuration = jRequire.Configuration(j$);
        j$.private.Env = jRequire.Env(j$);
        j$.private.StackTrace = jRequire.StackTrace(j$);
        j$.private.ExceptionFormatter = jRequire.ExceptionFormatter(j$);
        j$.private.ExpectationFilterChain = jRequire.ExpectationFilterChain();
        j$.private.Expector = jRequire.Expector(j$);
        j$.private.Expectation = jRequire.Expectation(j$);
        j$.private.buildExpectationResult = jRequire.buildExpectationResult(j$);
        j$.private.JsApiReporter = jRequire.JsApiReporter(j$);
        j$.private.makePrettyPrinter = jRequire.makePrettyPrinter(j$);
        j$.private.basicPrettyPrinter = j$.private.makePrettyPrinter();
        j$.private.MatchersUtil = jRequire.MatchersUtil(j$);
        j$.private.ObjectContaining = jRequire.ObjectContaining(j$);
        j$.private.ArrayContaining = jRequire.ArrayContaining(j$);
        j$.private.ArrayWithExactContents = jRequire.ArrayWithExactContents(j$);
        j$.private.MapContaining = jRequire.MapContaining(j$);
        j$.private.SetContaining = jRequire.SetContaining(j$);
        j$.private.QueueRunner = jRequire.QueueRunner(j$);
        j$.private.NeverSkipPolicy = jRequire.NeverSkipPolicy(j$);
        j$.private.SkipAfterBeforeAllErrorPolicy = jRequire.SkipAfterBeforeAllErrorPolicy(
          j$
        );
        j$.private.CompleteOnFirstErrorSkipPolicy = jRequire.CompleteOnFirstErrorSkipPolicy(
          j$
        );
        j$.private.reporterEvents = jRequire.reporterEvents(j$);
        j$.private.ReportDispatcher = jRequire.ReportDispatcher(j$);
        j$.ParallelReportDispatcher = jRequire.ParallelReportDispatcher(j$);
        j$.private.CurrentRunableTracker = jRequire.CurrentRunableTracker();
        j$.private.RunableResources = jRequire.RunableResources(j$);
        j$.private.Runner = jRequire.Runner(j$);
        j$.private.Spec = jRequire.Spec(j$);
        j$.private.Spy = jRequire.Spy(j$);
        j$.private.SpyFactory = jRequire.SpyFactory(j$);
        j$.private.SpyRegistry = jRequire.SpyRegistry(j$);
        j$.private.SpyStrategy = jRequire.SpyStrategy(j$);
        j$.private.StringMatching = jRequire.StringMatching(j$);
        j$.private.StringContaining = jRequire.StringContaining(j$);
        j$.private.UserContext = jRequire.UserContext(j$);
        j$.private.Suite = jRequire.Suite(j$);
        j$.private.SuiteBuilder = jRequire.SuiteBuilder(j$);
        j$.Timer = jRequire.Timer();
        j$.private.TreeProcessor = jRequire.TreeProcessor(j$);
        j$.private.TreeRunner = jRequire.TreeRunner(j$);
        j$.version = jRequire.version();
        j$.private.Order = jRequire.Order();
        j$.private.DiffBuilder = jRequire.DiffBuilder(j$);
        j$.private.NullDiffBuilder = jRequire.NullDiffBuilder(j$);
        j$.private.ObjectPath = jRequire.ObjectPath(j$);
        j$.private.MismatchTree = jRequire.MismatchTree(j$);
        j$.private.GlobalErrors = jRequire.GlobalErrors(j$);
        j$.private.Truthy = jRequire.Truthy(j$);
        j$.private.Falsy = jRequire.Falsy(j$);
        j$.private.Empty = jRequire.Empty(j$);
        j$.private.NotEmpty = jRequire.NotEmpty(j$);
        j$.private.Is = jRequire.Is(j$);
        j$.private.matchers = jRequire.requireMatchers(jRequire, j$);
        j$.private.asyncMatchers = jRequire.requireAsyncMatchers(jRequire, j$);
        j$.private.loadedAsBrowserEsm = loadedAsBrowserEsm;
        j$.private.deprecateMonkeyPatching(j$, [
          // These are meant to be set by users.
          "DEFAULT_TIMEOUT_INTERVAL",
          "MAX_PRETTY_PRINT_ARRAY_LENGTH",
          "MAX_PRETTY_PRINT_CHARS",
          "MAX_PRETTY_PRINT_DEPTH",
          // These are part of the deprecation warning mechanism. To avoid infinite
          // recursion, they're separately protected in a way that doesn't emit
          // deprecation warnings.
          "private",
          "getEnv"
        ]);
        return j$;
      };
      return getJasmineRequire;
    })(exports);
    getJasmineRequireObj().requireMatchers = function(jRequire, j$) {
      "use strict";
      const availableMatchers = [
        "nothing",
        "toBe",
        "toBeCloseTo",
        "toBeDefined",
        "toBeInstanceOf",
        "toBeFalse",
        "toBeFalsy",
        "toBeGreaterThan",
        "toBeGreaterThanOrEqual",
        "toBeLessThan",
        "toBeLessThanOrEqual",
        "toBeNaN",
        "toBeNegativeInfinity",
        "toBeNull",
        "toBePositiveInfinity",
        "toBeTrue",
        "toBeTruthy",
        "toBeUndefined",
        "toBeNullish",
        "toContain",
        "toEqual",
        "toHaveSize",
        "toHaveBeenCalled",
        "toHaveBeenCalledBefore",
        "toHaveBeenCalledOnceWith",
        "toHaveBeenCalledTimes",
        "toHaveBeenCalledWith",
        "toHaveClass",
        "toHaveClasses",
        "toHaveSpyInteractions",
        "toHaveNoOtherSpyInteractions",
        "toMatch",
        "toThrow",
        "toThrowError",
        "toThrowMatching"
      ];
      const matchers = {};
      for (const name of availableMatchers) {
        matchers[name] = jRequire[name](j$);
      }
      return matchers;
    };
    getJasmineRequireObj().base = function(j$, jasmineGlobal) {
      "use strict";
      j$.MAX_PRETTY_PRINT_DEPTH = 8;
      j$.MAX_PRETTY_PRINT_ARRAY_LENGTH = 50;
      j$.MAX_PRETTY_PRINT_CHARS = 1e3;
      let DEFAULT_TIMEOUT_INTERVAL = 5e3;
      Object.defineProperty(j$, "DEFAULT_TIMEOUT_INTERVAL", {
        get: function() {
          return DEFAULT_TIMEOUT_INTERVAL;
        },
        set: function(newValue) {
          j$.private.util.validateTimeout(
            newValue,
            "jasmine.DEFAULT_TIMEOUT_INTERVAL"
          );
          DEFAULT_TIMEOUT_INTERVAL = newValue;
        }
      });
      j$.getGlobal = function() {
        return jasmineGlobal;
      };
      Object.defineProperty(j$, "getEnv", {
        enumerable: true,
        value: function(options) {
          const env2 = j$.private.currentEnv_ = j$.private.currentEnv_ || new j$.private.Env(options);
          return env2;
        }
      });
      j$.private.isObject = function(value) {
        return value !== void 0 && value !== null && j$.private.isA("Object", value);
      };
      j$.private.isString = function(value) {
        return j$.private.isA("String", value);
      };
      j$.private.isNumber = function(value) {
        return j$.private.isA("Number", value);
      };
      j$.private.isFunction = function(value) {
        return j$.private.isA("Function", value);
      };
      j$.private.isAsyncFunction = function(value) {
        return j$.private.isA("AsyncFunction", value);
      };
      j$.private.isGeneratorFunction = function(value) {
        return j$.private.isA("GeneratorFunction", value);
      };
      j$.private.isTypedArray = function(value) {
        return j$.private.isA("Float32Array", value) || j$.private.isA("Float64Array", value) || j$.private.isA("Int16Array", value) || j$.private.isA("Int32Array", value) || j$.private.isA("Int8Array", value) || j$.private.isA("Uint16Array", value) || j$.private.isA("Uint32Array", value) || j$.private.isA("Uint8Array", value) || j$.private.isA("Uint8ClampedArray", value);
      };
      j$.private.isA = function(typeName, value) {
        return j$.private.getType(value) === "[object " + typeName + "]";
      };
      j$.private.isError = function(value) {
        if (!value) {
          return false;
        }
        if (value instanceof Error) {
          return true;
        }
        return typeof value.stack === "string" && typeof value.message === "string";
      };
      j$.private.isAsymmetricEqualityTester = function(obj) {
        return obj ? j$.private.isA("Function", obj.asymmetricMatch) : false;
      };
      j$.private.getType = function(value) {
        return Object.prototype.toString.apply(value);
      };
      j$.private.isDomNode = function(obj) {
        return typeof jasmineGlobal.Node !== "undefined" ? obj instanceof jasmineGlobal.Node : obj !== null && typeof obj === "object" && typeof obj.nodeType === "number" && typeof obj.nodeName === "string";
      };
      j$.private.isMap = function(obj) {
        return obj !== null && typeof obj !== "undefined" && obj.constructor === jasmineGlobal.Map;
      };
      j$.private.isSet = function(obj) {
        return obj !== null && typeof obj !== "undefined" && obj.constructor === jasmineGlobal.Set;
      };
      j$.private.isWeakMap = function(obj) {
        return obj !== null && typeof obj !== "undefined" && obj.constructor === jasmineGlobal.WeakMap;
      };
      j$.private.isURL = function(obj) {
        return obj !== null && typeof obj !== "undefined" && obj.constructor === jasmineGlobal.URL;
      };
      j$.private.isIterable = function(value) {
        return value && !!value[Symbol.iterator];
      };
      j$.private.isDataView = function(obj) {
        return obj !== null && typeof obj !== "undefined" && obj.constructor === jasmineGlobal.DataView;
      };
      j$.private.isPromise = function(obj) {
        return !!obj && obj.constructor === jasmineGlobal.Promise;
      };
      j$.private.isPromiseLike = function(obj) {
        return !!obj && j$.private.isFunction(obj.then);
      };
      j$.private.fnNameFor = function(func) {
        if (func.name) {
          return func.name;
        }
        const matches = func.toString().match(/^\s*function\s*(\w+)\s*\(/) || func.toString().match(/^\s*\[object\s*(\w+)Constructor\]/);
        return matches ? matches[1] : "<anonymous>";
      };
      j$.private.isPending = function(promise) {
        const sentinel = {};
        return Promise.race([promise, Promise.resolve(sentinel)]).then(
          function(result) {
            return result === sentinel;
          },
          function() {
            return false;
          }
        );
      };
      j$.allOf = function() {
        return new j$.AllOf(...arguments);
      };
      j$.any = function(clazz) {
        return new j$.private.Any(clazz);
      };
      j$.anything = function() {
        return new j$.private.Anything();
      };
      j$.truthy = function() {
        return new j$.private.Truthy();
      };
      j$.falsy = function() {
        return new j$.private.Falsy();
      };
      j$.empty = function() {
        return new j$.private.Empty();
      };
      j$.is = function(sample) {
        return new j$.private.Is(sample);
      };
      j$.notEmpty = function() {
        return new j$.private.NotEmpty();
      };
      j$.objectContaining = function(sample) {
        return new j$.private.ObjectContaining(sample);
      };
      j$.stringMatching = function(expected) {
        return new j$.private.StringMatching(expected);
      };
      j$.stringContaining = function(expected) {
        return new j$.private.StringContaining(expected);
      };
      j$.arrayContaining = function(sample) {
        return new j$.private.ArrayContaining(sample);
      };
      j$.arrayWithExactContents = function(sample) {
        return new j$.private.ArrayWithExactContents(sample);
      };
      j$.mapContaining = function(sample) {
        return new j$.private.MapContaining(sample);
      };
      j$.setContaining = function(sample) {
        return new j$.private.SetContaining(sample);
      };
      j$.isSpy = function(putativeSpy) {
        if (!putativeSpy) {
          return false;
        }
        return putativeSpy.and instanceof j$.private.SpyStrategy && putativeSpy.calls instanceof j$.private.CallTracker;
      };
      j$.debugLog = function(msg) {
        j$.getEnv().debugLog(msg);
      };
      j$.spyOnGlobalErrorsAsync = async function(fn) {
        await jasmine.getEnv().spyOnGlobalErrorsAsync(fn);
      };
    };
    getJasmineRequireObj().util = function(j$) {
      "use strict";
      const util = {};
      util.clone = function(obj) {
        if (Object.prototype.toString.apply(obj) === "[object Array]") {
          return obj.slice();
        }
        const cloned = {};
        for (const prop in obj) {
          if (obj.hasOwnProperty(prop)) {
            cloned[prop] = obj[prop];
          }
        }
        return cloned;
      };
      util.cloneArgs = function(args) {
        return Array.from(args).map(function(arg) {
          const str = Object.prototype.toString.apply(arg);
          const primitives = /^\[object (Boolean|String|RegExp|Number)/;
          if (!arg || str.match(primitives)) {
            return arg;
          } else if (str === "[object Date]") {
            return new Date(arg.valueOf());
          } else {
            return j$.private.util.clone(arg);
          }
        });
      };
      util.getPropertyDescriptor = function(obj, methodName) {
        let descriptor;
        let proto = obj;
        do {
          descriptor = Object.getOwnPropertyDescriptor(proto, methodName);
          proto = Object.getPrototypeOf(proto);
        } while (!descriptor && proto);
        return descriptor;
      };
      util.has = function(obj, key) {
        return Object.prototype.hasOwnProperty.call(obj, key);
      };
      function callerFile() {
        const trace = new j$.private.StackTrace(new Error());
        return trace.frames[1].file;
      }
      util.jasmineFile = /* @__PURE__ */ (function() {
        let result;
        return function() {
          if (!result) {
            result = callerFile();
          }
          return result;
        };
      })();
      util.validateTimeout = function(timeout, msgPrefix) {
        const max = 2147483647;
        if (timeout > max) {
          throw new Error(
            (msgPrefix || "Timeout value") + " cannot be greater than " + max
          );
        }
      };
      util.assertReporterCloneable = function(v, msgPrefix) {
        try {
          JSON.stringify(structuredClone(v));
        } catch (e) {
          throw new Error(`${msgPrefix} can't be cloned`, { cause: e });
        }
      };
      return util;
    };
    getJasmineRequireObj().Spec = function(j$) {
      "use strict";
      class Spec {
        #autoCleanClosures;
        #throwOnExpectationFailure;
        #timer;
        #metadata;
        #executionState;
        constructor(attrs) {
          this.expectationFactory = attrs.expectationFactory;
          this.asyncExpectationFactory = attrs.asyncExpectationFactory;
          this.id = attrs.id;
          this.filename = attrs.filename;
          this.parentSuiteId = attrs.parentSuiteId;
          this.description = attrs.description || "";
          this.queueableFn = attrs.queueableFn;
          this.beforeAndAfterFns = attrs.beforeAndAfterFns || function() {
            return { befores: [], afters: [] };
          };
          this.userContext = attrs.userContext || function() {
            return {};
          };
          this.getPath = function() {
            return attrs.getPath ? attrs.getPath(this) : [];
          };
          this.#autoCleanClosures = attrs.autoCleanClosures === void 0 ? true : !!attrs.autoCleanClosures;
          this.onLateError = attrs.onLateError || function() {
          };
          this.#throwOnExpectationFailure = !!attrs.throwOnExpectationFailure;
          this.#timer = attrs.timer || new j$.Timer();
          this.reset();
          if (!this.queueableFn.fn) {
            this.exclude();
          }
        }
        addExpectationResult(passed, data, isError) {
          const expectationResult = j$.private.buildExpectationResult(data);
          if (passed) {
            this.#executionState.passedExpectations.push(expectationResult);
          } else {
            if (this.reportedDone) {
              this.onLateError(expectationResult);
            } else {
              this.#executionState.failedExpectations.push(expectationResult);
            }
            if (this.#throwOnExpectationFailure && !isError) {
              throw new j$.private.errors.ExpectationFailed();
            }
          }
        }
        getSpecProperty(key) {
          this.#executionState.properties = this.#executionState.properties || {};
          return this.#executionState.properties[key];
        }
        setSpecProperty(key, value) {
          if (!j$.private.isString(key)) {
            throw new Error("Key must be a string");
          }
          j$.private.util.assertReporterCloneable(value, "Value");
          this.#executionState.properties = this.#executionState.properties || {};
          this.#executionState.properties[key] = value;
        }
        executionStarted() {
          this.#timer.start();
        }
        executionFinished(excluded, failSpecWithNoExp) {
          this.#executionState.dynamicallyExcluded = excluded;
          this.#executionState.requireExpectations = failSpecWithNoExp;
          if (this.#autoCleanClosures) {
            this.queueableFn.fn = null;
          }
          this.#executionState.duration = this.#timer.elapsed();
          if (this.status() !== "failed") {
            this.#executionState.debugLogs = null;
          }
        }
        hadBeforeAllFailure() {
          this.addExpectationResult(
            false,
            {
              passed: false,
              message: "Not run because a beforeAll function failed. The beforeAll failure will be reported on the suite that caused it."
            },
            true
          );
        }
        reset() {
          this.#executionState = {
            failedExpectations: [],
            passedExpectations: [],
            deprecationWarnings: [],
            pendingReason: this.excludeMessage || "",
            duration: null,
            properties: null,
            debugLogs: null,
            // TODO: better naming. Don't make 'excluded' mean two things.
            dynamicallyExcluded: false,
            requireExpectations: false,
            markedPending: this.markedExcluding
          };
          this.reportedDone = false;
        }
        startedEvent() {
          return this.#commonEventFields();
        }
        doneEvent() {
          const event = {
            ...this.#commonEventFields(),
            status: this.status()
          };
          const toCopy = [
            "failedExpectations",
            "passedExpectations",
            "deprecationWarnings",
            "pendingReason",
            "duration",
            "properties",
            "debugLogs"
          ];
          for (const k of toCopy) {
            event[k] = this.#executionState[k];
          }
          return event;
        }
        #commonEventFields() {
          return {
            id: this.id,
            description: this.description,
            fullName: this.getFullName(),
            parentSuiteId: this.parentSuiteId,
            filename: this.filename
          };
        }
        handleException(e) {
          if (Spec.isPendingSpecException(e)) {
            this.pend(extractCustomPendingMessage(e));
            return;
          }
          if (e instanceof j$.private.errors.ExpectationFailed) {
            return;
          }
          this.addExpectationResult(
            false,
            {
              matcherName: "",
              passed: false,
              error: e
            },
            true
          );
        }
        pend(message) {
          this.#executionState.markedPending = true;
          if (message) {
            this.#executionState.pendingReason = message;
          }
        }
        get markedPending() {
          return this.#executionState.markedPending;
        }
        // Like pend(), but pending state will survive reset().
        // Useful for fit, xit, where pending state remains.
        exclude(message) {
          this.markedExcluding = true;
          if (message) {
            this.excludeMessage = message;
          }
          this.pend(message);
        }
        status() {
          if (this.#executionState.dynamicallyExcluded) {
            return "excluded";
          }
          if (this.markedPending) {
            return "pending";
          }
          if (this.#executionState.failedExpectations.length > 0 || this.#executionState.requireExpectations && this.#executionState.failedExpectations.length + this.#executionState.passedExpectations.length === 0) {
            return "failed";
          }
          return "passed";
        }
        getFullName() {
          return this.getPath().join(" ");
        }
        addDeprecationWarning(deprecation) {
          if (typeof deprecation === "string") {
            deprecation = { message: deprecation };
          }
          this.#executionState.deprecationWarnings.push(
            j$.private.buildExpectationResult(deprecation)
          );
        }
        debugLog(msg) {
          if (!this.#executionState.debugLogs) {
            this.#executionState.debugLogs = [];
          }
          this.#executionState.debugLogs.push({
            message: msg,
            timestamp: this.#timer.elapsed()
          });
        }
        /**
         * @interface Spec
         * @see Configuration#specFilter
         * @since 2.0.0
         */
        get metadata() {
          if (!this.#metadata) {
            this.#metadata = {
              /**
               * The unique ID of this spec.
               * @name Spec#id
               * @readonly
               * @type {string}
               * @since 2.0.0
               */
              id: this.id,
              /**
               * The description passed to the {@link it} that created this spec.
               * @name Spec#description
               * @readonly
               * @type {string}
               * @since 2.0.0
               */
              description: this.description,
              /**
               * The full description including all ancestors of this spec.
               * @name Spec#getFullName
               * @function
               * @returns {string}
               * @since 2.0.0
               */
              getFullName: this.getFullName.bind(this),
              /**
               * The full path of the spec, as an array of names.
               * @name Spec#getPath
               * @function
               * @returns {Array.<string>}
               * @since 5.7.0
               */
              getPath: this.getPath.bind(this),
              /**
               * The name of the file the spec was defined in.
               * Note: The value may be incorrect if zone.js is installed or
               * `it`/`fit`/`xit` have been replaced with versions that don't maintain the
               * same call stack height as the originals. You can fix that by setting
               * {@link Configuration#extraItStackFrames}.
               * @name Spec#filename
               * @readonly
               * @type {string}
               * @since 5.13.0
               */
              filename: this.filename
            };
          }
          return this.#metadata;
        }
      }
      const extractCustomPendingMessage = function(e) {
        const fullMessage = e.toString();
        const boilerplateStart = fullMessage.indexOf(
          Spec.pendingSpecExceptionMessage
        );
        const boilerplateEnd = boilerplateStart + Spec.pendingSpecExceptionMessage.length;
        return fullMessage.slice(boilerplateEnd);
      };
      Spec.pendingSpecExceptionMessage = "=> marked Pending";
      Spec.isPendingSpecException = function(e) {
        return !!(e && e.toString && e.toString().indexOf(Spec.pendingSpecExceptionMessage) !== -1);
      };
      return Spec;
    };
    getJasmineRequireObj().Order = function() {
      "use strict";
      function Order(options) {
        this.random = "random" in options ? options.random : true;
        const seed = this.seed = options.seed || generateSeed();
        this.sort = this.random ? randomOrder : naturalOrder;
        function naturalOrder(items) {
          return items;
        }
        function randomOrder(items) {
          const copy = items.slice();
          copy.sort(function(a, b) {
            return jenkinsHash(seed + a.id) - jenkinsHash(seed + b.id);
          });
          return copy;
        }
        function generateSeed() {
          return String(Math.random()).slice(-5);
        }
        function jenkinsHash(key) {
          let hash, i;
          for (hash = i = 0; i < key.length; ++i) {
            hash += key.charCodeAt(i);
            hash += hash << 10;
            hash ^= hash >> 6;
          }
          hash += hash << 3;
          hash ^= hash >> 11;
          hash += hash << 15;
          return hash;
        }
      }
      return Order;
    };
    getJasmineRequireObj().Env = function(j$) {
      "use strict";
      const DEFAULT_IT_DESCRIBE_STACK_DEPTH = 3;
      function Env(envOptions) {
        envOptions = envOptions || {};
        const self = this;
        const GlobalErrors = envOptions.GlobalErrors || j$.private.GlobalErrors;
        const global = envOptions.global || j$.getGlobal();
        const realSetTimeout = global.setTimeout;
        const realClearTimeout = global.clearTimeout;
        const stackClearer = j$.private.getStackClearer(global);
        this.clock = new j$.private.Clock(
          global,
          function() {
            return new j$.private.DelayedFunctionScheduler();
          },
          new j$.private.MockDate(global)
        );
        const globalErrors = new GlobalErrors(
          global,
          // Configuration is late-bound because GlobalErrors needs to be constructed
          // before it's set to detect load-time errors in browsers
          () => this.configuration()
        );
        const { installGlobalErrors, uninstallGlobalErrors } = /* @__PURE__ */ (function() {
          let installed = false;
          return {
            installGlobalErrors() {
              if (!installed) {
                globalErrors.install();
                installed = true;
              }
            },
            uninstallGlobalErrors() {
              if (installed) {
                globalErrors.uninstall();
                installed = false;
              }
            }
          };
        })();
        const runableResources = new j$.private.RunableResources({
          getCurrentRunableId: function() {
            const r = runner.currentRunable();
            return r ? r.id : null;
          },
          globalErrors
        });
        let reportDispatcher;
        let topSuite;
        let runner;
        let parallelLoadingState = null;
        const config = new j$.private.Configuration();
        if (!envOptions.suppressLoadErrors) {
          installGlobalErrors();
          globalErrors.pushListener(function loadtimeErrorHandler(error) {
            topSuite.addExpectationResult(false, {
              passed: false,
              globalErrorType: "load",
              message: error.message,
              stack: error.stack,
              filename: error.filename,
              lineno: error.lineno
            });
          });
        }
        this.configure = function(changes) {
          if (parallelLoadingState) {
            throw new Error(
              "Jasmine cannot be configured via Env in parallel mode"
            );
          }
          config.update(changes);
          deprecator.verboseDeprecations(config.verboseDeprecations);
          stackClearer.setSafariYieldStrategy(config.safariYieldStrategy);
        };
        this.configuration = function() {
          return config.copy();
        };
        this.setDefaultSpyStrategy = function(defaultStrategyFn) {
          runableResources.setDefaultSpyStrategy(defaultStrategyFn);
        };
        this.addSpyStrategy = function(name, fn) {
          runableResources.customSpyStrategies()[name] = fn;
        };
        this.addCustomEqualityTester = function(tester) {
          runableResources.customEqualityTesters().push(tester);
        };
        this.addMatchers = function(matchersToAdd) {
          runableResources.addCustomMatchers(matchersToAdd);
        };
        this.addAsyncMatchers = function(matchersToAdd) {
          runableResources.addCustomAsyncMatchers(matchersToAdd);
        };
        this.addCustomObjectFormatter = function(formatter) {
          runableResources.customObjectFormatters().push(formatter);
        };
        j$.private.Expectation.addCoreMatchers(j$.private.matchers);
        j$.private.Expectation.addAsyncCoreMatchers(j$.private.asyncMatchers);
        const expectationFactory = function(actual, spec) {
          return j$.private.Expectation.factory({
            matchersUtil: runableResources.makeMatchersUtil(),
            customMatchers: runableResources.customMatchers(),
            actual,
            addExpectationResult
          });
          function addExpectationResult(passed, result) {
            return spec.addExpectationResult(passed, result);
          }
        };
        const handleThrowUnlessFailure = function(passed, result) {
          if (!passed) {
            const error = new Error(result.message);
            error.message = result.message;
            error.matcherName = result.matcherName;
            throw error;
          }
        };
        const throwUnlessFactory = function(actual, spec) {
          return j$.private.Expectation.factory({
            matchersUtil: runableResources.makeMatchersUtil(),
            customMatchers: runableResources.customMatchers(),
            actual,
            addExpectationResult: handleThrowUnlessFailure
          });
        };
        const throwUnlessAsyncFactory = function(actual, spec) {
          return j$.private.Expectation.asyncFactory({
            matchersUtil: runableResources.makeMatchersUtil(),
            customAsyncMatchers: runableResources.customAsyncMatchers(),
            actual,
            addExpectationResult: handleThrowUnlessFailure
          });
        };
        function recordLateError(error) {
          const isExpectationResult = error.matcherName !== void 0 && error.passed !== void 0;
          const result = isExpectationResult ? error : j$.private.buildExpectationResult({
            error,
            passed: false,
            matcherName: "",
            expected: "",
            actual: ""
          });
          routeLateFailure(result);
        }
        function recordLateExpectation(runable, runableType, result) {
          const delayedExpectationResult = {};
          Object.keys(result).forEach(function(k) {
            delayedExpectationResult[k] = result[k];
          });
          delayedExpectationResult.passed = false;
          delayedExpectationResult.globalErrorType = "lateExpectation";
          delayedExpectationResult.message = runableType + ' "' + runable.getFullName() + '" ran a "' + result.matcherName + '" expectation after it finished.\n';
          if (result.message) {
            delayedExpectationResult.message += 'Message: "' + result.message + '"\n';
          }
          delayedExpectationResult.message += "1. Did you forget to return or await the result of expectAsync?\n2. Was done() invoked before an async operation completed?\n3. Did an expectation follow a call to done()?";
          topSuite.addExpectationResult(false, delayedExpectationResult);
        }
        function routeLateFailure(expectationResult) {
          for (let r = runner.currentRunable(); r; r = r.parentSuite) {
            if (!r.reportedDone) {
              if (r === topSuite) {
                expectationResult.globalErrorType = "lateError";
              }
              r.addExpectationResult(false, expectationResult);
              return;
            }
          }
          console.error("Jasmine received a result after the suite finished:");
          console.error(expectationResult);
        }
        const asyncExpectationFactory = function(actual, spec, runableType) {
          return j$.private.Expectation.asyncFactory({
            matchersUtil: runableResources.makeMatchersUtil(),
            customAsyncMatchers: runableResources.customAsyncMatchers(),
            actual,
            addExpectationResult
          });
          function addExpectationResult(passed, result) {
            if (runner.currentRunable() !== spec) {
              recordLateExpectation(spec, runableType, result);
            }
            return spec.addExpectationResult(passed, result);
          }
        };
        Object.defineProperty(this, "deprecated", {
          enumerable: true,
          value: function(deprecation, options) {
            const runable = runner.currentRunable() || topSuite;
            deprecator.addDeprecationWarning(runable, deprecation, options);
          }
        });
        function runQueue(options) {
          options.clearStack = options.clearStack || stackClearer;
          options.timeout = {
            setTimeout: realSetTimeout,
            clearTimeout: realClearTimeout
          };
          options.fail = self.fail;
          options.globalErrors = globalErrors;
          options.onException = options.onException || function(e) {
            (runner.currentRunable() || topSuite).handleException(e);
          };
          new j$.private.QueueRunner(options).execute();
        }
        const suiteBuilder = new j$.private.SuiteBuilder({
          env: this,
          expectationFactory,
          asyncExpectationFactory,
          onLateError: recordLateError,
          runQueue
        });
        topSuite = suiteBuilder.topSuite;
        const deprecator = envOptions?.deprecator ?? new j$.private.Deprecator(topSuite);
        this.topSuite = function() {
          ensureNonParallel("topSuite");
          return topSuite.metadata;
        };
        reportDispatcher = new j$.private.ReportDispatcher(
          j$.private.reporterEvents,
          function(options) {
            options.SkipPolicy = j$.private.NeverSkipPolicy;
            return runQueue(options);
          },
          recordLateError
        );
        runner = new j$.private.Runner({
          topSuite,
          totalSpecsDefined: () => suiteBuilder.totalSpecsDefined,
          focusedRunables: () => suiteBuilder.focusedRunables,
          runableResources,
          reportDispatcher,
          runQueue,
          TreeProcessor: j$.private.TreeProcessor,
          globalErrors,
          getConfig: () => config
        });
        this.setParallelLoadingState = function(state) {
          parallelLoadingState = state;
        };
        this.parallelReset = function() {
          suiteBuilder.parallelReset();
          runner.parallelReset();
        };
        this.execute = async function(runablesToRun) {
          installGlobalErrors();
          if (j$.private.loadedAsBrowserEsm) {
            this.deprecated(
              "jasmine-core isn't an ES module but it was loaded as one. This is not a supported configuration."
            );
          }
          if (parallelLoadingState) {
            validateConfigForParallel();
          }
          const result = await runner.execute(runablesToRun);
          this.cleanup_();
          return result;
        };
        this.addReporter = function(reporterToAdd) {
          if (parallelLoadingState) {
            throw new Error("Reporters cannot be added via Env in parallel mode");
          }
          reportDispatcher.addReporter(reporterToAdd);
        };
        this.provideFallbackReporter = function(reporterToAdd) {
          reportDispatcher.provideFallbackReporter(reporterToAdd);
        };
        this.clearReporters = function() {
          if (parallelLoadingState) {
            throw new Error("Reporters cannot be removed via Env in parallel mode");
          }
          reportDispatcher.clearReporters();
        };
        this.allowRespy = function(allow) {
          runableResources.spyRegistry.allowRespy(allow);
        };
        this.spyOn = function() {
          return runableResources.spyRegistry.spyOn.apply(
            runableResources.spyRegistry,
            arguments
          );
        };
        this.spyOnProperty = function() {
          return runableResources.spyRegistry.spyOnProperty.apply(
            runableResources.spyRegistry,
            arguments
          );
        };
        this.spyOnAllFunctions = function() {
          return runableResources.spyRegistry.spyOnAllFunctions.apply(
            runableResources.spyRegistry,
            arguments
          );
        };
        this.createSpy = function(name, originalFn) {
          return runableResources.spyFactory.createSpy(name, originalFn);
        };
        this.createSpyObj = function(baseName, methodNames, propertyNames) {
          return runableResources.spyFactory.createSpyObj(
            baseName,
            methodNames,
            propertyNames
          );
        };
        this.spyOnGlobalErrorsAsync = async function(fn) {
          const spy = this.createSpy("global error handler");
          const associatedRunable = runner.currentRunable();
          let cleanedUp = false;
          globalErrors.setOverrideListener(spy, () => {
            if (!cleanedUp) {
              const message = "Global error spy was not uninstalled. (Did you forget to await the return value of spyOnGlobalErrorsAsync?)";
              associatedRunable.addExpectationResult(false, {
                matcherName: "",
                passed: false,
                expected: "",
                actual: "",
                message,
                error: null
              });
            }
            cleanedUp = true;
          });
          try {
            const maybePromise = fn(spy);
            if (!j$.private.isPromiseLike(maybePromise)) {
              throw new Error(
                "The callback to spyOnGlobalErrorsAsync must be an async or promise-returning function"
              );
            }
            await maybePromise;
          } finally {
            if (!cleanedUp) {
              cleanedUp = true;
              globalErrors.removeOverrideListener();
            }
          }
        };
        function ensureIsNotNested(method) {
          const runable = runner.currentRunable();
          if (runable !== null && runable !== void 0) {
            throw new Error(
              "'" + method + "' should only be used in 'describe' function"
            );
          }
        }
        function ensureNonParallel(method) {
          if (parallelLoadingState) {
            throw new Error(`'${method}' is not available in parallel mode`);
          }
        }
        function ensureNonParallelOrInDescribe(msg) {
          if (parallelLoadingState && !suiteBuilder.inDescribe()) {
            throw new Error(msg);
          }
        }
        function ensureNonParallelOrInHelperOrInDescribe(method) {
          if (parallelLoadingState === "specs" && !suiteBuilder.inDescribe()) {
            throw new Error(
              "In parallel mode, " + method + " must be in a describe block or in a helper file"
            );
          }
        }
        function validateConfigForParallel() {
          if (!config.random) {
            throw new Error("Randomization cannot be disabled in parallel mode");
          }
          if (config.seed !== null && config.seed !== void 0) {
            throw new Error("Random seed cannot be set in parallel mode");
          }
        }
        this.describe = function(description, definitionFn) {
          ensureIsNotNested("describe");
          const filename = indirectCallerFilename(describeStackDepth());
          return suiteBuilder.describe(description, definitionFn, filename).metadata;
        };
        this.xdescribe = function(description, definitionFn) {
          ensureIsNotNested("xdescribe");
          const filename = indirectCallerFilename(describeStackDepth());
          return suiteBuilder.xdescribe(description, definitionFn, filename).metadata;
        };
        this.fdescribe = function(description, definitionFn) {
          ensureIsNotNested("fdescribe");
          ensureNonParallel("fdescribe");
          const filename = indirectCallerFilename(describeStackDepth());
          return suiteBuilder.fdescribe(description, definitionFn, filename).metadata;
        };
        this.it = function(description, fn, timeout) {
          ensureIsNotNested("it");
          const filename = indirectCallerFilename(itStackDepth());
          return suiteBuilder.it(description, fn, timeout, filename).metadata;
        };
        this.xit = function(description, fn, timeout) {
          ensureIsNotNested("xit");
          const filename = indirectCallerFilename(itStackDepth());
          return suiteBuilder.xit(description, fn, timeout, filename).metadata;
        };
        this.fit = function(description, fn, timeout) {
          ensureIsNotNested("fit");
          ensureNonParallel("fit");
          const filename = indirectCallerFilename(itStackDepth());
          return suiteBuilder.fit(description, fn, timeout, filename).metadata;
        };
        function itStackDepth() {
          return DEFAULT_IT_DESCRIBE_STACK_DEPTH + config.extraItStackFrames;
        }
        function describeStackDepth() {
          return DEFAULT_IT_DESCRIBE_STACK_DEPTH + config.extraDescribeStackFrames;
        }
        this.getSpecProperty = function(key) {
          if (!runner.currentRunable() || runner.currentRunable() == runner.currentSuite()) {
            throw new Error(
              "'getSpecProperty' was used when there was no current spec"
            );
          }
          return runner.currentRunable().getSpecProperty(key);
        };
        this.setSpecProperty = function(key, value) {
          if (!runner.currentRunable() || runner.currentRunable() == runner.currentSuite()) {
            throw new Error(
              "'setSpecProperty' was used when there was no current spec"
            );
          }
          runner.currentRunable().setSpecProperty(key, value);
        };
        this.setSuiteProperty = function(key, value) {
          if (!runner.currentSuite()) {
            throw new Error(
              "'setSuiteProperty' was used when there was no current suite"
            );
          }
          runner.currentSuite().setSuiteProperty(key, value);
        };
        this.debugLog = function(msg) {
          const maybeSpec = runner.currentRunable();
          if (!maybeSpec || !maybeSpec.debugLog) {
            throw new Error("'debugLog' was called when there was no current spec");
          }
          maybeSpec.debugLog(msg);
        };
        this.expect = function(actual) {
          const runable = runner.currentRunable();
          if (!runable) {
            throw new Error(
              "'expect' was used when there was no current spec, this could be because an asynchronous test timed out"
            );
          }
          return runable.expectationFactory(actual, runable);
        };
        this.expectAsync = function(actual) {
          const runable = runner.currentRunable();
          if (!runable) {
            throw new Error(
              "'expectAsync' was used when there was no current spec, this could be because an asynchronous test timed out"
            );
          }
          return runable.asyncExpectationFactory(actual, runable);
        };
        this.throwUnless = function(actual) {
          const runable = runner.currentRunable();
          return throwUnlessFactory(actual, runable);
        };
        this.throwUnlessAsync = function(actual) {
          const runable = runner.currentRunable();
          return throwUnlessAsyncFactory(actual, runable);
        };
        this.beforeEach = function(beforeEachFunction, timeout) {
          ensureIsNotNested("beforeEach");
          ensureNonParallelOrInHelperOrInDescribe("beforeEach");
          suiteBuilder.beforeEach(beforeEachFunction, timeout);
        };
        this.beforeAll = function(beforeAllFunction, timeout) {
          ensureIsNotNested("beforeAll");
          ensureNonParallelOrInDescribe(
            "In parallel mode, 'beforeAll' must be in a describe block. Use the globalSetup config property for exactly-once setup in parallel mode."
          );
          suiteBuilder.beforeAll(beforeAllFunction, timeout);
        };
        this.afterEach = function(afterEachFunction, timeout) {
          ensureIsNotNested("afterEach");
          ensureNonParallelOrInHelperOrInDescribe("afterEach");
          suiteBuilder.afterEach(afterEachFunction, timeout);
        };
        this.afterAll = function(afterAllFunction, timeout) {
          ensureIsNotNested("afterAll");
          ensureNonParallelOrInDescribe(
            "In parallel mode, 'afterAll' must be in a describe block. Use the globalTeardown config property for exactly-once teardown in parallel mode."
          );
          suiteBuilder.afterAll(afterAllFunction, timeout);
        };
        this.pending = function(message) {
          let fullMessage = j$.private.Spec.pendingSpecExceptionMessage;
          if (message) {
            fullMessage += message;
          }
          throw fullMessage;
        };
        this.fail = function(error) {
          if (!runner.currentRunable()) {
            throw new Error(
              "'fail' was used when there was no current spec, this could be because an asynchronous test timed out"
            );
          }
          let message = "Failed";
          if (error) {
            message += ": ";
            if (error.message) {
              message += error.message;
            } else if (j$.private.isString(error)) {
              message += error;
            } else {
              const pp = runableResources.makePrettyPrinter();
              message += pp(error);
            }
          }
          runner.currentRunable().addExpectationResult(false, {
            matcherName: "",
            passed: false,
            expected: "",
            actual: "",
            message,
            error: error && error.message ? error : null
          });
          if (config.stopSpecOnExpectationFailure) {
            throw new Error(message);
          }
        };
        this.pp = function(value) {
          const pp = runner.currentRunable() ? runableResources.makePrettyPrinter() : j$.private.basicPrettyPrinter;
          return pp(value);
        };
        this.cleanup_ = function() {
          uninstallGlobalErrors();
        };
        j$.private.deprecateMonkeyPatching(this, ["deprecated"]);
      }
      function indirectCallerFilename(depth) {
        const frames = new j$.private.StackTrace(new Error()).frames;
        return frames[depth] && frames[depth].file;
      }
      return Env;
    };
    getJasmineRequireObj().JsApiReporter = function(j$) {
      "use strict";
      function JsApiReporter(options) {
        const timer = options.timer || new j$.Timer();
        let status = "loaded";
        this.started = false;
        this.finished = false;
        this.runDetails = {};
        this.jasmineStarted = function() {
          this.started = true;
          status = "started";
          timer.start();
        };
        let executionTime;
        this.jasmineDone = function(runDetails) {
          this.finished = true;
          this.runDetails = runDetails;
          executionTime = timer.elapsed();
          status = "done";
        };
        this.status = function() {
          return status;
        };
        const suites = [];
        const suites_hash = {};
        this.suiteStarted = function(result) {
          suites_hash[result.id] = result;
        };
        this.suiteDone = function(result) {
          storeSuite(result);
        };
        this.suiteResults = function(index, length) {
          return suites.slice(index, index + length);
        };
        function storeSuite(result) {
          suites.push(result);
          suites_hash[result.id] = result;
        }
        this.suites = function() {
          return suites_hash;
        };
        const specs = [];
        this.specDone = function(result) {
          specs.push(result);
        };
        this.specResults = function(index, length) {
          return specs.slice(index, index + length);
        };
        this.specs = function() {
          return specs;
        };
        this.executionTime = function() {
          return executionTime;
        };
      }
      return JsApiReporter;
    };
    getJasmineRequireObj().AllOf = function(j$) {
      "use strict";
      function AllOf() {
        const expectedValues = Array.from(arguments);
        if (expectedValues.length === 0) {
          throw new TypeError(
            "jasmine.allOf() expects at least one argument to be passed."
          );
        }
        this.expectedValues = expectedValues;
      }
      AllOf.prototype.asymmetricMatch = function(other, matchersUtil) {
        for (const expectedValue of this.expectedValues) {
          if (!matchersUtil.equals(other, expectedValue)) {
            return false;
          }
        }
        return true;
      };
      AllOf.prototype.jasmineToString = function(pp) {
        return "<jasmine.allOf(" + pp(this.expectedValues) + ")>";
      };
      return AllOf;
    };
    getJasmineRequireObj().Any = function(j$) {
      "use strict";
      function Any(expectedObject) {
        if (typeof expectedObject === "undefined") {
          throw new TypeError(
            "jasmine.any() expects to be passed a constructor function. Please pass one or use jasmine.anything() to match any object."
          );
        }
        this.expectedObject = expectedObject;
      }
      Any.prototype.asymmetricMatch = function(other) {
        if (this.expectedObject == String) {
          return typeof other == "string" || other instanceof String;
        }
        if (this.expectedObject == Number) {
          return typeof other == "number" || other instanceof Number;
        }
        if (this.expectedObject == Function) {
          return typeof other == "function" || other instanceof Function;
        }
        if (this.expectedObject == Object) {
          return other !== null && typeof other == "object";
        }
        if (this.expectedObject == Boolean) {
          return typeof other == "boolean";
        }
        if (typeof Symbol != "undefined" && this.expectedObject == Symbol) {
          return typeof other == "symbol";
        }
        return other instanceof this.expectedObject;
      };
      Any.prototype.jasmineToString = function() {
        return "<jasmine.any(" + j$.private.fnNameFor(this.expectedObject) + ")>";
      };
      return Any;
    };
    getJasmineRequireObj().Anything = function(j$) {
      "use strict";
      function Anything() {
      }
      Anything.prototype.asymmetricMatch = function(other) {
        return other !== void 0 && other !== null;
      };
      Anything.prototype.jasmineToString = function() {
        return "<jasmine.anything>";
      };
      return Anything;
    };
    getJasmineRequireObj().ArrayContaining = function(j$) {
      "use strict";
      function ArrayContaining(sample) {
        this.sample = sample;
      }
      ArrayContaining.prototype.asymmetricMatch = function(other, matchersUtil) {
        if (!Array.isArray(this.sample)) {
          throw new Error(
            "You must provide an array to arrayContaining, not " + j$.private.basicPrettyPrinter(this.sample) + "."
          );
        }
        if (!Array.isArray(other) && this.sample.length > 0) {
          return false;
        }
        for (const item of this.sample) {
          if (!matchersUtil.contains(other, item)) {
            return false;
          }
        }
        return true;
      };
      ArrayContaining.prototype.jasmineToString = function(pp) {
        return "<jasmine.arrayContaining(" + pp(this.sample) + ")>";
      };
      return ArrayContaining;
    };
    getJasmineRequireObj().ArrayWithExactContents = function(j$) {
      "use strict";
      function ArrayWithExactContents(sample) {
        this.sample = sample;
      }
      ArrayWithExactContents.prototype.asymmetricMatch = function(other, matchersUtil) {
        if (!Array.isArray(this.sample)) {
          throw new Error(
            "You must provide an array to arrayWithExactContents, not " + j$.private.basicPrettyPrinter(this.sample) + "."
          );
        }
        if (this.sample.length !== other.length) {
          return false;
        }
        for (const item of this.sample) {
          if (!matchersUtil.contains(other, item)) {
            return false;
          }
        }
        return true;
      };
      ArrayWithExactContents.prototype.jasmineToString = function(pp) {
        return "<jasmine.arrayWithExactContents(" + pp(this.sample) + ")>";
      };
      return ArrayWithExactContents;
    };
    getJasmineRequireObj().Empty = function(j$) {
      "use strict";
      function Empty() {
      }
      Empty.prototype.asymmetricMatch = function(other) {
        if (j$.private.isString(other) || Array.isArray(other) || j$.private.isTypedArray(other)) {
          return other.length === 0;
        }
        if (j$.private.isMap(other) || j$.private.isSet(other)) {
          return other.size === 0;
        }
        if (j$.private.isObject(other)) {
          return Object.keys(other).length === 0;
        }
        return false;
      };
      Empty.prototype.jasmineToString = function() {
        return "<jasmine.empty>";
      };
      return Empty;
    };
    getJasmineRequireObj().Falsy = function(j$) {
      "use strict";
      function Falsy() {
      }
      Falsy.prototype.asymmetricMatch = function(other) {
        return !other;
      };
      Falsy.prototype.jasmineToString = function() {
        return "<jasmine.falsy>";
      };
      return Falsy;
    };
    getJasmineRequireObj().Is = function(j$) {
      "use strict";
      class Is {
        constructor(expected) {
          this.expected_ = expected;
        }
        asymmetricMatch(actual) {
          return actual === this.expected_;
        }
        jasmineToString(pp) {
          return `<jasmine.is(${pp(this.expected_)})>`;
        }
      }
      return Is;
    };
    getJasmineRequireObj().MapContaining = function(j$) {
      "use strict";
      function MapContaining(sample) {
        if (!j$.private.isMap(sample)) {
          throw new Error(
            "You must provide a map to `mapContaining`, not " + j$.private.basicPrettyPrinter(sample)
          );
        }
        this.sample = sample;
      }
      MapContaining.prototype.asymmetricMatch = function(other, matchersUtil) {
        if (!j$.private.isMap(other)) {
          return false;
        }
        for (const [key, value] of this.sample) {
          let hasMatch = false;
          for (const [oKey, oValue] of other) {
            if (matchersUtil.equals(oKey, key) && matchersUtil.equals(oValue, value)) {
              hasMatch = true;
              break;
            }
          }
          if (!hasMatch) {
            return false;
          }
        }
        return true;
      };
      MapContaining.prototype.jasmineToString = function(pp) {
        return "<jasmine.mapContaining(" + pp(this.sample) + ")>";
      };
      return MapContaining;
    };
    getJasmineRequireObj().NotEmpty = function(j$) {
      "use strict";
      function NotEmpty() {
      }
      NotEmpty.prototype.asymmetricMatch = function(other) {
        if (j$.private.isString(other) || Array.isArray(other) || j$.private.isTypedArray(other)) {
          return other.length !== 0;
        }
        if (j$.private.isMap(other) || j$.private.isSet(other)) {
          return other.size !== 0;
        }
        if (j$.private.isObject(other)) {
          return Object.keys(other).length !== 0;
        }
        return false;
      };
      NotEmpty.prototype.jasmineToString = function() {
        return "<jasmine.notEmpty>";
      };
      return NotEmpty;
    };
    getJasmineRequireObj().ObjectContaining = function(j$) {
      "use strict";
      function ObjectContaining(sample) {
        this.sample = sample;
      }
      function hasProperty(obj, property) {
        if (!obj || typeof obj !== "object") {
          return false;
        }
        if (Object.prototype.hasOwnProperty.call(obj, property)) {
          return true;
        }
        return hasProperty(Object.getPrototypeOf(obj), property);
      }
      ObjectContaining.prototype.asymmetricMatch = function(other, matchersUtil) {
        if (typeof this.sample !== "object") {
          throw new Error(
            "You must provide an object to objectContaining, not '" + this.sample + "'."
          );
        }
        if (typeof other !== "object") {
          return false;
        }
        for (const property in this.sample) {
          if (!hasProperty(other, property) || !matchersUtil.equals(this.sample[property], other[property])) {
            return false;
          }
        }
        return true;
      };
      ObjectContaining.prototype.valuesForDiff_ = function(other, pp) {
        if (!j$.private.isObject(other)) {
          return {
            self: this.jasmineToString(pp),
            other
          };
        }
        const filteredOther = {};
        Object.keys(this.sample).forEach(function(k) {
          filteredOther[k] = other[k];
        });
        return {
          self: this.sample,
          other: filteredOther
        };
      };
      ObjectContaining.prototype.jasmineToString = function(pp) {
        return "<jasmine.objectContaining(" + pp(this.sample) + ")>";
      };
      return ObjectContaining;
    };
    getJasmineRequireObj().SetContaining = function(j$) {
      "use strict";
      function SetContaining(sample) {
        if (!j$.private.isSet(sample)) {
          throw new Error(
            "You must provide a set to `setContaining`, not " + j$.private.basicPrettyPrinter(sample)
          );
        }
        this.sample = sample;
      }
      SetContaining.prototype.asymmetricMatch = function(other, matchersUtil) {
        if (!j$.private.isSet(other)) {
          return false;
        }
        for (const item of this.sample) {
          let hasMatch = false;
          for (const oItem of other) {
            if (matchersUtil.equals(oItem, item)) {
              hasMatch = true;
              break;
            }
          }
          if (!hasMatch) {
            return false;
          }
        }
        return true;
      };
      SetContaining.prototype.jasmineToString = function(pp) {
        return "<jasmine.setContaining(" + pp(this.sample) + ")>";
      };
      return SetContaining;
    };
    getJasmineRequireObj().StringContaining = function(j$) {
      "use strict";
      function StringContaining(expected) {
        if (!j$.private.isString(expected)) {
          throw new Error("Expected is not a String");
        }
        this.expected = expected;
      }
      StringContaining.prototype.asymmetricMatch = function(other) {
        if (!j$.private.isString(other)) {
          return false;
        }
        return other.indexOf(this.expected) !== -1;
      };
      StringContaining.prototype.jasmineToString = function() {
        return '<jasmine.stringContaining("' + this.expected + '")>';
      };
      return StringContaining;
    };
    getJasmineRequireObj().StringMatching = function(j$) {
      "use strict";
      function StringMatching(expected) {
        if (!j$.private.isString(expected) && !j$.private.isA("RegExp", expected)) {
          throw new Error("Expected is not a String or a RegExp");
        }
        this.regexp = new RegExp(expected);
      }
      StringMatching.prototype.asymmetricMatch = function(other) {
        return this.regexp.test(other);
      };
      StringMatching.prototype.jasmineToString = function() {
        return "<jasmine.stringMatching(" + this.regexp + ")>";
      };
      return StringMatching;
    };
    getJasmineRequireObj().Truthy = function(j$) {
      "use strict";
      function Truthy() {
      }
      Truthy.prototype.asymmetricMatch = function(other) {
        return !!other;
      };
      Truthy.prototype.jasmineToString = function() {
        return "<jasmine.truthy>";
      };
      return Truthy;
    };
    getJasmineRequireObj().buildExpectationResult = function(j$) {
      "use strict";
      function buildExpectationResult(options) {
        const exceptionFormatter = new j$.private.ExceptionFormatter();
        const result = {
          matcherName: options.matcherName,
          message: message(),
          stack: options.omitStackTrace ? "" : stack(),
          passed: options.passed,
          globalErrorType: options.globalErrorType
        };
        if (options.filename !== void 0) {
          result.filename = options.filename;
        }
        if (options.lineno !== void 0) {
          result.lineno = options.lineno;
        }
        if (!result.passed) {
          if (options.error && !j$.private.isString(options.error)) {
            if ("code" in options.error) {
              result.code = options.error.code;
            }
            if (options.error.code === "ERR_ASSERTION") {
              result.matcherName = "assert " + options.error.operator;
            }
          }
        }
        return result;
        function message() {
          if (options.passed) {
            return "Passed.";
          } else if (options.message) {
            return options.message;
          } else if (options.error) {
            return exceptionFormatter.message(options.error);
          }
          return "";
        }
        function stack() {
          if (options.passed) {
            return "";
          }
          let error = options.error;
          if (!error) {
            if (options.errorForStack) {
              error = options.errorForStack;
            } else if (options.stack) {
              error = options;
            } else {
              error = new Error(message());
            }
          }
          return exceptionFormatter.stack(error, { omitMessage: true });
        }
      }
      return buildExpectationResult;
    };
    getJasmineRequireObj().CallTracker = function(j$) {
      "use strict";
      function CallTracker() {
        let calls = [];
        const opts = {};
        this.track = function(context) {
          if (opts.cloneArgs) {
            context.args = opts.argsCloner(context.args);
          }
          calls.push(context);
        };
        this.any = function() {
          return !!calls.length;
        };
        this.count = function() {
          return calls.length;
        };
        this.argsFor = function(index) {
          const call = calls[index];
          return call ? call.args : [];
        };
        this.thisFor = function(index) {
          const call = calls[index];
          return call ? call.object : void 0;
        };
        this.all = function() {
          return calls;
        };
        this.allArgs = function() {
          return calls.map((c) => c.args);
        };
        this.first = function() {
          return calls[0];
        };
        this.mostRecent = function() {
          return calls[calls.length - 1];
        };
        this.reset = function() {
          calls = [];
        };
        this.saveArgumentsByValue = function(argsCloner = j$.private.util.cloneArgs) {
          opts.cloneArgs = true;
          opts.argsCloner = argsCloner;
        };
        this.unverifiedCount = function() {
          return calls.reduce((count, call) => count + (call.verified ? 0 : 1), 0);
        };
      }
      return CallTracker;
    };
    getJasmineRequireObj().Clock = function(j$) {
      "use strict";
      const NODE_JS = typeof process !== "undefined" && process.versions && typeof process.versions.node === "string";
      const IsMockClockTimingFn = /* @__PURE__ */ Symbol("IsMockClockTimingFn");
      function Clock(global, delayedFunctionSchedulerFactory, mockDate) {
        const realTimingFunctions = {
          setTimeout: global.setTimeout,
          clearTimeout: global.clearTimeout,
          setInterval: global.setInterval,
          clearInterval: global.clearInterval
        };
        const fakeTimingFunctions = {
          setTimeout: setTimeout2,
          clearTimeout: clearTimeout2,
          setInterval,
          clearInterval
        };
        let installed = false;
        let delayedFunctionScheduler;
        let timer;
        let tickMode = {
          mode: "manual",
          counter: 0
        };
        this.FakeTimeout = FakeTimeout;
        this.install = function() {
          if (!originalTimingFunctionsIntact()) {
            throw new Error(
              "Jasmine Clock was unable to install over custom global timer functions. Is the clock already installed?"
            );
          }
          replace(global, fakeTimingFunctions);
          timer = fakeTimingFunctions;
          delayedFunctionScheduler = delayedFunctionSchedulerFactory();
          installed = true;
          return this;
        };
        this.uninstall = function() {
          if (tickMode.mode === "auto") {
            tickMode = { mode: "manual", counter: tickMode.counter + 1 };
          }
          delayedFunctionScheduler = null;
          mockDate.uninstall();
          replace(global, realTimingFunctions);
          timer = realTimingFunctions;
          installed = false;
        };
        this.withMock = function(closure) {
          this.install();
          try {
            closure();
          } finally {
            this.uninstall();
          }
        };
        this.mockDate = function(initialDate) {
          mockDate.install(initialDate);
        };
        this.setTimeout = function(fn, delay, params) {
          return Function.prototype.apply.apply(timer.setTimeout, [
            global,
            arguments
          ]);
        };
        this.setInterval = function(fn, delay, params) {
          return Function.prototype.apply.apply(timer.setInterval, [
            global,
            arguments
          ]);
        };
        this.clearTimeout = function(id) {
          return Function.prototype.call.apply(timer.clearTimeout, [global, id]);
        };
        this.clearInterval = function(id) {
          return Function.prototype.call.apply(timer.clearInterval, [global, id]);
        };
        this.tick = function(millis) {
          if (installed) {
            delayedFunctionScheduler.tick(millis, function(millis2) {
              mockDate.tick(millis2);
            });
          } else {
            throw new Error(
              "Mock clock is not installed, use jasmine.clock().install()"
            );
          }
        };
        this.autoTick = function() {
          if (tickMode.mode === "auto") {
            return;
          }
          tickMode = { mode: "auto", counter: tickMode.counter + 1 };
          advanceUntilModeChanges();
        };
        setTimeout2[IsMockClockTimingFn] = true;
        clearTimeout2[IsMockClockTimingFn] = true;
        setInterval[IsMockClockTimingFn] = true;
        clearInterval[IsMockClockTimingFn] = true;
        j$.private.deprecateMonkeyPatching(this);
        return this;
        async function advanceUntilModeChanges() {
          if (!installed) {
            throw new Error(
              "Mock clock is not installed, use jasmine.clock().install()"
            );
          }
          const { counter } = tickMode;
          while (true) {
            await newMacrotask();
            if (tickMode.counter !== counter || !installed || delayedFunctionScheduler === null) {
              return;
            }
            if (!delayedFunctionScheduler.isEmpty()) {
              delayedFunctionScheduler.runNextQueuedFunction(function(millis) {
                mockDate.tick(millis);
              });
            }
          }
        }
        async function newMacrotask() {
          if (NODE_JS) {
            return new Promise((resolve) => void setImmediate(resolve));
          }
          const channel = new MessageChannel();
          await new Promise((resolve) => {
            channel.port1.onmessage = resolve;
            channel.port2.postMessage(void 0);
          });
          channel.port1.close();
          channel.port2.close();
          await new Promise((resolve) => {
            realTimingFunctions.setTimeout.call(global, resolve);
          });
        }
        function originalTimingFunctionsIntact() {
          return global.setTimeout === realTimingFunctions.setTimeout && global.clearTimeout === realTimingFunctions.clearTimeout && global.setInterval === realTimingFunctions.setInterval && global.clearInterval === realTimingFunctions.clearInterval;
        }
        function replace(dest, source) {
          for (const prop in source) {
            dest[prop] = source[prop];
          }
        }
        function setTimeout2(fn, delay) {
          if (!NODE_JS) {
            return delayedFunctionScheduler.scheduleFunction(
              fn,
              delay,
              argSlice(arguments, 2)
            );
          }
          const timeout = new FakeTimeout();
          delayedFunctionScheduler.scheduleFunction(
            fn,
            delay,
            argSlice(arguments, 2),
            false,
            timeout
          );
          return timeout;
        }
        function clearTimeout2(id) {
          return delayedFunctionScheduler.removeFunctionWithId(id);
        }
        function setInterval(fn, interval) {
          if (!NODE_JS) {
            return delayedFunctionScheduler.scheduleFunction(
              fn,
              interval,
              argSlice(arguments, 2),
              true
            );
          }
          const timeout = new FakeTimeout();
          delayedFunctionScheduler.scheduleFunction(
            fn,
            interval,
            argSlice(arguments, 2),
            true,
            timeout
          );
          return timeout;
        }
        function clearInterval(id) {
          return delayedFunctionScheduler.removeFunctionWithId(id);
        }
        function argSlice(argsObj, n) {
          return Array.prototype.slice.call(argsObj, n);
        }
      }
      function FakeTimeout() {
      }
      FakeTimeout.prototype.ref = function() {
        return this;
      };
      FakeTimeout.prototype.unref = function() {
        return this;
      };
      Clock.IsMockClockTimingFn = IsMockClockTimingFn;
      return Clock;
    };
    getJasmineRequireObj().CompleteOnFirstErrorSkipPolicy = function(j$) {
      "use strict";
      function CompleteOnFirstErrorSkipPolicy(queueableFns) {
        this.queueableFns_ = queueableFns;
        this.erroredFnIx_ = null;
      }
      CompleteOnFirstErrorSkipPolicy.prototype.skipTo = function(lastRanFnIx) {
        let i;
        for (i = lastRanFnIx + 1; i < this.queueableFns_.length && this.shouldSkip_(i); i++) {
        }
        return i;
      };
      CompleteOnFirstErrorSkipPolicy.prototype.fnErrored = function(fnIx) {
        this.erroredFnIx_ = fnIx;
      };
      CompleteOnFirstErrorSkipPolicy.prototype.shouldSkip_ = function(fnIx) {
        if (this.erroredFnIx_ === null) {
          return false;
        }
        const fn = this.queueableFns_[fnIx];
        const candidateSuite = fn.suite;
        const errorSuite = this.queueableFns_[this.erroredFnIx_].suite;
        const wasCleanupFn = fn.type === "afterEach" || fn.type === "afterAll" || fn.type === "specCleanup";
        return !wasCleanupFn || candidateSuite && isDescendent(candidateSuite, errorSuite);
      };
      function isDescendent(candidate, ancestor) {
        if (!candidate.parentSuite) {
          return false;
        } else if (candidate.parentSuite === ancestor) {
          return true;
        } else {
          return isDescendent(candidate.parentSuite, ancestor);
        }
      }
      return CompleteOnFirstErrorSkipPolicy;
    };
    getJasmineRequireObj().Configuration = function(j$) {
      "use strict";
      const defaultConfig = {
        /**
         * Whether to randomize spec execution order
         * @name Configuration#random
         * @since 3.3.0
         * @type Boolean
         * @default true
         */
        random: true,
        /**
         * Seed to use as the basis of randomization.
         * Null causes the seed to be determined randomly at the start of execution.
         * @name Configuration#seed
         * @since 3.3.0
         * @type (number|string)
         * @default null
         */
        seed: null,
        /**
         * Whether to stop execution of the suite after the first spec failure
         *
         * <p>In parallel mode, `stopOnSpecFailure` works on a "best effort"
         * basis. Jasmine will stop execution as soon as practical after a failure
         * but it might not be immediate.</p>
         * @name Configuration#stopOnSpecFailure
         * @since 3.9.0
         * @type Boolean
         * @default false
         */
        stopOnSpecFailure: false,
        /**
         * Whether to fail the spec if it ran no expectations. By default
         * a spec that ran no expectations is reported as passed. Setting this
         * to true will report such spec as a failure.
         * @name Configuration#failSpecWithNoExpectations
         * @since 3.5.0
         * @type Boolean
         * @default false
         */
        failSpecWithNoExpectations: false,
        /**
         * Whether to cause specs to only have one expectation failure.
         * @name Configuration#stopSpecOnExpectationFailure
         * @since 3.3.0
         * @type Boolean
         * @default false
         */
        stopSpecOnExpectationFailure: false,
        /**
         * A function that takes a spec and returns true if it should be executed
         * or false if it should be skipped.
         * @callback SpecFilter
         * @param {Spec} spec - The spec that the filter is being applied to.
         * @return boolean
         */
        /**
         * Function to use to filter specs
         * @name Configuration#specFilter
         * @since 3.3.0
         * @type SpecFilter
         * @default A function that always returns true.
         */
        specFilter: function() {
          return true;
        },
        // TODO: remove hideDisabled when HtmlReporter is removed
        /**
         * Whether reporters should hide disabled specs from their output.
         * Currently only supported by Jasmine's HTMLReporter
         * @name Configuration#hideDisabled
         * @since 3.3.0
         * @type Boolean
         * @default false
         * @deprecated
         */
        hideDisabled: false,
        /**
         * Clean closures when a suite is done running (done by clearing the stored function reference).
         * This prevents memory leaks, but you won't be able to run jasmine multiple times.
         * @name Configuration#autoCleanClosures
         * @since 3.10.0
         * @type boolean
         * @default true
         */
        autoCleanClosures: true,
        /**
         * Whether to forbid duplicate spec or suite names. If set to true, using
         * the same name multiple times in the same immediate parent suite is an
         * error.
         * @name Configuration#forbidDuplicateNames
         * @type boolean
         * @default true
         */
        forbidDuplicateNames: true,
        /**
         * Whether to issue warnings for certain deprecated functionality
         * every time it's used. If not set or set to false, deprecation warnings
         * for methods that tend to be called frequently will be issued only once
         * or otherwise throttled to prevent the suite output from being flooded
         * with warnings.
         * @name Configuration#verboseDeprecations
         * @since 3.6.0
         * @type Boolean
         * @default false
         */
        verboseDeprecations: false,
        /**
         * Whether to detect late promise rejection handling during spec
         * execution. If this option is enabled, a promise rejection that triggers
         * the JavaScript runtime's unhandled rejection event will not be treated
         * as an error as long as it's handled before the spec finishes.
         *
         * This option is off by default because it imposes a performance penalty.
         * @name Configuration#detectLateRejectionHandling
         * @since 5.10.0
         * @type Boolean
         * @default false
         */
        detectLateRejectionHandling: false,
        /**
         * The number of extra stack frames inserted by a wrapper around {@link it}
         * or by some other local modification. Jasmine uses this to determine the
         * filename for {@link SpecStartedEvent} and {@link SpecDoneEvent}.
         * @name Configuration#extraItStackFrames
         * @since 5.13.0
         * @type number
         * @default 0
         */
        extraItStackFrames: 0,
        /**
         * The number of extra stack frames inserted by a wrapper around
         * {@link describe} or by some other local modification. Jasmine uses this
         * to determine the filename for {@link SpecStartedEvent} and
         * {@link SpecDoneEvent}.
         * @name Configuration#extraDescribeStackFrames
         * @since 5.13.0
         * @type number
         * @default 0
         */
        extraDescribeStackFrames: 0,
        /**
         * The strategy to use in Safari and similar browsers to determine how often
         * to yield control by calling setTimeout. If set to "count", the default,
         * the frequency of setTimeout calls is based on the number of relevant
         * function calls. If set to "time", the frequency of setTimeout calls is
         * based on elapsed time. Using "time" may provide a significant performance
         * improvement, but as of 6.0 it hasn't been tested with a wide variety of
         * workloads and should be considered experimental.
         * @name Configuration#safariYieldStrategy
         * @since 6.0.0
         * @type 'count' | 'time'
         * @default 'count'
         */
        safariYieldStrategy: "count"
      };
      Object.freeze(defaultConfig);
      class Configuration {
        #values;
        constructor() {
          this.#values = { ...defaultConfig };
          for (const k of Object.keys(defaultConfig)) {
            Object.defineProperty(this, k, {
              enumerable: true,
              get() {
                return this.#values[k];
              }
            });
          }
        }
        copy() {
          return { ...this.#values };
        }
        update(changes) {
          const booleanProps = [
            "random",
            "failSpecWithNoExpectations",
            "hideDisabled",
            "stopOnSpecFailure",
            "stopSpecOnExpectationFailure",
            "autoCleanClosures",
            "forbidDuplicateNames",
            "detectLateRejectionHandling",
            "verboseDeprecations"
          ];
          for (const k of booleanProps) {
            if (typeof changes[k] !== "undefined") {
              this.#values[k] = changes[k];
            }
          }
          if (changes.specFilter) {
            this.#values.specFilter = changes.specFilter;
          }
          if (typeof changes.seed !== "undefined") {
            this.#values.seed = changes.seed;
          }
          if (typeof changes.extraItStackFrames !== "undefined") {
            this.#values.extraItStackFrames = changes.extraItStackFrames;
          }
          if (typeof changes.extraDescribeStackFrames !== "undefined") {
            this.#values.extraDescribeStackFrames = changes.extraDescribeStackFrames;
          }
          if (typeof changes.safariYieldStrategy !== "undefined") {
            const v = changes.safariYieldStrategy;
            if (v === "count" || v === "time") {
              this.#values.safariYieldStrategy = v;
            } else {
              throw new Error(
                "Invalid safariYieldStrategy value. Valid values are 'count' and 'time'."
              );
            }
          }
        }
      }
      return Configuration;
    };
    getJasmineRequireObj().CurrentRunableTracker = function() {
      "use strict";
      class CurrentRunableTracker {
        #currentSpec;
        #currentlyExecutingSuites;
        constructor() {
          this.#currentlyExecutingSuites = [];
        }
        currentRunable() {
          return this.currentSpec() || this.currentSuite();
        }
        currentSpec() {
          return this.#currentSpec;
        }
        setCurrentSpec(spec) {
          this.#currentSpec = spec;
        }
        currentSuite() {
          return this.#currentlyExecutingSuites[this.#currentlyExecutingSuites.length - 1];
        }
        pushSuite(suite) {
          this.#currentlyExecutingSuites.push(suite);
        }
        popSuite() {
          this.#currentlyExecutingSuites.pop();
        }
      }
      return CurrentRunableTracker;
    };
    getJasmineRequireObj().DelayedFunctionScheduler = function(j$) {
      "use strict";
      function DelayedFunctionScheduler() {
        this.scheduledLookup_ = [];
        this.scheduledFunctions_ = {};
        this.currentTime_ = 0;
        this.delayedFnStartCount_ = 1e12;
        this.deletedKeys_ = [];
        this.tick = function(millis, tickDate) {
          millis = millis || 0;
          const endTime = this.currentTime_ + millis;
          this.runScheduledFunctions_(endTime, tickDate);
        };
        this.scheduleFunction = function(funcToCall, millis, params, recurring, timeoutKey, runAtMillis) {
          if (typeof funcToCall === "string") {
            throw new Error(
              "The mock clock does not support the eval form of setTimeout and setInterval. Pass a function instead of a string."
            );
          }
          millis = millis || 0;
          timeoutKey = timeoutKey || ++this.delayedFnStartCount_;
          runAtMillis = runAtMillis || this.currentTime_ + millis;
          const funcToSchedule = {
            runAtMillis,
            funcToCall,
            recurring,
            params,
            timeoutKey,
            millis
          };
          if (runAtMillis in this.scheduledFunctions_) {
            this.scheduledFunctions_[runAtMillis].push(funcToSchedule);
          } else {
            this.scheduledFunctions_[runAtMillis] = [funcToSchedule];
            this.scheduledLookup_.push(runAtMillis);
            this.scheduledLookup_.sort(function(a, b) {
              return a - b;
            });
          }
          return timeoutKey;
        };
        this.removeFunctionWithId = function(timeoutKey) {
          this.deletedKeys_.push(timeoutKey);
          for (const runAtMillis in this.scheduledFunctions_) {
            const funcs = this.scheduledFunctions_[runAtMillis];
            const i = indexOfFirstToPass(funcs, function(func) {
              return func.timeoutKey === timeoutKey;
            });
            if (i > -1) {
              if (funcs.length === 1) {
                delete this.scheduledFunctions_[runAtMillis];
                this.deleteFromLookup_(runAtMillis);
              } else {
                funcs.splice(i, 1);
              }
              break;
            }
          }
        };
        this.isEmpty = function() {
          return this.scheduledFunctions_.length === 0;
        };
        this.runNextQueuedFunction = function(tickDate) {
          if (this.scheduledLookup_.length === 0) {
            return;
          }
          const newCurrentTime = this.scheduledLookup_[0];
          if (newCurrentTime >= this.currentTime_) {
            tickDate(newCurrentTime - this.currentTime_);
            this.currentTime_ = newCurrentTime;
          }
          const funcsAtTime = this.scheduledFunctions_[this.currentTime_];
          const fn = funcsAtTime.shift();
          if (funcsAtTime.length === 0) {
            delete this.scheduledFunctions_[this.currentTime_];
            this.scheduledLookup_.splice(0, 1);
          }
          if (fn.recurring) {
            this.reschedule_(fn);
          }
          fn.funcToCall.apply(null, fn.params || []);
        };
        return this;
      }
      DelayedFunctionScheduler.prototype.runScheduledFunctions_ = function(endTime, tickDate) {
        tickDate = tickDate || function() {
        };
        if (this.scheduledLookup_.length === 0 || this.scheduledLookup_[0] > endTime) {
          if (endTime >= this.currentTime_) {
            tickDate(endTime - this.currentTime_);
            this.currentTime_ = endTime;
          }
          return;
        }
        do {
          this.deletedKeys_ = [];
          const newCurrentTime = this.scheduledLookup_.shift();
          if (newCurrentTime >= this.currentTime_) {
            tickDate(newCurrentTime - this.currentTime_);
            this.currentTime_ = newCurrentTime;
          }
          const funcsToRun = this.scheduledFunctions_[this.currentTime_];
          delete this.scheduledFunctions_[this.currentTime_];
          for (const fn of funcsToRun) {
            if (fn.recurring) {
              this.reschedule_(fn);
            }
          }
          for (const fn of funcsToRun) {
            if (this.deletedKeys_.includes(fn.timeoutKey)) {
              return;
            }
            fn.funcToCall.apply(null, fn.params || []);
          }
          this.deletedKeys_ = [];
        } while (this.scheduledLookup_.length > 0 && // checking first if we're out of time prevents setTimeout(0)
        // scheduled in a funcToRun from forcing an extra iteration
        this.currentTime_ !== endTime && this.scheduledLookup_[0] <= endTime);
        if (endTime >= this.currentTime_) {
          tickDate(endTime - this.currentTime_);
          this.currentTime_ = endTime;
        }
      };
      DelayedFunctionScheduler.prototype.reschedule_ = function(scheduledFn) {
        this.scheduleFunction(
          scheduledFn.funcToCall,
          scheduledFn.millis,
          scheduledFn.params,
          true,
          scheduledFn.timeoutKey,
          scheduledFn.runAtMillis + scheduledFn.millis
        );
      };
      DelayedFunctionScheduler.prototype.deleteFromLookup_ = function(key) {
        const value = Number(key);
        const i = indexOfFirstToPass(this.scheduledLookup_, function(millis) {
          return millis === value;
        });
        if (i > -1) {
          this.scheduledLookup_.splice(i, 1);
        }
      };
      function indexOfFirstToPass(array, testFn) {
        let index = -1;
        for (let i = 0; i < array.length; ++i) {
          if (testFn(array[i])) {
            index = i;
            break;
          }
        }
        return index;
      }
      return DelayedFunctionScheduler;
    };
    getJasmineRequireObj().deprecateMonkeyPatching = function(j$) {
      return function deprecateMonkeyPatching(obj, keysToSkip) {
        for (const key of Object.keys(obj)) {
          if (!keysToSkip?.includes(key)) {
            let value = obj[key];
            Object.defineProperty(obj, key, {
              enumerable: key in obj,
              get() {
                return value;
              },
              set(newValue) {
                j$.getEnv().deprecated(
                  "Monkey patching detected. Code that overwrites parts of Jasmine, except globala and other properties that are documented as writeable, is not supported and will break in a future release."
                );
                value = newValue;
              }
            });
          }
        }
      };
    };
    getJasmineRequireObj().Deprecator = function(j$) {
      "use strict";
      function Deprecator(topSuite) {
        this.topSuite_ = topSuite;
        this.verbose_ = false;
        this.toSuppress_ = [];
      }
      const verboseNote = "Note: This message will be shown only once. Set the verboseDeprecations config property to true to see every occurrence.";
      Deprecator.prototype.verboseDeprecations = function(enabled) {
        this.verbose_ = enabled;
      };
      Deprecator.prototype.addDeprecationWarning = function(runnable, deprecation, options) {
        options = options || {};
        if (!this.verbose_ && !j$.private.isError(deprecation)) {
          if (this.toSuppress_.indexOf(deprecation) !== -1) {
            return;
          }
          this.toSuppress_.push(deprecation);
        }
        this.log_(runnable, deprecation, options);
        this.report_(runnable, deprecation, options);
      };
      Deprecator.prototype.log_ = function(runnable, deprecation, options) {
        if (j$.private.isError(deprecation)) {
          console.error(deprecation);
          return;
        }
        let context;
        if (runnable === this.topSuite_ || options.ignoreRunnable) {
          context = "";
        } else if (runnable.children) {
          context = " (in suite: " + runnable.getFullName() + ")";
        } else {
          context = " (in spec: " + runnable.getFullName() + ")";
        }
        if (!options.omitStackTrace) {
          context += "\n" + this.stackTrace_();
        }
        if (!this.verbose_) {
          context += "\n" + verboseNote;
        }
        console.error("DEPRECATION: " + deprecation + context);
      };
      Deprecator.prototype.stackTrace_ = function() {
        const formatter = new j$.private.ExceptionFormatter();
        return formatter.stack(new Error()).replace(/^Error\n/m, "");
      };
      Deprecator.prototype.report_ = function(runnable, deprecation, options) {
        if (options.ignoreRunnable) {
          runnable = this.topSuite_;
        }
        if (j$.private.isError(deprecation)) {
          runnable.addDeprecationWarning(deprecation);
          return;
        }
        if (!this.verbose_) {
          deprecation += "\n" + verboseNote;
        }
        runnable.addDeprecationWarning({
          message: deprecation,
          omitStackTrace: options.omitStackTrace || false
        });
      };
      return Deprecator;
    };
    getJasmineRequireObj().errors = function() {
      "use strict";
      function ExpectationFailed() {
      }
      ExpectationFailed.prototype = new Error();
      ExpectationFailed.prototype.constructor = ExpectationFailed;
      return {
        ExpectationFailed
      };
    };
    getJasmineRequireObj().ExceptionFormatter = function(j$) {
      "use strict";
      const ignoredProperties = [
        "name",
        "message",
        "stack",
        "fileName",
        "sourceURL",
        "line",
        "lineNumber",
        "column",
        "description",
        "jasmineMessage",
        "errors"
      ];
      function ExceptionFormatter(options) {
        const jasmineFile = options && options.jasmineFile || j$.private.util.jasmineFile();
        this.message = function(error) {
          let message = "";
          if (error.jasmineMessage) {
            message += error.jasmineMessage;
          } else if (error.name && error.message) {
            message += error.name + ": " + error.message;
          } else if (error.message) {
            message += error.message;
          } else {
            message += error.toString() + " thrown";
          }
          if (error.fileName || error.sourceURL) {
            message += " in " + (error.fileName || error.sourceURL);
          }
          if (error.line || error.lineNumber) {
            message += " (line " + (error.line || error.lineNumber) + ")";
          }
          return message;
        };
        this.stack = function(error, { omitMessage } = {}) {
          if (!error || !error.stack) {
            return null;
          }
          const lines = this.stack_(error, {
            messageHandling: omitMessage ? "omit" : void 0
          });
          return lines.join("\n");
        };
        this.stack_ = function(error, { messageHandling }) {
          let lines = formatProperties(error).split("\n");
          if (lines[lines.length - 1] === "") {
            lines.pop();
          }
          const stackTrace = new j$.private.StackTrace(error);
          lines = lines.concat(filterJasmine(stackTrace));
          if (messageHandling === "require") {
            lines.unshift(stackTrace.message || "Error: " + error.message);
          } else if (messageHandling !== "omit" && stackTrace.message) {
            lines.unshift(stackTrace.message);
          }
          if (error.cause && error.cause instanceof Error) {
            const substack = this.stack_(error.cause, {
              messageHandling: "require"
            });
            substack[0] = "Caused by: " + substack[0];
            lines = lines.concat(substack);
          }
          if (Array.isArray(error.errors)) {
            for (let i = 0; i < error.errors.length; i++) {
              if (error.errors[i] instanceof Error) {
                lines.push("");
                const substack = this.stack_(error.errors[i], {
                  messageHandling: "require"
                });
                substack[0] = "Error " + (i + 1) + ": " + substack[0];
                lines = lines.concat(substack.map((x) => "   " + x));
              }
            }
          }
          return lines;
        };
        function filterJasmine(stackTrace) {
          const result = [];
          const jasmineMarker = stackTrace.style === "webkit" ? "<Jasmine>" : "    at <Jasmine>";
          stackTrace.frames.forEach(function(frame) {
            if (frame.file !== jasmineFile) {
              result.push(frame.raw);
            } else if (result[result.length - 1] !== jasmineMarker) {
              result.push(jasmineMarker);
            }
          });
          return result;
        }
        function formatProperties(error) {
          if (!(error instanceof Object)) {
            return;
          }
          const result = {};
          let empty = true;
          for (const prop of Object.keys(error)) {
            if (ignoredProperties.includes(prop)) {
              continue;
            }
            result[prop] = error[prop];
            empty = false;
          }
          if (!empty) {
            return "error properties: " + j$.private.basicPrettyPrinter(result) + "\n";
          }
          return "";
        }
      }
      return ExceptionFormatter;
    };
    getJasmineRequireObj().Expectation = function(j$) {
      "use strict";
      function Expectation(options) {
        this.expector = new j$.private.Expector(options);
        const customMatchers = options.customMatchers || {};
        for (const matcherName in customMatchers) {
          this[matcherName] = wrapSyncCompare(
            matcherName,
            customMatchers[matcherName]
          );
        }
      }
      Expectation.prototype.withContext = function withContext(message) {
        return addFilter(this, new ContextAddingFilter(message));
      };
      Object.defineProperty(Expectation.prototype, "not", {
        get: function() {
          return addFilter(this, syncNegatingFilter);
        }
      });
      function AsyncExpectation(options) {
        this.expector = new j$.private.Expector(options);
        const customAsyncMatchers = options.customAsyncMatchers || {};
        for (const matcherName in customAsyncMatchers) {
          this[matcherName] = wrapAsyncCompare(
            matcherName,
            customAsyncMatchers[matcherName]
          );
        }
      }
      AsyncExpectation.prototype.withContext = function withContext(message) {
        return addFilter(this, new ContextAddingFilter(message));
      };
      Object.defineProperty(AsyncExpectation.prototype, "not", {
        get: function() {
          return addFilter(this, asyncNegatingFilter);
        }
      });
      Object.defineProperty(AsyncExpectation.prototype, "already", {
        get: function() {
          return addFilter(this, expectSettledPromiseFilter);
        }
      });
      function wrapSyncCompare(name, matcherFactory) {
        return function() {
          const result = this.expector.compare(name, matcherFactory, arguments);
          this.expector.processResult(result);
        };
      }
      function wrapAsyncCompare(name, matcherFactory) {
        return function() {
          const errorForStack = new Error();
          return this.expector.compare(name, matcherFactory, arguments).then((result) => {
            this.expector.processResult(result, errorForStack);
          });
        };
      }
      function addCoreMatchers(prototype, matchers, wrapper) {
        for (const matcherName in matchers) {
          const matcher = matchers[matcherName];
          prototype[matcherName] = wrapper(matcherName, matcher);
        }
      }
      function addFilter(source, filter) {
        const result = Object.create(source);
        result.expector = source.expector.addFilter(filter);
        return result;
      }
      function negatedFailureMessage(result, matcherName, args, matchersUtil) {
        if (result.message) {
          if (j$.private.isFunction(result.message)) {
            return result.message();
          } else {
            return result.message;
          }
        }
        args = args.slice();
        args.unshift(true);
        args.unshift(matcherName);
        return matchersUtil.buildFailureMessage.apply(matchersUtil, args);
      }
      function negate(result) {
        result.pass = !result.pass;
        return result;
      }
      const syncNegatingFilter = {
        selectComparisonFunc: function(matcher) {
          function defaultNegativeCompare() {
            return negate(matcher.compare.apply(null, arguments));
          }
          return matcher.negativeCompare || defaultNegativeCompare;
        },
        buildFailureMessage: negatedFailureMessage
      };
      const asyncNegatingFilter = {
        selectComparisonFunc: function(matcher) {
          function defaultNegativeCompare() {
            return matcher.compare.apply(this, arguments).then(negate);
          }
          return matcher.negativeCompare || defaultNegativeCompare;
        },
        buildFailureMessage: negatedFailureMessage
      };
      const expectSettledPromiseFilter = {
        selectComparisonFunc: function(matcher) {
          return function(actual) {
            const matcherArgs = arguments;
            return j$.private.isPending(actual).then(function(isPending) {
              if (isPending) {
                return {
                  pass: false,
                  message: "Expected a promise to be settled (via expectAsync(...).already) but it was pending."
                };
              } else {
                return matcher.compare.apply(null, matcherArgs);
              }
            });
          };
        }
      };
      function ContextAddingFilter(message) {
        this.message = message;
      }
      ContextAddingFilter.prototype.modifyFailureMessage = function(msg) {
        if (msg.indexOf("\n") === -1) {
          return this.message + ": " + msg;
        } else {
          return this.message + ":\n" + indent(msg);
        }
      };
      function indent(s) {
        return s.replace(/^/gm, "    ");
      }
      return {
        factory: function(options) {
          return new Expectation(options || {});
        },
        addCoreMatchers: function(matchers) {
          addCoreMatchers(Expectation.prototype, matchers, wrapSyncCompare);
        },
        asyncFactory: function(options) {
          return new AsyncExpectation(options || {});
        },
        addAsyncCoreMatchers: function(matchers) {
          addCoreMatchers(AsyncExpectation.prototype, matchers, wrapAsyncCompare);
        }
      };
    };
    getJasmineRequireObj().ExpectationFilterChain = function() {
      "use strict";
      function ExpectationFilterChain(maybeFilter, prev) {
        this.filter_ = maybeFilter;
        this.prev_ = prev;
      }
      ExpectationFilterChain.prototype.addFilter = function(filter) {
        return new ExpectationFilterChain(filter, this);
      };
      ExpectationFilterChain.prototype.selectComparisonFunc = function(matcher) {
        return this.callFirst_("selectComparisonFunc", arguments).result;
      };
      ExpectationFilterChain.prototype.buildFailureMessage = function(result, matcherName, args, matchersUtil) {
        return this.callFirst_("buildFailureMessage", arguments).result;
      };
      ExpectationFilterChain.prototype.modifyFailureMessage = function(msg) {
        const result = this.callFirst_("modifyFailureMessage", arguments).result;
        return result || msg;
      };
      ExpectationFilterChain.prototype.callFirst_ = function(fname, args) {
        if (this.prev_) {
          const prevResult = this.prev_.callFirst_(fname, args);
          if (prevResult.found) {
            return prevResult;
          }
        }
        if (this.filter_ && this.filter_[fname]) {
          return {
            found: true,
            result: this.filter_[fname].apply(this.filter_, args)
          };
        }
        return { found: false };
      };
      return ExpectationFilterChain;
    };
    getJasmineRequireObj().Expector = function(j$) {
      "use strict";
      function Expector(options) {
        this.matchersUtil = options.matchersUtil || {
          buildFailureMessage: function() {
          }
        };
        this.actual = options.actual;
        this.addExpectationResult = options.addExpectationResult || function() {
        };
        this.filters = new j$.private.ExpectationFilterChain();
      }
      Expector.prototype.instantiateMatcher = function(matcherName, matcherFactory, args) {
        this.matcherName = matcherName;
        this.args = Array.prototype.slice.call(args, 0);
        this.expected = this.args.slice(0);
        this.args.unshift(this.actual);
        const matcher = matcherFactory(this.matchersUtil);
        const comparisonFunc = this.filters.selectComparisonFunc(matcher);
        return comparisonFunc || matcher.compare;
      };
      Expector.prototype.buildMessage = function(result) {
        if (result.pass) {
          return "";
        }
        const defaultMessage = () => {
          if (!result.message) {
            const args = this.args.slice();
            args.unshift(false);
            args.unshift(this.matcherName);
            return this.matchersUtil.buildFailureMessage.apply(
              this.matchersUtil,
              args
            );
          } else if (j$.private.isFunction(result.message)) {
            return result.message();
          } else {
            return result.message;
          }
        };
        const msg = this.filters.buildFailureMessage(
          result,
          this.matcherName,
          this.args,
          this.matchersUtil,
          defaultMessage
        );
        return this.filters.modifyFailureMessage(msg || defaultMessage());
      };
      Expector.prototype.compare = function(matcherName, matcherFactory, args) {
        const matcherCompare = this.instantiateMatcher(
          matcherName,
          matcherFactory,
          args
        );
        return matcherCompare.apply(null, this.args);
      };
      Expector.prototype.addFilter = function(filter) {
        const result = Object.create(this);
        result.filters = this.filters.addFilter(filter);
        return result;
      };
      Expector.prototype.processResult = function(result, errorForStack) {
        const message = this.buildMessage(result);
        if (this.expected.length === 1) {
          this.expected = this.expected[0];
        }
        this.addExpectationResult(result.pass, {
          matcherName: this.matcherName,
          passed: result.pass,
          message,
          error: errorForStack ? void 0 : result.error,
          errorForStack: errorForStack || void 0
        });
      };
      return Expector;
    };
    getJasmineRequireObj().formatErrorMsg = function() {
      "use strict";
      function generateErrorMsg(domain, usage) {
        const usageDefinition = usage ? "\nUsage: " + usage : "";
        return function errorMsg(msg) {
          return domain + " : " + msg + usageDefinition;
        };
      }
      return generateErrorMsg;
    };
    getJasmineRequireObj().GlobalErrors = function(j$) {
      "use strict";
      class GlobalErrors {
        #getConfig;
        #adapter;
        #handlers;
        #overrideHandler;
        #onRemoveOverrideHandler;
        #pendingUnhandledRejections;
        constructor(global, getConfig2) {
          global = global || j$.getGlobal();
          this.#getConfig = getConfig2;
          this.#pendingUnhandledRejections = /* @__PURE__ */ new Map();
          this.#handlers = [];
          this.#overrideHandler = null;
          this.#onRemoveOverrideHandler = null;
          const dispatch = {
            onUncaughtException: this.#onUncaughtException.bind(this),
            onUnhandledRejection: this.#onUnhandledRejection.bind(this),
            onRejectionHandled: this.#onRejectionHandled.bind(this)
          };
          if (global.process && global.process.listeners && j$.private.isFunction(global.process.on)) {
            this.#adapter = new NodeAdapter(global, dispatch);
          } else {
            this.#adapter = new BrowserAdapter(global, dispatch);
          }
        }
        install() {
          this.#adapter.install();
        }
        uninstall() {
          this.#adapter.uninstall();
        }
        pushListener(listener) {
          this.#handlers.push(listener);
        }
        popListener(listener) {
          if (!listener) {
            throw new Error("popListener expects a listener");
          }
          this.#handlers.pop();
        }
        setOverrideListener(listener, onRemove) {
          if (this.#overrideHandler) {
            throw new Error("Can't set more than one override listener at a time");
          }
          this.#overrideHandler = listener;
          this.#onRemoveOverrideHandler = onRemove;
        }
        removeOverrideListener() {
          if (this.#onRemoveOverrideHandler) {
            this.#onRemoveOverrideHandler();
          }
          this.#overrideHandler = null;
          this.#onRemoveOverrideHandler = null;
        }
        reportUnhandledRejections() {
          for (const { reason } of this.#pendingUnhandledRejections.values()) {
            this.#dispatchError(reason);
          }
          this.#pendingUnhandledRejections.clear();
        }
        #onUncaughtException(error) {
          this.#dispatchError(error);
        }
        // promise may be undefined
        #onUnhandledRejection(reason, promise) {
          if (this.#detectLateRejectionHandling() && promise) {
            this.#pendingUnhandledRejections.set(promise, { reason });
          } else {
            this.#dispatchError(reason);
          }
        }
        #detectLateRejectionHandling() {
          return this.#getConfig().detectLateRejectionHandling;
        }
        #onRejectionHandled(promise) {
          this.#pendingUnhandledRejections.delete(promise);
        }
        #dispatchError(error) {
          if (this.#overrideHandler) {
            this.#overrideHandler(error);
            return;
          }
          const handler = this.#handlers[this.#handlers.length - 1];
          if (handler) {
            handler(error);
          } else {
            throw error;
          }
        }
      }
      class BrowserAdapter {
        #global;
        #dispatch;
        #onError;
        #onUnhandledRejection;
        #onRejectionHandled;
        constructor(global, dispatch) {
          this.#global = global;
          this.#dispatch = dispatch;
          this.#onError = this.#errorHandler.bind(this);
          this.#onUnhandledRejection = this.#unhandledRejectionHandler.bind(this);
          this.#onRejectionHandled = this.#rejectionHandledHandler.bind(this);
        }
        install() {
          this.#global.addEventListener("error", this.#onError);
          this.#global.addEventListener(
            "unhandledrejection",
            this.#onUnhandledRejection
          );
          this.#global.addEventListener(
            "rejectionhandled",
            this.#onRejectionHandled
          );
        }
        uninstall() {
          this.#global.removeEventListener("error", this.#onError);
          this.#global.removeEventListener(
            "unhandledrejection",
            this.#onUnhandledRejection
          );
          this.#global.removeEventListener(
            "rejectionhandled",
            this.#onRejectionHandled
          );
        }
        #errorHandler(event) {
          let error = event.error;
          if (!error) {
            error = {
              message: event.message,
              stack: `@${event.filename}:${event.lineno}`
            };
          }
          if (event.filename) {
            error.filename = event.filename;
            error.lineno = event.lineno;
          }
          this.#dispatch.onUncaughtException(error);
        }
        #unhandledRejectionHandler(event) {
          const jasmineMessage = "Unhandled promise rejection: " + event.reason;
          let reason;
          if (j$.private.isError(event.reason)) {
            reason = event.reason;
            reason.jasmineMessage = jasmineMessage;
          } else {
            reason = jasmineMessage;
          }
          this.#dispatch.onUnhandledRejection(reason, event.promise);
        }
        #rejectionHandledHandler(event) {
          this.#dispatch.onRejectionHandled(event.promise);
        }
      }
      class NodeAdapter {
        #global;
        #dispatch;
        #originalHandlers;
        #jasmineHandlers;
        constructor(global, dispatch) {
          this.#global = global;
          this.#dispatch = dispatch;
          this.#jasmineHandlers = {};
          this.#originalHandlers = {};
          this.onError = this.onError.bind(this);
          this.onUnhandledRejection = this.onUnhandledRejection.bind(this);
        }
        install() {
          this.#installHandler("uncaughtException", this.onError);
          this.#installHandler("unhandledRejection", this.onUnhandledRejection);
          this.#installHandler(
            "rejectionHandled",
            this.#dispatch.onRejectionHandled
          );
        }
        uninstall() {
          const errorTypes = Object.keys(this.#originalHandlers);
          for (const errorType of errorTypes) {
            this.#global.process.removeListener(
              errorType,
              this.#jasmineHandlers[errorType]
            );
            for (let i = 0; i < this.#originalHandlers[errorType].length; i++) {
              this.#global.process.on(
                errorType,
                this.#originalHandlers[errorType][i]
              );
            }
            delete this.#originalHandlers[errorType];
            delete this.#jasmineHandlers[errorType];
          }
        }
        #installHandler(errorType, handler) {
          this.#originalHandlers[errorType] = this.#global.process.listeners(
            errorType
          );
          this.#jasmineHandlers[errorType] = handler;
          this.#global.process.removeAllListeners(errorType);
          this.#global.process.on(errorType, handler);
        }
        #augmentError(error, isUnhandledRejection) {
          let jasmineMessagePrefix;
          if (isUnhandledRejection) {
            jasmineMessagePrefix = "Unhandled promise rejection";
          } else {
            jasmineMessagePrefix = "Uncaught exception";
          }
          if (j$.private.isError(error)) {
            error.jasmineMessage = jasmineMessagePrefix + ": " + error;
            return error;
          } else {
            let substituteMsg;
            if (error) {
              substituteMsg = jasmineMessagePrefix + ": " + error;
            } else {
              substituteMsg = jasmineMessagePrefix + " with no error or message";
            }
            if (isUnhandledRejection) {
              substituteMsg += "\n(Tip: to get a useful stack trace, use Promise.reject(new Error(...)) instead of Promise.reject(" + (error ? "..." : "") + ").)";
            }
            return new Error(substituteMsg);
          }
        }
        onError(error) {
          error = this.#augmentError(error, false);
          this.#dispatch.onUncaughtException(error);
        }
        onUnhandledRejection(reason, promise) {
          reason = this.#augmentError(reason, true);
          this.#dispatch.onUnhandledRejection(reason, promise);
        }
      }
      return GlobalErrors;
    };
    getJasmineRequireObj().toBePending = function(j$) {
      "use strict";
      return function toBePending() {
        return {
          compare: function(actual) {
            if (!j$.private.isPromiseLike(actual)) {
              throw new Error(
                `Expected toBePending to be called on a promise but was on a ${typeof actual}.`
              );
            }
            const want = {};
            return Promise.race([actual, Promise.resolve(want)]).then(
              function(got) {
                return { pass: want === got };
              },
              function() {
                return { pass: false };
              }
            );
          }
        };
      };
    };
    getJasmineRequireObj().toBeRejected = function(j$) {
      "use strict";
      return function toBeRejected() {
        return {
          compare: function(actual) {
            if (!j$.private.isPromiseLike(actual)) {
              throw new Error(
                `Expected toBeRejected to be called on a promise but was on a ${typeof actual}.`
              );
            }
            return actual.then(
              function() {
                return { pass: false };
              },
              function() {
                return { pass: true };
              }
            );
          }
        };
      };
    };
    getJasmineRequireObj().toBeRejectedWith = function(j$) {
      "use strict";
      return function toBeRejectedWith(matchersUtil) {
        return {
          compare: function(actualPromise, expectedValue) {
            if (!j$.private.isPromiseLike(actualPromise)) {
              throw new Error(
                `Expected toBeRejectedWith to be called on a promise but was on a ${typeof actualPromise}.`
              );
            }
            function prefix(passed) {
              return "Expected a promise " + (passed ? "not " : "") + "to be rejected with " + matchersUtil.pp(expectedValue);
            }
            return actualPromise.then(
              function() {
                return {
                  pass: false,
                  message: prefix(false) + " but it was resolved."
                };
              },
              function(actualValue) {
                if (matchersUtil.equals(actualValue, expectedValue)) {
                  return {
                    pass: true,
                    message: prefix(true) + "."
                  };
                } else {
                  return {
                    pass: false,
                    message: prefix(false) + " but it was rejected with " + matchersUtil.pp(actualValue) + "."
                  };
                }
              }
            );
          }
        };
      };
    };
    getJasmineRequireObj().toBeRejectedWithError = function(j$) {
      "use strict";
      return function toBeRejectedWithError(matchersUtil) {
        return {
          compare: function(actualPromise, arg1, arg2) {
            if (!j$.private.isPromiseLike(actualPromise)) {
              throw new Error(
                `Expected toBeRejectedWithError to be called on a promise but was on a ${typeof actualPromise}.`
              );
            }
            const expected = getExpectedFromArgs(arg1, arg2, matchersUtil);
            return actualPromise.then(
              function() {
                return {
                  pass: false,
                  message: "Expected a promise to be rejected but it was resolved."
                };
              },
              function(actualValue) {
                return matchError(actualValue, expected, matchersUtil);
              }
            );
          }
        };
      };
      function matchError(actual, expected, matchersUtil) {
        if (!j$.private.isError(actual)) {
          return fail(expected, "rejected with " + matchersUtil.pp(actual));
        }
        if (!(actual instanceof expected.error)) {
          return fail(
            expected,
            "rejected with type " + j$.private.fnNameFor(actual.constructor)
          );
        }
        const actualMessage = actual.message;
        if (actualMessage === expected.message || typeof expected.message === "undefined") {
          return pass(expected);
        }
        if (expected.message instanceof RegExp && expected.message.test(actualMessage)) {
          return pass(expected);
        }
        return fail(expected, "rejected with " + matchersUtil.pp(actual));
      }
      function pass(expected) {
        return {
          pass: true,
          message: "Expected a promise not to be rejected with " + expected.printValue + ", but it was."
        };
      }
      function fail(expected, message) {
        return {
          pass: false,
          message: "Expected a promise to be rejected with " + expected.printValue + " but it was " + message + "."
        };
      }
      function getExpectedFromArgs(arg1, arg2, matchersUtil) {
        let error, message;
        if (isErrorConstructor(arg1)) {
          error = arg1;
          message = arg2;
        } else {
          error = Error;
          message = arg1;
        }
        return {
          error,
          message,
          printValue: j$.private.fnNameFor(error) + (typeof message === "undefined" ? "" : ": " + matchersUtil.pp(message))
        };
      }
      function isErrorConstructor(value) {
        return typeof value === "function" && (value === Error || j$.private.isError(value.prototype));
      }
    };
    getJasmineRequireObj().toBeRejectedWithMatching = function(j$) {
      "use strict";
      const usageError = j$.private.formatErrorMsg(
        "<toBeRejectedWithMatching>",
        "expect(function() {<expectation>}).toBeRejectedWithMatching(<Predicate>)"
      );
      return function toBeRejectedWithMatching() {
        return {
          compare: function(actualPromise, predicate) {
            if (!j$.private.isPromiseLike(actualPromise)) {
              throw new Error(
                `Expected toBeRejectedWithMatching to be called on a promise but was on a ${typeof actualPromise}.`
              );
            }
            if (typeof predicate !== "function") {
              throw new Error(usageError("Predicate is not a Function"));
            }
            function prefix(passed) {
              return "Expected a promise " + (passed ? "not " : "") + "to be rejected matching a predicate";
            }
            return actualPromise.then(
              function() {
                return {
                  pass: false,
                  message: prefix(false) + ", but it was resolved."
                };
              },
              function(actualValue) {
                const result = predicate(actualValue);
                return {
                  pass: Boolean(result),
                  message: prefix(result) + ', but the predicate returned "' + result + '".'
                };
              }
            );
          }
        };
      };
    };
    getJasmineRequireObj().toBeResolved = function(j$) {
      "use strict";
      return function toBeResolved(matchersUtil) {
        return {
          compare: function(actual) {
            if (!j$.private.isPromiseLike(actual)) {
              throw new Error(
                `Expected toBeResolved to be called on a promise but was on a ${typeof actual}.`
              );
            }
            return actual.then(
              function() {
                return { pass: true };
              },
              function(e) {
                return {
                  pass: false,
                  message: "Expected a promise to be resolved but it was rejected with " + matchersUtil.pp(e) + "."
                };
              }
            );
          }
        };
      };
    };
    getJasmineRequireObj().toBeResolvedTo = function(j$) {
      "use strict";
      return function toBeResolvedTo(matchersUtil) {
        return {
          compare: function(actualPromise, expectedValue) {
            if (!j$.private.isPromiseLike(actualPromise)) {
              throw new Error(
                `Expected toBeResolvedTo to be called on a promise but was on a ${typeof actualPromise}.`
              );
            }
            function prefix(passed) {
              return "Expected a promise " + (passed ? "not " : "") + "to be resolved to " + matchersUtil.pp(expectedValue);
            }
            return actualPromise.then(
              function(actualValue) {
                if (matchersUtil.equals(actualValue, expectedValue)) {
                  return {
                    pass: true,
                    message: prefix(true) + "."
                  };
                } else {
                  return {
                    pass: false,
                    message: prefix(false) + " but it was resolved to " + matchersUtil.pp(actualValue) + "."
                  };
                }
              },
              function(e) {
                return {
                  pass: false,
                  message: prefix(false) + " but it was rejected with " + matchersUtil.pp(e) + "."
                };
              }
            );
          }
        };
      };
    };
    getJasmineRequireObj().DiffBuilder = function(j$) {
      "use strict";
      class DiffBuilder {
        constructor(config) {
          this.prettyPrinter_ = (config || {}).prettyPrinter || j$.private.makePrettyPrinter();
          this.mismatches_ = new j$.private.MismatchTree();
          this.path_ = new j$.private.ObjectPath();
          this.actualRoot_ = void 0;
          this.expectedRoot_ = void 0;
        }
        setRoots(actual, expected) {
          this.actualRoot_ = actual;
          this.expectedRoot_ = expected;
        }
        recordMismatch(formatter) {
          this.mismatches_.add(this.path_, formatter);
        }
        getMessage() {
          const messages = [];
          this.mismatches_.traverse((path, isLeaf, formatter) => {
            const { actual, expected } = this.dereferencePath_(path);
            if (formatter) {
              messages.push(formatter(actual, expected, path, this.prettyPrinter_));
              return true;
            }
            const actualCustom = this.prettyPrinter_.customFormat_(actual);
            const expectedCustom = this.prettyPrinter_.customFormat_(expected);
            const useCustom = actualCustom !== void 0 || expectedCustom !== void 0;
            if (useCustom) {
              const prettyActual = actualCustom || this.prettyPrinter_(actual);
              const prettyExpected = expectedCustom || this.prettyPrinter_(expected);
              messages.push(wrapPrettyPrinted(prettyActual, prettyExpected, path));
              return false;
            }
            if (isLeaf) {
              messages.push(this.defaultFormatter_(actual, expected, path));
            }
            return true;
          });
          return messages.join("\n");
        }
        withPath(pathComponent, block) {
          const oldPath = this.path_;
          this.path_ = this.path_.add(pathComponent);
          block();
          this.path_ = oldPath;
        }
        dereferencePath_(objectPath) {
          let actual = this.actualRoot_;
          let expected = this.expectedRoot_;
          const handleAsymmetricExpected = () => {
            if (j$.private.isAsymmetricEqualityTester(expected) && j$.private.isFunction(expected.valuesForDiff_)) {
              const asymmetricResult = expected.valuesForDiff_(
                actual,
                this.prettyPrinter_
              );
              expected = asymmetricResult.self;
              actual = asymmetricResult.other;
            }
          };
          handleAsymmetricExpected();
          for (const pc of objectPath.components) {
            actual = actual[pc];
            expected = expected[pc];
            handleAsymmetricExpected();
          }
          return { actual, expected };
        }
        defaultFormatter_(actual, expected, path) {
          return wrapPrettyPrinted(
            this.prettyPrinter_(actual),
            this.prettyPrinter_(expected),
            path
          );
        }
      }
      function wrapPrettyPrinted(actual, expected, path) {
        return "Expected " + path + (path.depth() ? " = " : "") + actual + " to equal " + expected + ".";
      }
      return DiffBuilder;
    };
    getJasmineRequireObj().MatchersUtil = function(j$) {
      "use strict";
      function MatchersUtil(options) {
        options = options || {};
        this.customTesters_ = options.customTesters || [];
        this.pp = options.pp || function() {
        };
      }
      MatchersUtil.prototype.contains = function(haystack, needle) {
        if (!haystack) {
          return false;
        }
        if (j$.private.isSet(haystack)) {
          if (haystack.has(needle)) {
            return true;
          }
        }
        if (j$.private.isIterable(haystack) && !j$.private.isString(haystack)) {
          for (const candidate of haystack) {
            if (this.equals(candidate, needle)) {
              return true;
            }
          }
          return false;
        }
        if (haystack.indexOf) {
          return haystack.indexOf(needle) >= 0;
        }
        if (j$.private.isNumber(haystack.length)) {
          for (let i = 0; i < haystack.length; i++) {
            if (this.equals(haystack[i], needle)) {
              return true;
            }
          }
        }
        return false;
      };
      MatchersUtil.prototype.buildFailureMessage = function() {
        const args = Array.prototype.slice.call(arguments, 0);
        const matcherName = args[0];
        const isNot = args[1];
        const actual = args[2];
        const expected = args.slice(3);
        const englishyPredicate = matcherName.replace(/[A-Z]/g, function(s) {
          return " " + s.toLowerCase();
        });
        let message = "Expected " + this.pp(actual) + (isNot ? " not " : " ") + englishyPredicate;
        if (expected.length > 0) {
          for (let i = 0; i < expected.length; i++) {
            if (i > 0) {
              message += ",";
            }
            message += " " + this.pp(expected[i]);
          }
        }
        return message + ".";
      };
      MatchersUtil.prototype.asymmetricDiff_ = function(a, b, aStack, bStack, diffBuilder) {
        if (j$.private.isFunction(b.valuesForDiff_)) {
          const values = b.valuesForDiff_(a, this.pp);
          this.eq_(values.other, values.self, aStack, bStack, diffBuilder);
        } else {
          diffBuilder.recordMismatch();
        }
      };
      MatchersUtil.prototype.asymmetricMatch_ = function(a, b, aStack, bStack, diffBuilder) {
        const asymmetricA = j$.private.isAsymmetricEqualityTester(a);
        const asymmetricB = j$.private.isAsymmetricEqualityTester(b);
        if (asymmetricA === asymmetricB) {
          return void 0;
        }
        let result;
        if (asymmetricA) {
          result = a.asymmetricMatch(b, this);
          if (!result) {
            diffBuilder.recordMismatch();
          }
          return result;
        }
        if (asymmetricB) {
          result = b.asymmetricMatch(a, this);
          if (!result) {
            this.asymmetricDiff_(a, b, aStack, bStack, diffBuilder);
          }
          return result;
        }
      };
      MatchersUtil.prototype.equals = function(a, b, diffBuilder) {
        diffBuilder = diffBuilder || j$.private.NullDiffBuilder();
        diffBuilder.setRoots(a, b);
        return this.eq_(a, b, [], [], diffBuilder);
      };
      MatchersUtil.prototype.eq_ = function(a, b, aStack, bStack, diffBuilder) {
        let result = true;
        const asymmetricResult = this.asymmetricMatch_(
          a,
          b,
          aStack,
          bStack,
          diffBuilder
        );
        if (asymmetricResult !== void 0) {
          return asymmetricResult;
        }
        for (const tester of this.customTesters_) {
          const customTesterResult = tester(a, b);
          if (customTesterResult !== void 0) {
            if (!customTesterResult) {
              diffBuilder.recordMismatch();
            }
            return customTesterResult;
          }
        }
        if (a instanceof Error && b instanceof Error) {
          result = a.message == b.message;
          if (!result) {
            diffBuilder.recordMismatch();
          }
          return result;
        }
        if (a === b) {
          result = a !== 0 || 1 / a == 1 / b;
          if (!result) {
            diffBuilder.recordMismatch();
          }
          return result;
        }
        if (a === null || b === null) {
          result = a === b;
          if (!result) {
            diffBuilder.recordMismatch();
          }
          return result;
        }
        const className = Object.prototype.toString.call(a);
        if (className != Object.prototype.toString.call(b)) {
          diffBuilder.recordMismatch();
          return false;
        }
        switch (className) {
          // Strings, numbers, dates, and booleans are compared by value.
          case "[object String]":
            result = a == String(b);
            if (!result) {
              diffBuilder.recordMismatch();
            }
            return result;
          case "[object Number]":
            result = a != +a ? b != +b : a === 0 && b === 0 ? 1 / a == 1 / b : a == +b;
            if (!result) {
              diffBuilder.recordMismatch();
            }
            return result;
          case "[object Date]":
          case "[object Boolean]":
            result = +a == +b;
            if (!result) {
              diffBuilder.recordMismatch();
            }
            return result;
          case "[object ArrayBuffer]":
            return this.eq_(
              new Uint8Array(a),
              new Uint8Array(b),
              aStack,
              bStack,
              diffBuilder
            );
          // RegExps are compared by their source patterns and flags.
          case "[object RegExp]":
            return a.source == b.source && a.global == b.global && a.multiline == b.multiline && a.ignoreCase == b.ignoreCase;
        }
        if (typeof a != "object" || typeof b != "object") {
          diffBuilder.recordMismatch();
          return false;
        }
        const aIsDomNode = j$.private.isDomNode(a);
        const bIsDomNode = j$.private.isDomNode(b);
        if (aIsDomNode && bIsDomNode) {
          result = a.isEqualNode(b);
          if (!result) {
            diffBuilder.recordMismatch();
          }
          return result;
        }
        if (aIsDomNode || bIsDomNode) {
          diffBuilder.recordMismatch();
          return false;
        }
        const aIsPromise = j$.private.isPromise(a);
        const bIsPromise = j$.private.isPromise(b);
        if (aIsPromise && bIsPromise) {
          return a === b;
        }
        let length = aStack.length;
        while (length--) {
          if (aStack[length] == a) {
            return bStack[length] == b;
          }
        }
        aStack.push(a);
        bStack.push(b);
        let size = 0;
        if (className == "[object Array]") {
          const aLength = a.length;
          const bLength = b.length;
          diffBuilder.withPath("length", function() {
            if (aLength !== bLength) {
              diffBuilder.recordMismatch();
              result = false;
            }
          });
          for (let i = 0; i < aLength || i < bLength; i++) {
            diffBuilder.withPath(i, () => {
              if (i >= bLength) {
                diffBuilder.recordMismatch(
                  actualArrayIsLongerFormatter.bind(null, this.pp)
                );
                result = false;
              } else {
                result = this.eq_(
                  i < aLength ? a[i] : void 0,
                  i < bLength ? b[i] : void 0,
                  aStack,
                  bStack,
                  diffBuilder
                ) && result;
              }
            });
          }
          if (!result) {
            return false;
          }
        } else if (j$.private.isMap(a) && j$.private.isMap(b)) {
          if (a.size != b.size) {
            diffBuilder.recordMismatch();
            return false;
          }
          const keysA = [];
          const keysB = [];
          a.forEach(function(valueA, keyA) {
            keysA.push(keyA);
          });
          b.forEach(function(valueB, keyB) {
            keysB.push(keyB);
          });
          const mapKeys = [keysA, keysB];
          const cmpKeys = [keysB, keysA];
          for (let i = 0; result && i < mapKeys.length; i++) {
            const mapIter = mapKeys[i];
            const cmpIter = cmpKeys[i];
            for (let j = 0; result && j < mapIter.length; j++) {
              const mapKey = mapIter[j];
              const cmpKey = cmpIter[j];
              const mapValueA = a.get(mapKey);
              let mapValueB;
              if (j$.private.isAsymmetricEqualityTester(mapKey) || j$.private.isAsymmetricEqualityTester(cmpKey) && this.eq_(
                mapKey,
                cmpKey,
                aStack,
                bStack,
                j$.private.NullDiffBuilder()
              )) {
                mapValueB = b.get(cmpKey);
              } else {
                mapValueB = b.get(mapKey);
              }
              result = this.eq_(
                mapValueA,
                mapValueB,
                aStack,
                bStack,
                j$.private.NullDiffBuilder()
              );
            }
          }
          if (!result) {
            diffBuilder.recordMismatch();
            return false;
          }
        } else if (j$.private.isSet(a) && j$.private.isSet(b)) {
          if (a.size != b.size) {
            diffBuilder.recordMismatch();
            return false;
          }
          const valuesA = [];
          a.forEach(function(valueA) {
            valuesA.push(valueA);
          });
          const valuesB = [];
          b.forEach(function(valueB) {
            valuesB.push(valueB);
          });
          const setPairs = [[valuesA, valuesB], [valuesB, valuesA]];
          const stackPairs = [[aStack, bStack], [bStack, aStack]];
          for (let i = 0; result && i < setPairs.length; i++) {
            const baseValues = setPairs[i][0];
            const otherValues = setPairs[i][1];
            const baseStack = stackPairs[i][0];
            const otherStack = stackPairs[i][1];
            for (const baseValue of baseValues) {
              let found = false;
              for (let j = 0; !found && j < otherValues.length; j++) {
                const otherValue = otherValues[j];
                const prevStackSize = baseStack.length;
                found = this.eq_(
                  baseValue,
                  otherValue,
                  baseStack,
                  otherStack,
                  j$.private.NullDiffBuilder()
                );
                if (!found && prevStackSize !== baseStack.length) {
                  baseStack.splice(prevStackSize);
                  otherStack.splice(prevStackSize);
                }
              }
              result = result && found;
            }
          }
          if (!result) {
            diffBuilder.recordMismatch();
            return false;
          }
        } else if (j$.private.isURL(a) && j$.private.isURL(b)) {
          return a.toString() === b.toString();
        } else {
          const aCtor = a.constructor;
          const bCtor = b.constructor;
          if (aCtor !== bCtor && isFunction(aCtor) && isFunction(bCtor) && a instanceof aCtor && b instanceof bCtor && !(aCtor instanceof aCtor && bCtor instanceof bCtor)) {
            diffBuilder.recordMismatch(
              constructorsAreDifferentFormatter.bind(null, this.pp)
            );
            return false;
          }
        }
        const aKeys = MatchersUtil.keys(a, className == "[object Array]");
        size = aKeys.length;
        if (MatchersUtil.keys(b, className == "[object Array]").length !== size) {
          diffBuilder.recordMismatch(
            objectKeysAreDifferentFormatter.bind(null, this.pp)
          );
          result = false;
        }
        for (const key of aKeys) {
          if (!j$.private.util.has(b, key)) {
            diffBuilder.recordMismatch(
              objectKeysAreDifferentFormatter.bind(null, this.pp)
            );
            result = false;
            continue;
          }
          diffBuilder.withPath(key, () => {
            if (!this.eq_(a[key], b[key], aStack, bStack, diffBuilder)) {
              result = false;
            }
          });
        }
        if (!result) {
          return false;
        }
        aStack.pop();
        bStack.pop();
        return result;
      };
      MatchersUtil.keys = function(obj, isArray) {
        const allKeys = (function(o) {
          const keys = [];
          for (const key in o) {
            if (j$.private.util.has(o, key)) {
              keys.push(key);
            }
          }
          const symbols = Object.getOwnPropertySymbols(o);
          for (const sym of symbols) {
            if (o.propertyIsEnumerable(sym)) {
              keys.push(sym);
            }
          }
          return keys;
        })(obj);
        if (!isArray) {
          return allKeys;
        }
        if (allKeys.length === 0) {
          return allKeys;
        }
        const extraKeys = [];
        for (const k of allKeys) {
          if (typeof k === "symbol" || !/^[0-9]+$/.test(k)) {
            extraKeys.push(k);
          }
        }
        return extraKeys;
      };
      function isFunction(obj) {
        return typeof obj === "function";
      }
      function extraKeysAndValues(objA, objB) {
        return MatchersUtil.keys(objA).filter((key) => !j$.private.util.has(objB, key)).map((key) => [key, objA[key]]);
      }
      function objectKeysAreDifferentFormatter(pp, actual, expected, path) {
        const missingProperties = extraKeysAndValues(expected, actual);
        const extraProperties = extraKeysAndValues(actual, expected);
        const missingPropertiesMessage = formatKeyValuePairs(pp, missingProperties);
        const extraPropertiesMessage = formatKeyValuePairs(pp, extraProperties);
        const messages = [];
        if (!path.depth()) {
          path = "object";
        }
        if (missingPropertiesMessage.length) {
          messages.push(
            "Expected " + path + " to have properties" + missingPropertiesMessage
          );
        }
        if (extraPropertiesMessage.length) {
          messages.push(
            "Expected " + path + " not to have properties" + extraPropertiesMessage
          );
        }
        return messages.join("\n");
      }
      function constructorsAreDifferentFormatter(pp, actual, expected, path) {
        if (!path.depth()) {
          path = "object";
        }
        return "Expected " + path + " to be a kind of " + j$.private.fnNameFor(expected.constructor) + ", but was " + pp(actual) + ".";
      }
      function actualArrayIsLongerFormatter(pp, actual, expected, path) {
        return "Unexpected " + path + (path.depth() ? " = " : "") + pp(actual) + " in array.";
      }
      function formatKeyValuePairs(pp, keyValuePairs) {
        let formatted = "";
        for (const [key, value] of keyValuePairs) {
          formatted += "\n    " + key.toString() + ": " + pp(value);
        }
        return formatted;
      }
      return MatchersUtil;
    };
    getJasmineRequireObj().MismatchTree = function(j$) {
      "use strict";
      class MismatchTree {
        constructor(path) {
          this.path = path || new j$.private.ObjectPath([]);
          this.formatter = void 0;
          this.children = [];
          this.isMismatch = false;
        }
        add(path, formatter) {
          if (path.depth() === 0) {
            this.formatter = formatter;
            this.isMismatch = true;
          } else {
            const key = path.components[0];
            path = path.shift();
            let child = this.child(key);
            if (!child) {
              child = new MismatchTree(this.path.add(key));
              this.children.push(child);
            }
            child.add(path, formatter);
          }
        }
        traverse(visit) {
          const hasChildren = this.children.length > 0;
          if (this.isMismatch || hasChildren) {
            if (visit(this.path, !hasChildren, this.formatter)) {
              for (const child of this.children) {
                child.traverse(visit);
              }
            }
          }
        }
        child(key) {
          return this.children.find((child) => {
            const pathEls = child.path.components;
            return pathEls[pathEls.length - 1] === key;
          });
        }
      }
      return MismatchTree;
    };
    getJasmineRequireObj().nothing = function() {
      "use strict";
      function nothing() {
        return {
          compare: function() {
            return {
              pass: true
            };
          }
        };
      }
      return nothing;
    };
    getJasmineRequireObj().NullDiffBuilder = function(j$) {
      "use strict";
      return function() {
        return {
          withPath: function(_, block) {
            block();
          },
          setRoots: function() {
          },
          recordMismatch: function() {
          }
        };
      };
    };
    getJasmineRequireObj().ObjectPath = function(j$) {
      "use strict";
      class ObjectPath {
        constructor(components) {
          this.components = components || [];
        }
        toString() {
          if (this.components.length) {
            return "$" + this.components.map(formatPropertyAccess).join("");
          } else {
            return "";
          }
        }
        add(component) {
          return new ObjectPath(this.components.concat([component]));
        }
        shift() {
          return new ObjectPath(this.components.slice(1));
        }
        depth() {
          return this.components.length;
        }
      }
      function formatPropertyAccess(prop) {
        if (typeof prop === "number" || typeof prop === "symbol") {
          return "[" + prop.toString() + "]";
        }
        if (isValidIdentifier(prop)) {
          return "." + prop;
        }
        return `['${prop}']`;
      }
      function isValidIdentifier(string) {
        return /^[A-Za-z\$_][A-Za-z0-9\$_]*$/.test(string);
      }
      return ObjectPath;
    };
    getJasmineRequireObj().requireAsyncMatchers = function(jRequire, j$) {
      "use strict";
      const availableMatchers = [
        "toBePending",
        "toBeResolved",
        "toBeRejected",
        "toBeResolvedTo",
        "toBeRejectedWith",
        "toBeRejectedWithError",
        "toBeRejectedWithMatching"
      ];
      const matchers = {};
      for (const name of availableMatchers) {
        matchers[name] = jRequire[name](j$);
      }
      return matchers;
    };
    getJasmineRequireObj().toBe = function(j$) {
      "use strict";
      function toBe(matchersUtil) {
        const tip = " Tip: To check for deep equality, use .toEqual() instead of .toBe().";
        return {
          compare: function(actual, expected) {
            const result = {
              pass: actual === expected
            };
            if (typeof expected === "object") {
              result.message = matchersUtil.buildFailureMessage(
                "toBe",
                result.pass,
                actual,
                expected
              ) + tip;
            }
            return result;
          }
        };
      }
      return toBe;
    };
    getJasmineRequireObj().toBeCloseTo = function() {
      "use strict";
      function toBeCloseTo() {
        return {
          compare: function(actual, expected, precision) {
            if (precision !== 0) {
              precision = precision || 2;
            }
            if (expected === null || actual === null) {
              throw new Error(
                "Cannot use toBeCloseTo with null. Arguments evaluated to: expect(" + actual + ").toBeCloseTo(" + expected + ")."
              );
            }
            if (expected === Infinity || expected === -Infinity) {
              return {
                pass: actual === expected
              };
            }
            const pow = Math.pow(10, precision + 1);
            const delta = Math.abs(expected - actual);
            const maxDelta = Math.pow(10, -precision) / 2;
            return {
              pass: Math.round(delta * pow) <= maxDelta * pow
            };
          }
        };
      }
      return toBeCloseTo;
    };
    getJasmineRequireObj().toBeDefined = function() {
      "use strict";
      function toBeDefined() {
        return {
          compare: function(actual) {
            return {
              pass: void 0 !== actual
            };
          }
        };
      }
      return toBeDefined;
    };
    getJasmineRequireObj().toBeFalse = function() {
      "use strict";
      function toBeFalse() {
        return {
          compare: function(actual) {
            return {
              pass: actual === false
            };
          }
        };
      }
      return toBeFalse;
    };
    getJasmineRequireObj().toBeFalsy = function() {
      "use strict";
      function toBeFalsy() {
        return {
          compare: function(actual) {
            return {
              pass: !actual
            };
          }
        };
      }
      return toBeFalsy;
    };
    getJasmineRequireObj().toBeGreaterThan = function() {
      "use strict";
      function toBeGreaterThan() {
        return {
          compare: function(actual, expected) {
            return {
              pass: actual > expected
            };
          }
        };
      }
      return toBeGreaterThan;
    };
    getJasmineRequireObj().toBeGreaterThanOrEqual = function() {
      "use strict";
      function toBeGreaterThanOrEqual() {
        return {
          compare: function(actual, expected) {
            return {
              pass: actual >= expected
            };
          }
        };
      }
      return toBeGreaterThanOrEqual;
    };
    getJasmineRequireObj().toBeInstanceOf = function(j$) {
      "use strict";
      const usageError = j$.private.formatErrorMsg(
        "<toBeInstanceOf>",
        "expect(value).toBeInstanceOf(<ConstructorFunction>)"
      );
      function toBeInstanceOf(matchersUtil) {
        return {
          compare: function(actual, expected) {
            const actualType = actual && actual.constructor ? j$.private.fnNameFor(actual.constructor) : matchersUtil.pp(actual);
            const expectedType = expected ? j$.private.fnNameFor(expected) : matchersUtil.pp(expected);
            let expectedMatcher;
            let pass;
            try {
              expectedMatcher = new j$.private.Any(expected);
              pass = expectedMatcher.asymmetricMatch(actual);
            } catch (error) {
              throw new Error(
                usageError("Expected value is not a constructor function")
              );
            }
            if (pass) {
              return {
                pass: true,
                message: "Expected instance of " + actualType + " not to be an instance of " + expectedType
              };
            } else {
              return {
                pass: false,
                message: "Expected instance of " + actualType + " to be an instance of " + expectedType
              };
            }
          }
        };
      }
      return toBeInstanceOf;
    };
    getJasmineRequireObj().toBeLessThan = function() {
      "use strict";
      function toBeLessThan() {
        return {
          compare: function(actual, expected) {
            return {
              pass: actual < expected
            };
          }
        };
      }
      return toBeLessThan;
    };
    getJasmineRequireObj().toBeLessThanOrEqual = function() {
      "use strict";
      function toBeLessThanOrEqual() {
        return {
          compare: function(actual, expected) {
            return {
              pass: actual <= expected
            };
          }
        };
      }
      return toBeLessThanOrEqual;
    };
    getJasmineRequireObj().toBeNaN = function(j$) {
      "use strict";
      function toBeNaN(matchersUtil) {
        return {
          compare: function(actual) {
            const result = {
              pass: actual !== actual
            };
            if (result.pass) {
              result.message = "Expected actual not to be NaN.";
            } else {
              result.message = function() {
                return "Expected " + matchersUtil.pp(actual) + " to be NaN.";
              };
            }
            return result;
          }
        };
      }
      return toBeNaN;
    };
    getJasmineRequireObj().toBeNegativeInfinity = function(j$) {
      "use strict";
      function toBeNegativeInfinity(matchersUtil) {
        return {
          compare: function(actual) {
            const result = {
              pass: actual === Number.NEGATIVE_INFINITY
            };
            if (result.pass) {
              result.message = "Expected actual not to be -Infinity.";
            } else {
              result.message = function() {
                return "Expected " + matchersUtil.pp(actual) + " to be -Infinity.";
              };
            }
            return result;
          }
        };
      }
      return toBeNegativeInfinity;
    };
    getJasmineRequireObj().toBeNull = function() {
      "use strict";
      function toBeNull() {
        return {
          compare: function(actual) {
            return {
              pass: actual === null
            };
          }
        };
      }
      return toBeNull;
    };
    getJasmineRequireObj().toBeNullish = function() {
      "use strict";
      function toBeNullish() {
        return {
          compare: function(actual) {
            return {
              pass: null === actual || void 0 === actual
            };
          }
        };
      }
      return toBeNullish;
    };
    getJasmineRequireObj().toBePositiveInfinity = function(j$) {
      "use strict";
      function toBePositiveInfinity(matchersUtil) {
        return {
          compare: function(actual) {
            const result = {
              pass: actual === Number.POSITIVE_INFINITY
            };
            if (result.pass) {
              result.message = "Expected actual not to be Infinity.";
            } else {
              result.message = function() {
                return "Expected " + matchersUtil.pp(actual) + " to be Infinity.";
              };
            }
            return result;
          }
        };
      }
      return toBePositiveInfinity;
    };
    getJasmineRequireObj().toBeTrue = function() {
      "use strict";
      function toBeTrue() {
        return {
          compare: function(actual) {
            return {
              pass: actual === true
            };
          }
        };
      }
      return toBeTrue;
    };
    getJasmineRequireObj().toBeTruthy = function() {
      "use strict";
      function toBeTruthy() {
        return {
          compare: function(actual) {
            return {
              pass: !!actual
            };
          }
        };
      }
      return toBeTruthy;
    };
    getJasmineRequireObj().toBeUndefined = function() {
      "use strict";
      function toBeUndefined() {
        return {
          compare: function(actual) {
            return {
              pass: void 0 === actual
            };
          }
        };
      }
      return toBeUndefined;
    };
    getJasmineRequireObj().toContain = function() {
      "use strict";
      function toContain(matchersUtil) {
        return {
          compare: function(actual, expected) {
            return {
              pass: matchersUtil.contains(actual, expected)
            };
          }
        };
      }
      return toContain;
    };
    getJasmineRequireObj().toEqual = function(j$) {
      "use strict";
      function toEqual(matchersUtil) {
        return {
          compare: function(actual, expected) {
            const result = {
              pass: false
            };
            const diffBuilder = new j$.private.DiffBuilder({
              prettyPrinter: matchersUtil.pp
            });
            result.pass = matchersUtil.equals(actual, expected, diffBuilder);
            result.message = diffBuilder.getMessage();
            return result;
          }
        };
      }
      return toEqual;
    };
    getJasmineRequireObj().toHaveBeenCalled = function(j$) {
      "use strict";
      const getErrorMsg = j$.private.formatErrorMsg(
        "<toHaveBeenCalled>",
        "expect(<spyObj>).toHaveBeenCalled()"
      );
      function toHaveBeenCalled(matchersUtil) {
        return {
          compare: function(actual) {
            const result = {};
            if (!j$.isSpy(actual)) {
              throw new Error(
                getErrorMsg(
                  "Expected a spy, but got " + matchersUtil.pp(actual) + "."
                )
              );
            }
            if (arguments.length > 1) {
              throw new Error(
                getErrorMsg("Does not take arguments, use toHaveBeenCalledWith")
              );
            }
            result.pass = actual.calls.any();
            actual.calls.all().forEach((call) => call.verified = true);
            result.message = result.pass ? "Expected spy " + actual.and.identity + " not to have been called." : "Expected spy " + actual.and.identity + " to have been called.";
            return result;
          }
        };
      }
      return toHaveBeenCalled;
    };
    getJasmineRequireObj().toHaveBeenCalledBefore = function(j$) {
      "use strict";
      const getErrorMsg = j$.private.formatErrorMsg(
        "<toHaveBeenCalledBefore>",
        "expect(<spyObj>).toHaveBeenCalledBefore(<spyObj>)"
      );
      function toHaveBeenCalledBefore(matchersUtil) {
        return {
          compare: function(firstSpy, latterSpy) {
            if (!j$.isSpy(firstSpy)) {
              throw new Error(
                getErrorMsg(
                  "Expected a spy, but got " + matchersUtil.pp(firstSpy) + "."
                )
              );
            }
            if (!j$.isSpy(latterSpy)) {
              throw new Error(
                getErrorMsg(
                  "Expected a spy, but got " + matchersUtil.pp(latterSpy) + "."
                )
              );
            }
            const result = { pass: false };
            if (!firstSpy.calls.count()) {
              result.message = "Expected spy " + firstSpy.and.identity + " to have been called.";
              return result;
            }
            if (!latterSpy.calls.count()) {
              result.message = "Expected spy " + latterSpy.and.identity + " to have been called.";
              return result;
            }
            const latest1stSpyCall = firstSpy.calls.mostRecent().invocationOrder;
            const first2ndSpyCall = latterSpy.calls.first().invocationOrder;
            result.pass = latest1stSpyCall < first2ndSpyCall;
            if (result.pass) {
              firstSpy.calls.mostRecent().verified = true;
              latterSpy.calls.first().verified = true;
              result.message = "Expected spy " + firstSpy.and.identity + " to not have been called before spy " + latterSpy.and.identity + ", but it was";
            } else {
              const first1stSpyCall = firstSpy.calls.first().invocationOrder;
              const latest2ndSpyCall = latterSpy.calls.mostRecent().invocationOrder;
              if (first1stSpyCall < first2ndSpyCall) {
                result.message = "Expected latest call to spy " + firstSpy.and.identity + " to have been called before first call to spy " + latterSpy.and.identity + " (no interleaved calls)";
              } else if (latest2ndSpyCall > latest1stSpyCall) {
                result.message = "Expected first call to spy " + latterSpy.and.identity + " to have been called after latest call to spy " + firstSpy.and.identity + " (no interleaved calls)";
              } else {
                result.message = "Expected spy " + firstSpy.and.identity + " to have been called before spy " + latterSpy.and.identity;
              }
            }
            return result;
          }
        };
      }
      return toHaveBeenCalledBefore;
    };
    getJasmineRequireObj().toHaveBeenCalledOnceWith = function(j$) {
      "use strict";
      const getErrorMsg = j$.private.formatErrorMsg(
        "<toHaveBeenCalledOnceWith>",
        "expect(<spyObj>).toHaveBeenCalledOnceWith(...arguments)"
      );
      function toHaveBeenCalledOnceWith(matchersUtil) {
        return {
          compare: function() {
            const args = Array.prototype.slice.call(arguments, 0);
            const actual = args[0];
            const expectedArgs = args.slice(1);
            if (!j$.isSpy(actual)) {
              throw new Error(
                getErrorMsg(
                  "Expected a spy, but got " + matchersUtil.pp(actual) + "."
                )
              );
            }
            const prettyPrintedCalls = actual.calls.allArgs().map(function(argsForCall) {
              return "  " + matchersUtil.pp(argsForCall);
            });
            if (actual.calls.count() === 1 && matchersUtil.contains(actual.calls.allArgs(), expectedArgs)) {
              const firstIndex = actual.calls.all().findIndex((call) => matchersUtil.equals(call.args, expectedArgs));
              if (firstIndex > -1) {
                actual.calls.all()[firstIndex].verified = true;
              }
              return {
                pass: true,
                message: "Expected spy " + actual.and.identity + " to have been called 0 times, multiple times, or once, but with arguments different from:\n  " + matchersUtil.pp(expectedArgs) + "\nBut the actual call was:\n" + prettyPrintedCalls.join(",\n") + ".\n\n"
              };
            }
            function getDiffs() {
              return actual.calls.allArgs().map(function(argsForCall, callIx) {
                const diffBuilder = new j$.private.DiffBuilder();
                matchersUtil.equals(argsForCall, expectedArgs, diffBuilder);
                return diffBuilder.getMessage();
              });
            }
            function butString() {
              switch (actual.calls.count()) {
                case 0:
                  return "But it was never called.\n\n";
                case 1:
                  return "But the actual call was:\n" + prettyPrintedCalls.join(",\n") + ".\n" + getDiffs().join("\n") + "\n\n";
                default:
                  return "But the actual calls were:\n" + prettyPrintedCalls.join(",\n") + ".\n\n";
              }
            }
            return {
              pass: false,
              message: "Expected spy " + actual.and.identity + " to have been called only once, and with given args:\n  " + matchersUtil.pp(expectedArgs) + "\n" + butString()
            };
          }
        };
      }
      return toHaveBeenCalledOnceWith;
    };
    getJasmineRequireObj().toHaveBeenCalledTimes = function(j$) {
      "use strict";
      const getErrorMsg = j$.private.formatErrorMsg(
        "<toHaveBeenCalledTimes>",
        "expect(<spyObj>).toHaveBeenCalledTimes(<Number>)"
      );
      function toHaveBeenCalledTimes(matchersUtil) {
        return {
          compare: function(actual, expected) {
            if (!j$.isSpy(actual)) {
              throw new Error(
                getErrorMsg(
                  "Expected a spy, but got " + matchersUtil.pp(actual) + "."
                )
              );
            }
            const args = Array.prototype.slice.call(arguments, 0);
            const result = { pass: false };
            if (!j$.private.isNumber(expected)) {
              throw new Error(
                getErrorMsg(
                  "The expected times failed is a required argument and must be a number."
                )
              );
            }
            actual = args[0];
            const callsCount = actual.calls.count();
            const timesMessage = expected === 1 ? "once" : expected + " times";
            result.pass = callsCount === expected;
            if (result.pass) {
              const allCalls = actual.calls.all();
              const max = Math.min(expected, callsCount);
              for (let i = 0; i < max; i++) {
                allCalls[i].verified = true;
              }
            }
            result.message = result.pass ? "Expected spy " + actual.and.identity + " not to have been called " + timesMessage + ". It was called " + callsCount + " times." : "Expected spy " + actual.and.identity + " to have been called " + timesMessage + ". It was called " + callsCount + " times.";
            return result;
          }
        };
      }
      return toHaveBeenCalledTimes;
    };
    getJasmineRequireObj().toHaveBeenCalledWith = function(j$) {
      "use strict";
      const getErrorMsg = j$.private.formatErrorMsg(
        "<toHaveBeenCalledWith>",
        "expect(<spyObj>).toHaveBeenCalledWith(...arguments)"
      );
      function toHaveBeenCalledWith(matchersUtil) {
        return {
          compare: function() {
            const args = Array.prototype.slice.call(arguments, 0);
            const actual = args[0];
            const expectedArgs = args.slice(1);
            const result = { pass: false };
            if (!j$.isSpy(actual)) {
              throw new Error(
                getErrorMsg(
                  "Expected a spy, but got " + matchersUtil.pp(actual) + "."
                )
              );
            }
            if (!actual.calls.any()) {
              result.message = function() {
                return "Expected spy " + actual.and.identity + " to have been called with:\n  " + matchersUtil.pp(expectedArgs) + "\nbut it was never called.";
              };
              return result;
            }
            if (matchersUtil.contains(actual.calls.allArgs(), expectedArgs)) {
              actual.calls.all().filter((call) => matchersUtil.equals(call.args, expectedArgs)).forEach((call) => call.verified = true);
              result.pass = true;
              result.message = function() {
                return "Expected spy " + actual.and.identity + " not to have been called with:\n  " + matchersUtil.pp(expectedArgs) + "\nbut it was.";
              };
            } else {
              result.message = function() {
                const prettyPrintedCalls = actual.calls.allArgs().map(function(argsForCall) {
                  return "  " + matchersUtil.pp(argsForCall);
                });
                const diffs = actual.calls.allArgs().map(function(argsForCall, callIx) {
                  const diffBuilder = new j$.private.DiffBuilder();
                  matchersUtil.equals(argsForCall, expectedArgs, diffBuilder);
                  return "Call " + callIx + ":\n" + diffBuilder.getMessage().replace(/^/gm, "  ");
                });
                return "Expected spy " + actual.and.identity + " to have been called with:\n  " + matchersUtil.pp(expectedArgs) + "\nbut actual calls were:\n" + prettyPrintedCalls.join(",\n") + ".\n\n" + diffs.join("\n");
              };
            }
            return result;
          }
        };
      }
      return toHaveBeenCalledWith;
    };
    getJasmineRequireObj().toHaveClass = function(j$) {
      "use strict";
      function toHaveClass(matchersUtil) {
        return {
          compare: function(actual, expected) {
            if (!isElement(actual)) {
              throw new Error(matchersUtil.pp(actual) + " is not a DOM element");
            }
            return {
              pass: actual.classList.contains(expected)
            };
          }
        };
      }
      function isElement(maybeEl) {
        return maybeEl && maybeEl.classList && j$.private.isFunction(maybeEl.classList.contains);
      }
      return toHaveClass;
    };
    getJasmineRequireObj().toHaveClasses = function(j$) {
      "use strict";
      function toHaveClasses(matchersUtil) {
        return {
          compare: function(actual, expected) {
            if (!isElement(actual)) {
              throw new Error(matchersUtil.pp(actual) + " is not a DOM element");
            }
            return {
              pass: expected.every((e) => actual.classList.contains(e))
            };
          }
        };
      }
      function isElement(maybeEl) {
        return maybeEl && maybeEl.classList && j$.private.isFunction(maybeEl.classList.contains);
      }
      return toHaveClasses;
    };
    getJasmineRequireObj().toHaveNoOtherSpyInteractions = function(j$) {
      "use strict";
      const getErrorMsg = j$.private.formatErrorMsg(
        "<toHaveNoOtherSpyInteractions>",
        "expect(<spyObj>).toHaveNoOtherSpyInteractions()"
      );
      function toHaveNoOtherSpyInteractions(matchersUtil) {
        return {
          compare: function(actual) {
            const result = {};
            if (!j$.private.isObject(actual)) {
              throw new Error(
                getErrorMsg("Expected an object, but got " + typeof actual + ".")
              );
            }
            if (arguments.length > 1) {
              throw new Error(getErrorMsg("Does not take arguments"));
            }
            result.pass = true;
            let hasSpy = false;
            const unexpectedCalls = [];
            for (const spy of Object.values(actual)) {
              if (!j$.isSpy(spy)) {
                continue;
              }
              hasSpy = true;
              const unverifiedCalls = spy.calls.all().filter((call) => !call.verified);
              if (unverifiedCalls.length > 0) {
                result.pass = false;
              }
              unverifiedCalls.forEach((unverifiedCall) => {
                unexpectedCalls.push([
                  spy.and.identity,
                  matchersUtil.pp(unverifiedCall.args)
                ]);
              });
            }
            if (!hasSpy) {
              throw new Error(
                getErrorMsg(
                  "Expected an object with spies, but object has no spies."
                )
              );
            }
            if (result.pass) {
              result.message = "Expected a spy object to have other spy interactions but it didn't.";
            } else {
              const ppUnexpectedCalls = unexpectedCalls.map(([spyName, args]) => `  ${spyName} called with ${args}`).join(",\n");
              result.message = "Expected a spy object to have no other spy interactions, but it had the following calls:\n" + ppUnexpectedCalls + ".";
            }
            return result;
          }
        };
      }
      return toHaveNoOtherSpyInteractions;
    };
    getJasmineRequireObj().toHaveSize = function(j$) {
      "use strict";
      function toHaveSize(matchersUtil) {
        return {
          compare: function(actual, expected) {
            const result = {
              pass: false
            };
            if (j$.private.isA("WeakSet", actual) || j$.private.isWeakMap(actual) || j$.private.isDataView(actual)) {
              throw new Error("Cannot get size of " + actual + ".");
            }
            let actualSize;
            if (j$.private.isSet(actual) || j$.private.isMap(actual)) {
              actualSize = actual.size;
            } else if (isLength(actual.length)) {
              actualSize = actual.length;
            } else {
              actualSize = Object.keys(actual).length;
            }
            result.pass = actualSize === expected;
            if (!result.pass) {
              result.message = function() {
                return "Expected " + matchersUtil.pp(actual) + " with size " + actualSize + " to have size " + expected + ".";
              };
            }
            return result;
          }
        };
      }
      const MAX_SAFE_INTEGER = Number.MAX_SAFE_INTEGER || 9007199254740991;
      function isLength(value) {
        return typeof value == "number" && value > -1 && value % 1 === 0 && value <= MAX_SAFE_INTEGER;
      }
      return toHaveSize;
    };
    getJasmineRequireObj().toHaveSpyInteractions = function(j$) {
      "use strict";
      const getErrorMsg = j$.private.formatErrorMsg(
        "<toHaveSpyInteractions>",
        "expect(<spyObj>).toHaveSpyInteractions()"
      );
      function toHaveSpyInteractions(matchersUtil) {
        return {
          compare: function(actual) {
            const result = {};
            if (!j$.private.isObject(actual)) {
              throw new Error(
                getErrorMsg("Expected a spy object, but got " + typeof actual + ".")
              );
            }
            if (arguments.length > 1) {
              throw new Error(getErrorMsg("Does not take arguments"));
            }
            result.pass = false;
            let hasSpy = false;
            const calledSpies = [];
            for (const spy of Object.values(actual)) {
              if (!j$.isSpy(spy)) {
                continue;
              }
              hasSpy = true;
              if (spy.calls.any()) {
                result.pass = true;
                calledSpies.push([spy.and.identity, spy.calls.count()]);
              }
            }
            if (!hasSpy) {
              throw new Error(
                getErrorMsg(
                  "Expected a spy object with spies, but object has no spies."
                )
              );
            }
            let resultMessage;
            if (result.pass) {
              resultMessage = "Expected spy object spies not to have been called, but the following spies were called: ";
              resultMessage += calledSpies.map(([spyName, spyCount]) => {
                return `${spyName} called ${spyCount} time(s)`;
              }).join(", ");
            } else {
              resultMessage = "Expected spy object spies to have been called, but no spies were called.";
            }
            result.message = resultMessage;
            return result;
          }
        };
      }
      return toHaveSpyInteractions;
    };
    getJasmineRequireObj().toMatch = function(j$) {
      "use strict";
      const getErrorMsg = j$.private.formatErrorMsg(
        "<toMatch>",
        "expect(<expectation>).toMatch(<string> || <regexp>)"
      );
      function toMatch() {
        return {
          compare: function(actual, expected) {
            if (!j$.private.isString(expected) && !j$.private.isA("RegExp", expected)) {
              throw new Error(getErrorMsg("Expected is not a String or a RegExp"));
            }
            const regexp = new RegExp(expected);
            return {
              pass: regexp.test(actual)
            };
          }
        };
      }
      return toMatch;
    };
    getJasmineRequireObj().toThrow = function(j$) {
      "use strict";
      const getErrorMsg = j$.private.formatErrorMsg(
        "<toThrow>",
        "expect(function() {<expectation>}).toThrow()"
      );
      function toThrow(matchersUtil) {
        return {
          compare: function(actual, expected) {
            const result = { pass: false };
            let threw = false;
            let thrown;
            if (typeof actual != "function") {
              throw new Error(getErrorMsg("Actual is not a Function"));
            }
            try {
              actual();
            } catch (e) {
              threw = true;
              thrown = e;
            }
            if (!threw) {
              result.message = "Expected function to throw an exception.";
              return result;
            }
            if (arguments.length == 1) {
              result.pass = true;
              result.message = function() {
                return "Expected function not to throw, but it threw " + matchersUtil.pp(thrown) + ".";
              };
              return result;
            }
            if (matchersUtil.equals(thrown, expected)) {
              result.pass = true;
              result.message = function() {
                return "Expected function not to throw " + matchersUtil.pp(expected) + ".";
              };
            } else {
              result.message = function() {
                return "Expected function to throw " + matchersUtil.pp(expected) + ", but it threw " + matchersUtil.pp(thrown) + ".";
              };
            }
            return result;
          }
        };
      }
      return toThrow;
    };
    getJasmineRequireObj().toThrowError = function(j$) {
      "use strict";
      const getErrorMsg = j$.private.formatErrorMsg(
        "<toThrowError>",
        "expect(function() {<expectation>}).toThrowError(<ErrorConstructor>, <message>)"
      );
      function toThrowError(matchersUtil) {
        return {
          compare: function(actual) {
            const errorMatcher = getMatcher.apply(null, arguments);
            if (typeof actual != "function") {
              throw new Error(getErrorMsg("Actual is not a Function"));
            }
            let thrown;
            try {
              actual();
              return fail("Expected function to throw an Error.");
            } catch (e) {
              thrown = e;
            }
            if (!j$.private.isError(thrown)) {
              return fail(function() {
                return "Expected function to throw an Error, but it threw " + matchersUtil.pp(thrown) + ".";
              });
            }
            return errorMatcher.match(thrown);
          }
        };
        function getMatcher() {
          let expected, errorType;
          if (arguments[2]) {
            errorType = arguments[1];
            expected = arguments[2];
            if (!isAnErrorType(errorType)) {
              throw new Error(getErrorMsg("Expected error type is not an Error."));
            }
            return exactMatcher(expected, errorType);
          } else if (arguments[1]) {
            expected = arguments[1];
            if (isAnErrorType(arguments[1])) {
              return exactMatcher(null, arguments[1]);
            } else {
              return exactMatcher(arguments[1], null);
            }
          } else {
            return anyMatcher();
          }
        }
        function anyMatcher() {
          return {
            match: function(error) {
              return pass(
                "Expected function not to throw an Error, but it threw " + j$.private.fnNameFor(error) + "."
              );
            }
          };
        }
        function exactMatcher(expected, errorType) {
          if (expected && !isStringOrRegExp(expected)) {
            if (errorType) {
              throw new Error(
                getErrorMsg("Expected error message is not a string or RegExp.")
              );
            } else {
              throw new Error(
                getErrorMsg("Expected is not an Error, string, or RegExp.")
              );
            }
          }
          function messageMatch(message) {
            if (typeof expected == "string") {
              return expected == message;
            } else {
              return expected.test(message);
            }
          }
          const errorTypeDescription = errorType ? j$.private.fnNameFor(errorType) : "an exception";
          function thrownDescription(thrown) {
            const thrownName = errorType ? j$.private.fnNameFor(thrown.constructor) : "an exception";
            let thrownMessage = "";
            if (expected) {
              thrownMessage = " with message " + matchersUtil.pp(thrown.message);
            }
            return thrownName + thrownMessage;
          }
          function messageDescription() {
            if (expected === null) {
              return "";
            } else if (expected instanceof RegExp) {
              return " with a message matching " + matchersUtil.pp(expected);
            } else {
              return " with message " + matchersUtil.pp(expected);
            }
          }
          function matches(error) {
            return (errorType === null || error instanceof errorType) && (expected === null || messageMatch(error.message));
          }
          return {
            match: function(thrown) {
              if (matches(thrown)) {
                return pass(function() {
                  return "Expected function not to throw " + errorTypeDescription + messageDescription() + ".";
                });
              } else {
                return fail(function() {
                  return "Expected function to throw " + errorTypeDescription + messageDescription() + ", but it threw " + thrownDescription(thrown) + ".";
                });
              }
            }
          };
        }
        function isStringOrRegExp(potential) {
          return potential instanceof RegExp || typeof potential == "string";
        }
        function isAnErrorType(type) {
          if (typeof type !== "function") {
            return false;
          }
          const Surrogate = function() {
          };
          Surrogate.prototype = type.prototype;
          return j$.private.isError(new Surrogate());
        }
      }
      function pass(message) {
        return {
          pass: true,
          message
        };
      }
      function fail(message) {
        return {
          pass: false,
          message
        };
      }
      return toThrowError;
    };
    getJasmineRequireObj().toThrowMatching = function(j$) {
      "use strict";
      const usageError = j$.private.formatErrorMsg(
        "<toThrowMatching>",
        "expect(function() {<expectation>}).toThrowMatching(<Predicate>)"
      );
      function toThrowMatching(matchersUtil) {
        return {
          compare: function(actual, predicate) {
            if (typeof actual !== "function") {
              throw new Error(usageError("Actual is not a Function"));
            }
            if (typeof predicate !== "function") {
              throw new Error(usageError("Predicate is not a Function"));
            }
            let thrown;
            try {
              actual();
              return fail("Expected function to throw an exception.");
            } catch (e) {
              thrown = e;
            }
            if (predicate(thrown)) {
              return pass(
                "Expected function not to throw an exception matching a predicate."
              );
            } else {
              return fail(function() {
                return "Expected function to throw an exception matching a predicate, but it threw " + thrownDescription(thrown) + ".";
              });
            }
          }
        };
        function thrownDescription(thrown) {
          if (thrown && thrown.constructor) {
            return j$.private.fnNameFor(thrown.constructor) + " with message " + matchersUtil.pp(thrown.message);
          } else {
            return matchersUtil.pp(thrown);
          }
        }
      }
      function pass(message) {
        return {
          pass: true,
          message
        };
      }
      function fail(message) {
        return {
          pass: false,
          message
        };
      }
      return toThrowMatching;
    };
    getJasmineRequireObj().MockDate = function(j$) {
      "use strict";
      function MockDate(global) {
        let currentTime = 0;
        if (!global || !global.Date) {
          this.install = function() {
          };
          this.tick = function() {
          };
          this.uninstall = function() {
          };
          return this;
        }
        const GlobalDate = global.Date;
        this.install = function(mockDate) {
          if (mockDate instanceof GlobalDate) {
            currentTime = mockDate.getTime();
          } else {
            if (mockDate !== void 0) {
              throw new Error(
                "The argument to jasmine.clock().mockDate(), if specified, should be a Date instance."
              );
            }
            currentTime = new GlobalDate().getTime();
          }
          global.Date = FakeDate;
        };
        this.tick = function(millis) {
          millis = millis || 0;
          currentTime = currentTime + millis;
        };
        this.uninstall = function() {
          currentTime = 0;
          global.Date = GlobalDate;
        };
        createDateProperties();
        return this;
        function FakeDate() {
          switch (arguments.length) {
            case 0:
              return new GlobalDate(currentTime);
            case 1:
              return new GlobalDate(arguments[0]);
            case 2:
              return new GlobalDate(arguments[0], arguments[1]);
            case 3:
              return new GlobalDate(arguments[0], arguments[1], arguments[2]);
            case 4:
              return new GlobalDate(
                arguments[0],
                arguments[1],
                arguments[2],
                arguments[3]
              );
            case 5:
              return new GlobalDate(
                arguments[0],
                arguments[1],
                arguments[2],
                arguments[3],
                arguments[4]
              );
            case 6:
              return new GlobalDate(
                arguments[0],
                arguments[1],
                arguments[2],
                arguments[3],
                arguments[4],
                arguments[5]
              );
            default:
              return new GlobalDate(
                arguments[0],
                arguments[1],
                arguments[2],
                arguments[3],
                arguments[4],
                arguments[5],
                arguments[6]
              );
          }
        }
        function createDateProperties() {
          FakeDate.prototype = GlobalDate.prototype;
          FakeDate.now = function() {
            return currentTime;
          };
          FakeDate.toSource = GlobalDate.toSource;
          FakeDate.toString = GlobalDate.toString;
          FakeDate.parse = GlobalDate.parse;
          FakeDate.UTC = GlobalDate.UTC;
        }
      }
      return MockDate;
    };
    getJasmineRequireObj().NeverSkipPolicy = function(j$) {
      "use strict";
      function NeverSkipPolicy(queueableFns) {
      }
      NeverSkipPolicy.prototype.skipTo = function(lastRanFnIx) {
        return lastRanFnIx + 1;
      };
      NeverSkipPolicy.prototype.fnErrored = function(fnIx) {
      };
      return NeverSkipPolicy;
    };
    getJasmineRequireObj().ParallelReportDispatcher = function(j$) {
      "use strict";
      function ParallelReportDispatcher(onError, deps = {}) {
        const ReportDispatcher = deps.ReportDispatcher || j$.private.ReportDispatcher;
        const QueueRunner = deps.QueueRunner || j$.private.QueueRunner;
        const globalErrors = deps.globalErrors || new j$.private.GlobalErrors();
        const dispatcher = new ReportDispatcher(
          j$.private.reporterEvents,
          function(queueRunnerOptions) {
            queueRunnerOptions = {
              ...queueRunnerOptions,
              globalErrors,
              timeout: { setTimeout, clearTimeout },
              fail: function(error) {
                if (!error) {
                  error = new Error("A reporter called done.fail()");
                }
                onError(error);
              },
              onException: function(error) {
                onError(error);
              }
            };
            new QueueRunner(queueRunnerOptions).execute();
          },
          function(error) {
            onError(error);
          }
        );
        const self = {
          /**
           * Adds a reporter to the list of reporters that events will be dispatched to.
           * @function
           * @name ParallelReportDispatcher#addReporter
           * @param {Reporter} reporterToAdd The reporter to be added.
           * @see custom_reporter
           */
          addReporter: dispatcher.addReporter.bind(dispatcher),
          /**
           * Clears all registered reporters.
           * @function
           * @name ParallelReportDispatcher#clearReporters
           */
          clearReporters: dispatcher.clearReporters.bind(dispatcher),
          /**
           * Installs a global error handler. After this method is called, any
           * unhandled exceptions or unhandled promise rejections will be passed to
           * the onError callback that was passed to the constructor.
           * @function
           * @name ParallelReportDispatcher#installGlobalErrors
           */
          installGlobalErrors: globalErrors.install.bind(globalErrors),
          /**
           * Uninstalls the global error handler.
           * @function
           * @name ParallelReportDispatcher#uninstallGlobalErrors
           */
          uninstallGlobalErrors: function() {
            globalErrors.uninstall(globalErrors);
          }
        };
        for (const eventName of j$.private.reporterEvents) {
          self[eventName] = dispatcher[eventName].bind(dispatcher);
        }
        return self;
      }
      return ParallelReportDispatcher;
    };
    getJasmineRequireObj().makePrettyPrinter = function(j$) {
      "use strict";
      class SinglePrettyPrintRun {
        constructor(customObjectFormatters, pp) {
          this.customObjectFormatters_ = customObjectFormatters;
          this.ppNestLevel_ = 0;
          this.seen = [];
          this.length = 0;
          this.stringParts = [];
          this.pp_ = pp;
        }
        format(value) {
          this.ppNestLevel_++;
          try {
            const customFormatResult = this.applyCustomFormatters_(value);
            if (customFormatResult) {
              this.emitScalar(customFormatResult);
            } else if (value === void 0) {
              this.emitScalar("undefined");
            } else if (value === null) {
              this.emitScalar("null");
            } else if (value === 0 && 1 / value === -Infinity) {
              this.emitScalar("-0");
            } else if (value === j$.getGlobal()) {
              this.emitScalar("<global>");
            } else if (value.jasmineToString) {
              this.emitScalar(value.jasmineToString(this.pp_));
            } else if (j$.private.isString(value)) {
              this.emitString(value);
            } else if (j$.isSpy(value)) {
              this.emitScalar("spy on " + value.and.identity);
            } else if (j$.isSpy(value.toString)) {
              this.emitScalar("spy on " + value.toString.and.identity);
            } else if (value instanceof RegExp) {
              this.emitScalar(value.toString());
            } else if (typeof value === "function") {
              if (value.name) {
                this.emitScalar(`Function '${value.name}'`);
              } else {
                this.emitScalar("Function");
              }
            } else if (j$.private.isDomNode(value)) {
              if (value.tagName) {
                this.emitDomElement(value);
              } else {
                this.emitScalar("HTMLNode");
              }
            } else if (value instanceof Date) {
              this.emitScalar("Date(" + value + ")");
            } else if (j$.private.isSet(value)) {
              this.emitSet(value);
            } else if (j$.private.isMap(value)) {
              this.emitMap(value);
            } else if (j$.private.isTypedArray(value)) {
              this.emitTypedArray(value);
            } else if (value.toString && typeof value === "object" && !Array.isArray(value) && hasCustomToString(value)) {
              try {
                this.emitScalar(value.toString());
              } catch (e) {
                this.emitScalar("has-invalid-toString-method");
              }
            } else if (this.seen.includes(value)) {
              this.emitScalar(
                "<circular reference: " + (Array.isArray(value) ? "Array" : "Object") + ">"
              );
            } else if (Array.isArray(value) || j$.private.isA("Object", value)) {
              this.seen.push(value);
              if (Array.isArray(value)) {
                this.emitArray(value);
              } else {
                this.emitObject(value);
              }
              this.seen.pop();
            } else {
              this.emitScalar(value.toString());
            }
          } catch (e) {
            if (this.ppNestLevel_ > 1 || !(e instanceof MaxCharsReachedError)) {
              throw e;
            }
          } finally {
            this.ppNestLevel_--;
          }
        }
        applyCustomFormatters_(value) {
          return customFormat(value, this.customObjectFormatters_);
        }
        iterateObject(obj, fn) {
          const objKeys = j$.private.MatchersUtil.keys(obj, Array.isArray(obj));
          const length = Math.min(objKeys.length, j$.MAX_PRETTY_PRINT_ARRAY_LENGTH);
          for (let i = 0; i < length; i++) {
            fn(objKeys[i]);
          }
          return objKeys.length > length;
        }
        emitScalar(value) {
          this.append(value);
        }
        emitString(value) {
          this.append("'" + value + "'");
        }
        emitArray(array) {
          if (this.ppNestLevel_ > j$.MAX_PRETTY_PRINT_DEPTH) {
            this.append("Array");
            return;
          }
          const length = Math.min(array.length, j$.MAX_PRETTY_PRINT_ARRAY_LENGTH);
          this.append("[ ");
          for (let i = 0; i < length; i++) {
            if (i > 0) {
              this.append(", ");
            }
            this.format(array[i]);
          }
          if (array.length > length) {
            this.append(", ...");
          }
          let first = array.length === 0;
          const wasTruncated = this.iterateObject(array, (property) => {
            if (first) {
              first = false;
            } else {
              this.append(", ");
            }
            this.formatProperty(array, property);
          });
          if (wasTruncated) {
            this.append(", ...");
          }
          this.append(" ]");
        }
        emitSet(set) {
          if (this.ppNestLevel_ > j$.MAX_PRETTY_PRINT_DEPTH) {
            this.append("Set");
            return;
          }
          this.append("Set( ");
          const size = Math.min(set.size, j$.MAX_PRETTY_PRINT_ARRAY_LENGTH);
          let i = 0;
          set.forEach(function(value, key) {
            if (i >= size) {
              return;
            }
            if (i > 0) {
              this.append(", ");
            }
            this.format(value);
            i++;
          }, this);
          if (set.size > size) {
            this.append(", ...");
          }
          this.append(" )");
        }
        emitMap(map) {
          if (this.ppNestLevel_ > j$.MAX_PRETTY_PRINT_DEPTH) {
            this.append("Map");
            return;
          }
          this.append("Map( ");
          const size = Math.min(map.size, j$.MAX_PRETTY_PRINT_ARRAY_LENGTH);
          let i = 0;
          map.forEach(function(value, key) {
            if (i >= size) {
              return;
            }
            if (i > 0) {
              this.append(", ");
            }
            this.format([key, value]);
            i++;
          }, this);
          if (map.size > size) {
            this.append(", ...");
          }
          this.append(" )");
        }
        emitObject(obj) {
          const ctor = obj.constructor;
          const constructorName = typeof ctor === "function" && obj instanceof ctor ? j$.private.fnNameFor(obj.constructor) : "null";
          this.append(constructorName);
          if (this.ppNestLevel_ > j$.MAX_PRETTY_PRINT_DEPTH) {
            return;
          }
          this.append("({ ");
          let first = true;
          const wasTruncated = this.iterateObject(obj, (property) => {
            if (first) {
              first = false;
            } else {
              this.append(", ");
            }
            this.formatProperty(obj, property);
          });
          if (wasTruncated) {
            this.append(", ...");
          }
          this.append(" })");
        }
        emitTypedArray(arr) {
          const constructorName = j$.private.fnNameFor(arr.constructor);
          const limitedArray = Array.prototype.slice.call(
            arr,
            0,
            j$.MAX_PRETTY_PRINT_ARRAY_LENGTH
          );
          let itemsString = Array.prototype.join.call(limitedArray, ", ");
          if (limitedArray.length !== arr.length) {
            itemsString += ", ...";
          }
          this.append(constructorName + " [ " + itemsString + " ]");
        }
        emitDomElement(el) {
          const tagName = el.tagName.toLowerCase();
          let out = "<" + tagName;
          for (const attr of el.attributes) {
            out += " " + attr.name;
            if (attr.value !== "") {
              out += '="' + attr.value + '"';
            }
          }
          out += ">";
          if (el.childElementCount !== 0 || el.textContent !== "") {
            out += "...</" + tagName + ">";
          }
          this.append(out);
        }
        formatProperty(obj, property) {
          if (typeof property === "symbol") {
            this.append(property.toString());
          } else {
            this.append(property);
          }
          this.append(": ");
          this.format(obj[property]);
        }
        append(value) {
          if (typeof value !== "string") {
            value = Object.prototype.toString.call(value);
          }
          const result = truncate(value, j$.MAX_PRETTY_PRINT_CHARS - this.length);
          this.length += result.value.length;
          this.stringParts.push(result.value);
          if (result.truncated) {
            throw new MaxCharsReachedError();
          }
        }
      }
      function hasCustomToString(value) {
        try {
          return j$.private.isFunction(value.toString) && value.toString !== Object.prototype.toString && value.toString() !== Object.prototype.toString.call(value);
        } catch (e) {
          return true;
        }
      }
      function truncate(s, maxlen) {
        if (s.length <= maxlen) {
          return { value: s, truncated: false };
        }
        s = s.substring(0, maxlen - 4) + " ...";
        return { value: s, truncated: true };
      }
      function MaxCharsReachedError() {
        this.message = "Exceeded " + j$.MAX_PRETTY_PRINT_CHARS + " characters while pretty-printing a value";
      }
      MaxCharsReachedError.prototype = new Error();
      function customFormat(value, customObjectFormatters) {
        for (const formatter of customObjectFormatters) {
          const result = formatter(value);
          if (result !== void 0) {
            return result;
          }
        }
      }
      return function(customObjectFormatters) {
        customObjectFormatters = customObjectFormatters || [];
        const pp = function(value) {
          const prettyPrinter = new SinglePrettyPrintRun(
            customObjectFormatters,
            pp
          );
          prettyPrinter.format(value);
          return prettyPrinter.stringParts.join("");
        };
        pp.customFormat_ = function(value) {
          return customFormat(value, customObjectFormatters);
        };
        return pp;
      };
    };
    getJasmineRequireObj().QueueRunner = function(j$) {
      "use strict";
      let nextid = 1;
      function StopExecutionError() {
      }
      StopExecutionError.prototype = new Error();
      j$.private.StopExecutionError = StopExecutionError;
      function once(fn, onTwice) {
        let called = false;
        return function(arg) {
          if (called) {
            if (onTwice) {
              onTwice();
            }
          } else {
            called = true;
            fn(arg);
          }
          return null;
        };
      }
      function fallbackOnMultipleDone() {
        console.error(
          new Error(
            "An asynchronous function called its 'done' callback more than once, in a QueueRunner without a onMultipleDone handler."
          )
        );
      }
      function emptyFn() {
      }
      function QueueRunner(attrs) {
        this.id_ = nextid++;
        this.queueableFns = attrs.queueableFns || [];
        for (const f of this.queueableFns) {
          if (!f) {
            throw new Error("Received a falsy queueableFn");
          }
          if (!f.fn) {
            throw new Error("Received a queueableFn with no fn");
          }
        }
        this.onComplete = attrs.onComplete || emptyFn;
        this.clearStack = attrs.clearStack || {
          clearStack(fn) {
            fn();
          }
        };
        this.onException = attrs.onException || emptyFn;
        this.onMultipleDone = attrs.onMultipleDone || fallbackOnMultipleDone;
        this.userContext = attrs.userContext || new j$.private.UserContext();
        this.timeout = attrs.timeout || {
          setTimeout,
          clearTimeout
        };
        this.fail = attrs.fail || emptyFn;
        this.globalErrors = attrs.globalErrors || {
          pushListener: emptyFn,
          popListener: emptyFn
        };
        const SkipPolicy = attrs.SkipPolicy || j$.private.NeverSkipPolicy;
        this.skipPolicy_ = new SkipPolicy(this.queueableFns);
        this.errored_ = false;
        if (typeof this.onComplete !== "function") {
          throw new Error("invalid onComplete " + JSON.stringify(this.onComplete));
        }
      }
      QueueRunner.prototype.execute = function() {
        this.handleFinalError = (error) => {
          this.onException(error);
        };
        this.globalErrors.pushListener(this.handleFinalError);
        this.run(0);
      };
      QueueRunner.prototype.clearTimeout = function(timeoutId) {
        Function.prototype.apply.apply(this.timeout.clearTimeout, [
          j$.getGlobal(),
          [timeoutId]
        ]);
      };
      QueueRunner.prototype.setTimeout = function(fn, timeout) {
        return Function.prototype.apply.apply(this.timeout.setTimeout, [
          j$.getGlobal(),
          [fn, timeout]
        ]);
      };
      QueueRunner.prototype.attempt = function attempt(iterativeIndex) {
        let timeoutId;
        let timedOut;
        let completedSynchronously = true;
        const onException = (e) => {
          this.onException(e);
          this.recordError_(iterativeIndex);
        };
        function handleError(error) {
          onException(error);
        }
        const cleanup = once(() => {
          if (timeoutId !== void 0) {
            this.clearTimeout(timeoutId);
          }
          this.globalErrors.popListener(handleError);
        });
        const next = once(
          (err) => {
            cleanup();
            if (typeof err !== "undefined") {
              if (!(err instanceof StopExecutionError) && !err.jasmineMessage) {
                this.fail(err);
              }
              this.recordError_(iterativeIndex);
            }
            const runNext = () => {
              this.run(this.nextFnIx_(iterativeIndex));
            };
            if (completedSynchronously) {
              this.setTimeout(runNext);
            } else {
              runNext();
            }
          },
          () => {
            try {
              if (!timedOut) {
                this.onMultipleDone();
              }
            } catch (error) {
              console.error(error);
            }
          }
        );
        timedOut = false;
        const queueableFn = this.queueableFns[iterativeIndex];
        next.fail = function nextFail() {
          this.fail.apply(null, arguments);
          this.recordError_(iterativeIndex);
          next();
        }.bind(this);
        this.globalErrors.pushListener(handleError);
        if (queueableFn.timeout !== void 0) {
          const timeoutInterval = queueableFn.timeout || j$.DEFAULT_TIMEOUT_INTERVAL;
          timeoutId = this.setTimeout(function() {
            timedOut = true;
            const error = new Error(
              "Timeout - Async function did not complete within " + timeoutInterval + "ms " + (queueableFn.timeout ? "(custom timeout)" : "(set by jasmine.DEFAULT_TIMEOUT_INTERVAL)")
            );
            onException(error);
            next();
          }, timeoutInterval);
        }
        try {
          let maybeThenable;
          if (queueableFn.fn.length === 0) {
            maybeThenable = queueableFn.fn.call(this.userContext);
            if (maybeThenable && j$.private.isFunction(maybeThenable.then)) {
              maybeThenable.then(
                wrapInPromiseResolutionHandler(next),
                onPromiseRejection
              );
              completedSynchronously = false;
              return { completedSynchronously: false };
            }
          } else {
            maybeThenable = queueableFn.fn.call(this.userContext, next);
            this.diagnoseConflictingAsync_(queueableFn.fn, maybeThenable);
            completedSynchronously = false;
            return { completedSynchronously: false };
          }
        } catch (e) {
          onException(e);
          this.recordError_(iterativeIndex);
        }
        cleanup();
        return { completedSynchronously: true };
        function onPromiseRejection(e) {
          onException(e);
          next();
        }
      };
      QueueRunner.prototype.run = function(recursiveIndex) {
        const length = this.queueableFns.length;
        for (let iterativeIndex = recursiveIndex; iterativeIndex < length; iterativeIndex = this.nextFnIx_(iterativeIndex)) {
          const result = this.attempt(iterativeIndex);
          if (!result.completedSynchronously) {
            return;
          }
        }
        this.clearStack.clearStack(() => {
          this.globalErrors.popListener(this.handleFinalError);
          if (this.errored_) {
            this.onComplete(new StopExecutionError());
          } else {
            this.onComplete();
          }
        });
      };
      QueueRunner.prototype.nextFnIx_ = function(currentFnIx) {
        const result = this.skipPolicy_.skipTo(currentFnIx);
        if (result === currentFnIx) {
          throw new Error("Can't skip to the same queueable fn that just finished");
        }
        return result;
      };
      QueueRunner.prototype.recordError_ = function(currentFnIx) {
        this.errored_ = true;
        this.skipPolicy_.fnErrored(currentFnIx);
      };
      QueueRunner.prototype.diagnoseConflictingAsync_ = function(fn, retval) {
        if (retval && j$.private.isFunction(retval.then)) {
          if (j$.private.isAsyncFunction(fn)) {
            this.onException(
              new Error(
                "An asynchronous before/it/after function was defined with the async keyword but also took a done callback. Either remove the done callback (recommended) or remove the async keyword."
              )
            );
          } else {
            this.onException(
              new Error(
                "An asynchronous before/it/after function took a done callback but also returned a promise. Either remove the done callback (recommended) or change the function to not return a promise."
              )
            );
          }
        }
      };
      function wrapInPromiseResolutionHandler(fn) {
        return function(maybeArg) {
          if (j$.private.isError(maybeArg)) {
            fn(maybeArg);
          } else {
            fn();
          }
        };
      }
      return QueueRunner;
    };
    getJasmineRequireObj().ReportDispatcher = function(j$) {
      "use strict";
      function ReportDispatcher(methods, runQueue, onLateError) {
        const dispatchedMethods = methods || [];
        for (const method of dispatchedMethods) {
          this[method] = /* @__PURE__ */ (function(m) {
            return function(event) {
              return dispatch(m, event);
            };
          })(method);
        }
        let reporters = [];
        let fallbackReporter = null;
        this.addReporter = function(reporter) {
          reporters.push(reporter);
        };
        this.provideFallbackReporter = function(reporter) {
          fallbackReporter = reporter;
        };
        this.clearReporters = function() {
          reporters = [];
        };
        return this;
        function dispatch(method, event) {
          if (reporters.length === 0 && fallbackReporter !== null) {
            reporters.push(fallbackReporter);
          }
          const fns = [];
          for (const reporter of reporters) {
            addFn(fns, reporter, method, event);
          }
          return new Promise(function(resolve) {
            runQueue({
              queueableFns: fns,
              onComplete: resolve,
              isReporter: true,
              onMultipleDone: function() {
                onLateError(
                  new Error(
                    "An asynchronous reporter callback called its 'done' callback more than once."
                  )
                );
              }
            });
          });
        }
        function addFn(fns, reporter, method, event) {
          const fn = reporter[method];
          if (!fn) {
            return;
          }
          const thisEvent = structuredClone(event);
          if (fn.length <= 1) {
            fns.push({
              fn: function() {
                return fn.call(reporter, thisEvent);
              }
            });
          } else {
            fns.push({
              fn: function(done) {
                return fn.call(reporter, thisEvent, done);
              }
            });
          }
        }
      }
      return ReportDispatcher;
    };
    getJasmineRequireObj().reporterEvents = function(j$) {
      "use strict";
      const events = [
        /**
         * `jasmineStarted` is called after all of the specs have been loaded, but just before execution starts.
         * @function
         * @name Reporter#jasmineStarted
         * @param {JasmineStartedInfo} suiteInfo Information about the full Jasmine suite that is being run
         * @param {Function} [done] Used to specify to Jasmine that this callback is asynchronous and Jasmine should wait until it has been called before moving on.
         * @returns {} Optionally return a Promise instead of using `done` to cause Jasmine to wait for completion.
         * @see async
         */
        "jasmineStarted",
        /**
         * When the entire suite has finished execution `jasmineDone` is called
         * @function
         * @name Reporter#jasmineDone
         * @param {JasmineDoneInfo} suiteInfo Information about the full Jasmine suite that just finished running.
         * @param {Function} [done] Used to specify to Jasmine that this callback is asynchronous and Jasmine should wait until it has been called before moving on.
         * @returns {} Optionally return a Promise instead of using `done` to cause Jasmine to wait for completion.
         * @see async
         */
        "jasmineDone",
        /**
         * `suiteStarted` is invoked when a `describe` starts to run
         * @function
         * @name Reporter#suiteStarted
         * @param {SuiteStartedEvent} result Information about the individual {@link describe} being run
         * @param {Function} [done] Used to specify to Jasmine that this callback is asynchronous and Jasmine should wait until it has been called before moving on.
         * @returns {} Optionally return a Promise instead of using `done` to cause Jasmine to wait for completion.
         * @see async
         */
        "suiteStarted",
        /**
         * `suiteDone` is invoked when all of the child specs and suites for a given suite have been run
         *
         * While jasmine doesn't require any specific functions, not defining a `suiteDone` will make it impossible for a reporter to know when a suite has failures in an `afterAll`.
         * @function
         * @name Reporter#suiteDone
         * @param {SuiteDoneEvent} result
         * @param {Function} [done] Used to specify to Jasmine that this callback is asynchronous and Jasmine should wait until it has been called before moving on.
         * @returns {} Optionally return a Promise instead of using `done` to cause Jasmine to wait for completion.
         * @see async
         */
        "suiteDone",
        /**
         * `specStarted` is invoked when an `it` starts to run (including associated `beforeEach` functions)
         * @function
         * @name Reporter#specStarted
         * @param {SpecStartedEvent} result Information about the individual {@link it} being run
         * @param {Function} [done] Used to specify to Jasmine that this callback is asynchronous and Jasmine should wait until it has been called before moving on.
         * @returns {} Optionally return a Promise instead of using `done` to cause Jasmine to wait for completion.
         * @see async
         */
        "specStarted",
        /**
         * `specDone` is invoked when an `it` and its associated `beforeEach` and `afterEach` functions have been run.
         *
         * While jasmine doesn't require any specific functions, not defining a `specDone` will make it impossible for a reporter to know when a spec has failed.
         * @function
         * @name Reporter#specDone
         * @param {SpecDoneEvent} result
         * @param {Function} [done] Used to specify to Jasmine that this callback is asynchronous and Jasmine should wait until it has been called before moving on.
         * @returns {} Optionally return a Promise instead of using `done` to cause Jasmine to wait for completion.
         * @see async
         */
        "specDone"
      ];
      Object.freeze(events);
      return events;
    };
    getJasmineRequireObj().interface = function(jasmine3, env2) {
      "use strict";
      const jasmineInterface = {
        /**
         * Callback passed to parts of the Jasmine base interface.
         *
         * By default Jasmine assumes this function completes synchronously.
         * If you have code that you need to test asynchronously, you can declare that you receive a `done` callback, return a Promise, or use the `async` keyword if it is supported in your environment.
         * @callback implementationCallback
         * @param {Function} [done] Used to specify to Jasmine that this callback is asynchronous and Jasmine should wait until it has been called before moving on.
         * @returns {} Optionally return a Promise instead of using `done` to cause Jasmine to wait for completion.
         */
        /**
         * Create a group of specs (often called a suite).
         *
         * Calls to `describe` can be nested within other calls to compose your suite as a tree.
         * @name describe
         * @since 1.3.0
         * @function
         * @global
         * @overwritable
         * @param {String} description Textual description of the group
         * @param {Function} specDefinitions Function for Jasmine to invoke that will define inner suites and specs
         */
        describe: function(description, specDefinitions) {
          return env2.describe(description, specDefinitions);
        },
        /**
         * A temporarily disabled [`describe`]{@link describe}
         *
         * Specs within an `xdescribe` will be marked pending and not executed
         * @name xdescribe
         * @since 1.3.0
         * @function
         * @global
         * @overwritable
         * @param {String} description Textual description of the group
         * @param {Function} specDefinitions Function for Jasmine to invoke that will define inner suites and specs
         */
        xdescribe: function(description, specDefinitions) {
          return env2.xdescribe(description, specDefinitions);
        },
        /**
         * A focused [`describe`]{@link describe}
         *
         * If suites or specs are focused, only those that are focused will be executed
         * @see fit
         * @name fdescribe
         * @since 2.1.0
         * @function
         * @global
         * @overwritable
         * @param {String} description Textual description of the group
         * @param {Function} specDefinitions Function for Jasmine to invoke that will define inner suites and specs
         */
        fdescribe: function(description, specDefinitions) {
          return env2.fdescribe(description, specDefinitions);
        },
        /**
         * Define a single spec. A spec should contain one or more {@link expect|expectations} that test the state of the code.
         *
         * A spec whose expectations all succeed will be passing and a spec with any failures will fail.
         * The name `it` is a pronoun for the test target, not an abbreviation of anything. It makes the
         * spec more readable by connecting the function name `it` and the argument `description` as a
         * complete sentence.
         * @name it
         * @since 1.3.0
         * @function
         * @global
         * @overwritable
         * @param {String} description Textual description of what this spec is checking
         * @param {implementationCallback} [testFunction] Function that contains the code of your test. If not provided the test will be `pending`.
         * @param {Int} [timeout={@link jasmine.DEFAULT_TIMEOUT_INTERVAL}] Custom timeout for an async spec.
         * @see async
         */
        it: function() {
          return env2.it.apply(env2, arguments);
        },
        /**
         * A temporarily disabled [`it`]{@link it}
         *
         * The spec will report as `pending` and will not be executed.
         * @name xit
         * @since 1.3.0
         * @function
         * @global
         * @overwritable
         * @param {String} description Textual description of what this spec is checking.
         * @param {implementationCallback} [testFunction] Function that contains the code of your test. Will not be executed.
         */
        xit: function() {
          return env2.xit.apply(env2, arguments);
        },
        /**
         * A focused [`it`]{@link it}
         *
         * If suites or specs are focused, only those that are focused will be executed.
         * @name fit
         * @since 2.1.0
         * @function
         * @global
         * @overwritable
         * @param {String} description Textual description of what this spec is checking.
         * @param {implementationCallback} testFunction Function that contains the code of your test.
         * @param {Int} [timeout={@link jasmine.DEFAULT_TIMEOUT_INTERVAL}] Custom timeout for an async spec.
         * @see async
         */
        fit: function() {
          return env2.fit.apply(env2, arguments);
        },
        /**
         * Run some shared setup before each of the specs in the {@link describe} in which it is called.
         * @name beforeEach
         * @since 1.3.0
         * @function
         * @global
         * @overwritable
         * @param {implementationCallback} [function] Function that contains the code to setup your specs.
         * @param {Int} [timeout={@link jasmine.DEFAULT_TIMEOUT_INTERVAL}] Custom timeout for an async beforeEach.
         * @see async
         */
        beforeEach: function() {
          return env2.beforeEach.apply(env2, arguments);
        },
        /**
         * Run some shared teardown after each of the specs in the {@link describe} in which it is called.
         * @name afterEach
         * @since 1.3.0
         * @function
         * @global
         * @overwritable
         * @param {implementationCallback} [function] Function that contains the code to teardown your specs.
         * @param {Int} [timeout={@link jasmine.DEFAULT_TIMEOUT_INTERVAL}] Custom timeout for an async afterEach.
         * @see async
         */
        afterEach: function() {
          return env2.afterEach.apply(env2, arguments);
        },
        /**
         * Run some shared setup once before all of the specs in the {@link describe} are run.
         *
         * _Note:_ Be careful, sharing the setup from a beforeAll makes it easy to accidentally leak state between your specs so that they erroneously pass or fail.
         * @name beforeAll
         * @since 2.1.0
         * @function
         * @global
         * @overwritable
         * @param {implementationCallback} [function] Function that contains the code to setup your specs.
         * @param {Int} [timeout={@link jasmine.DEFAULT_TIMEOUT_INTERVAL}] Custom timeout for an async beforeAll.
         * @see async
         */
        beforeAll: function() {
          return env2.beforeAll.apply(env2, arguments);
        },
        /**
         * Run some shared teardown once after all of the specs in the {@link describe} are run.
         *
         * _Note:_ Be careful, sharing the teardown from a afterAll makes it easy to accidentally leak state between your specs so that they erroneously pass or fail.
         * @name afterAll
         * @since 2.1.0
         * @function
         * @global
         * @overwritable
         * @param {implementationCallback} [function] Function that contains the code to teardown your specs.
         * @param {Int} [timeout={@link jasmine.DEFAULT_TIMEOUT_INTERVAL}] Custom timeout for an async afterAll.
         * @see async
         */
        afterAll: function() {
          return env2.afterAll.apply(env2, arguments);
        },
        /**
         * Get a user-defined property as part of the properties field of {@link SpecResult}
         * @name getSpecProperty
         * @since 5.10.0
         * @function
         * @global
         * @overwritable
         * @param {String} key The name of the property
         * @returns {*} The value of the property
         */
        getSpecProperty: function(key) {
          return env2.getSpecProperty(key);
        },
        /**
         * Sets a user-defined property that will be provided to reporters as part of the properties field of {@link SpecResult}
         * @name setSpecProperty
         * @since 3.6.0
         * @function
         * @global
         * @overwritable
         * @param {String} key The name of the property
         * @param {*} value The value of the property
         */
        setSpecProperty: function(key, value) {
          return env2.setSpecProperty(key, value);
        },
        /**
         * Sets a user-defined property that will be provided to reporters as part of the properties field of {@link SuiteResult}
         * @name setSuiteProperty
         * @since 3.6.0
         * @function
         * @global
         * @overwritable
         * @param {String} key The name of the property
         * @param {*} value The value of the property
         */
        setSuiteProperty: function(key, value) {
          return env2.setSuiteProperty(key, value);
        },
        /**
         * Create an expectation for a spec.
         * @name expect
         * @since 1.3.0
         * @function
         * @global
         * @overwritable
         * @param {Object} actual - Actual computed value to test expectations against.
         * @return {matchers}
         */
        expect: function(actual) {
          return env2.expect(actual);
        },
        /**
         * Create an asynchronous expectation for a spec. Note that the matchers
         * that are provided by an asynchronous expectation all return promises
         * which must be either returned from the spec or waited for using `await`
         * in order for Jasmine to associate them with the correct spec.
         * @name expectAsync
         * @since 3.3.0
         * @function
         * @global
         * @overwritable
         * @param {Object} actual - Actual computed value to test expectations against.
         * @return {async-matchers}
         * @example
         * await expectAsync(somePromise).toBeResolved();
         * @example
         * return expectAsync(somePromise).toBeResolved();
         */
        expectAsync: function(actual) {
          return env2.expectAsync(actual);
        },
        /**
         * Create an asynchronous expectation for a spec and throw an error if it fails.
         *
         * This is intended to allow Jasmine matchers to be used with tools like
         * testing-library's `waitFor`, which expect matcher failures to throw
         * exceptions and not trigger a spec failure if the exception is caught.
         * It can also be used to integration-test custom matchers.
         *
         * If the resulting expectation fails, a {@link ThrowUnlessFailure} will be
         * thrown. A failed expectation will not result in a spec failure unless the
         * exception propagates back to Jasmine, either via the call stack or via
         * the global unhandled exception/unhandled promise rejection events.
         * @name throwUnlessAsync
         * @since 5.1.0
         * @function
         * @global
         * @overwritable
         * @param {Object} actual - Actual computed value to test expectations against.
         * @return {matchers}
         */
        throwUnlessAsync: function(actual) {
          return env2.throwUnlessAsync(actual);
        },
        /**
         * Create an expectation for a spec and throw an error if it fails.
         *
         * This is intended to allow Jasmine matchers to be used with tools like
         * testing-library's `waitFor`, which expect matcher failures to throw
         * exceptions and not trigger a spec failure if the exception is caught.
         * It can also be used to integration-test custom matchers.
         *
         * If the resulting expectation fails, a {@link ThrowUnlessFailure} will be
         * thrown. A failed expectation will not result in a spec failure unless the
         * exception propagates back to Jasmine, either via the call stack or via
         * the global unhandled exception/unhandled promise rejection events.
         * @name throwUnless
         * @since 5.1.0
         * @function
         * @global
         * @overwritable
         * @param {Object} actual - Actual computed value to test expectations against.
         * @return {matchers}
         */
        throwUnless: function(actual) {
          return env2.throwUnless(actual);
        },
        /**
         * Mark a spec as pending, expectation results will be ignored.
         * @name pending
         * @since 2.0.0
         * @function
         * @global
         * @overwritable
         * @param {String} [message] - Reason the spec is pending.
         */
        pending: function() {
          return env2.pending.apply(env2, arguments);
        },
        /**
         * Explicitly mark a spec as failed.
         * @name fail
         * @since 2.1.0
         * @function
         * @global
         * @overwritable
         * @param {String|Error} [error] - Reason for the failure.
         */
        fail: function() {
          return env2.fail.apply(env2, arguments);
        },
        /**
         * Install a spy onto an existing object.
         * @name spyOn
         * @since 1.3.0
         * @function
         * @global
         * @overwritable
         * @param {Object} obj - The object upon which to install the {@link Spy}.
         * @param {String} methodName - The name of the method to replace with a {@link Spy}.
         * @returns {Spy}
         */
        spyOn: function(obj, methodName) {
          return env2.spyOn(obj, methodName);
        },
        /**
         * Install a spy on a property installed with `Object.defineProperty` onto an existing object.
         * @name spyOnProperty
         * @since 2.6.0
         * @function
         * @global
         * @overwritable
         * @param {Object} obj - The object upon which to install the {@link Spy}
         * @param {String} propertyName - The name of the property to replace with a {@link Spy}.
         * @param {String} [accessType=get] - The access type (get|set) of the property to {@link Spy} on.
         * @returns {Spy}
         */
        spyOnProperty: function(obj, methodName, accessType) {
          return env2.spyOnProperty(obj, methodName, accessType);
        },
        /**
         * Installs spies on all writable and configurable properties of an object.
         * @name spyOnAllFunctions
         * @since 3.2.1
         * @function
         * @global
         * @overwritable
         * @param {Object} obj - The object upon which to install the {@link Spy}s
         * @param {boolean} includeNonEnumerable - Whether or not to add spies to non-enumerable properties
         * @returns {Object} the spied object
         */
        spyOnAllFunctions: function(obj, includeNonEnumerable) {
          return env2.spyOnAllFunctions(obj, includeNonEnumerable);
        },
        jsApiReporter: new jasmine3.private.JsApiReporter({
          timer: new jasmine3.Timer()
        }),
        /**
         * <p>Members of the jasmine global.</p>
         * <p>Note: The members of the
         * {@link asymmetricEqualityTesters|asymmetricEqualityTesters namespace}
         * are also accessed via the jasmine global, but due to jsdoc limitations
         * they are not listed here.</p>
         *
         * @namespace jasmine
         */
        jasmine: jasmine3
      };
      const existingKeys = Object.keys(jasmine3);
      jasmine3.addCustomEqualityTester = function(tester) {
        env2.addCustomEqualityTester(tester);
      };
      jasmine3.addMatchers = function(matchers) {
        return env2.addMatchers(matchers);
      };
      jasmine3.addAsyncMatchers = function(matchers) {
        return env2.addAsyncMatchers(matchers);
      };
      jasmine3.addCustomObjectFormatter = function(formatter) {
        return env2.addCustomObjectFormatter(formatter);
      };
      jasmine3.clock = function() {
        return env2.clock;
      };
      jasmine3.createSpy = function(name, originalFn) {
        return env2.createSpy(name, originalFn);
      };
      jasmine3.createSpyObj = function(baseName, methodNames, propertyNames) {
        return env2.createSpyObj(baseName, methodNames, propertyNames);
      };
      jasmine3.addSpyStrategy = function(name, factory) {
        return env2.addSpyStrategy(name, factory);
      };
      jasmine3.setDefaultSpyStrategy = function(defaultStrategyFn) {
        return env2.setDefaultSpyStrategy(defaultStrategyFn);
      };
      jasmine3.pp = function(value) {
        return env2.pp(value);
      };
      jasmine3.private.deprecateMonkeyPatching(jasmine3, existingKeys);
      return jasmineInterface;
    };
    getJasmineRequireObj().RunableResources = function(j$) {
      "use strict";
      class RunableResources {
        constructor(options) {
          this.byRunableId_ = {};
          this.getCurrentRunableId_ = options.getCurrentRunableId;
          this.globalErrors_ = options.globalErrors;
          this.spyFactory = new j$.private.SpyFactory(
            () => {
              if (this.getCurrentRunableId_()) {
                return this.customSpyStrategies();
              } else {
                return {};
              }
            },
            () => this.defaultSpyStrategy(),
            () => this.makeMatchersUtil()
          );
          this.spyRegistry = new j$.private.SpyRegistry({
            currentSpies: () => this.spies(),
            createSpy: (name, originalFn) => this.spyFactory.createSpy(name, originalFn)
          });
        }
        initForRunable(runableId, parentId) {
          const newRes = this.byRunableId_[runableId] = {
            customEqualityTesters: [],
            customMatchers: {},
            customAsyncMatchers: {},
            customSpyStrategies: {},
            customObjectFormatters: [],
            defaultSpyStrategy: void 0,
            spies: []
          };
          const parentRes = this.byRunableId_[parentId];
          if (parentRes) {
            newRes.defaultSpyStrategy = parentRes.defaultSpyStrategy;
            const toClone = [
              "customEqualityTesters",
              "customMatchers",
              "customAsyncMatchers",
              "customObjectFormatters",
              "customSpyStrategies"
            ];
            for (const k of toClone) {
              newRes[k] = j$.private.util.clone(parentRes[k]);
            }
          }
        }
        clearForRunable(runableId) {
          this.globalErrors_.removeOverrideListener();
          this.spyRegistry.clearSpies();
          delete this.byRunableId_[runableId];
        }
        spies() {
          return this.forCurrentRunable_(
            "Spies must be created in a before function or a spec"
          ).spies;
        }
        defaultSpyStrategy() {
          if (!this.getCurrentRunableId_()) {
            return void 0;
          }
          return this.byRunableId_[this.getCurrentRunableId_()].defaultSpyStrategy;
        }
        setDefaultSpyStrategy(fn) {
          this.forCurrentRunable_(
            "Default spy strategy must be set in a before function or a spec"
          ).defaultSpyStrategy = fn;
        }
        customSpyStrategies() {
          return this.forCurrentRunable_(
            "Custom spy strategies must be added in a before function or a spec"
          ).customSpyStrategies;
        }
        customEqualityTesters() {
          return this.forCurrentRunable_(
            "Custom Equalities must be added in a before function or a spec"
          ).customEqualityTesters;
        }
        customMatchers() {
          return this.forCurrentRunable_(
            "Matchers must be added in a before function or a spec"
          ).customMatchers;
        }
        addCustomMatchers(matchersToAdd) {
          const matchers = this.customMatchers();
          for (const name in matchersToAdd) {
            matchers[name] = matchersToAdd[name];
          }
        }
        customAsyncMatchers() {
          return this.forCurrentRunable_(
            "Async Matchers must be added in a before function or a spec"
          ).customAsyncMatchers;
        }
        addCustomAsyncMatchers(matchersToAdd) {
          const matchers = this.customAsyncMatchers();
          for (const name in matchersToAdd) {
            matchers[name] = matchersToAdd[name];
          }
        }
        customObjectFormatters() {
          return this.forCurrentRunable_(
            "Custom object formatters must be added in a before function or a spec"
          ).customObjectFormatters;
        }
        makePrettyPrinter() {
          return j$.private.makePrettyPrinter(this.customObjectFormatters());
        }
        makeMatchersUtil() {
          if (this.getCurrentRunableId_()) {
            return new j$.private.MatchersUtil({
              customTesters: this.customEqualityTesters(),
              pp: this.makePrettyPrinter()
            });
          } else {
            return new j$.private.MatchersUtil({
              pp: j$.private.basicPrettyPrinter
            });
          }
        }
        forCurrentRunable_(errorMsg) {
          const resources = this.byRunableId_[this.getCurrentRunableId_()];
          if (!resources && errorMsg) {
            throw new Error(errorMsg);
          }
          return resources;
        }
      }
      return RunableResources;
    };
    getJasmineRequireObj().Runner = function(j$) {
      "use strict";
      class Runner {
        #topSuite;
        #getTotalSpecsDefined;
        #getFocusedRunables;
        #runableResources;
        #runQueue;
        #TreeProcessor;
        #executionTree;
        #globalErrors;
        #reportDispatcher;
        #getConfig;
        #executedBefore;
        #currentRunableTracker;
        constructor(options) {
          this.#topSuite = options.topSuite;
          this.#getTotalSpecsDefined = options.totalSpecsDefined;
          this.#getFocusedRunables = options.focusedRunables;
          this.#runableResources = options.runableResources;
          this.#runQueue = options.runQueue;
          this.#TreeProcessor = options.TreeProcessor;
          this.#globalErrors = options.globalErrors;
          this.#reportDispatcher = options.reportDispatcher;
          this.#getConfig = options.getConfig;
          this.#executedBefore = false;
          this.#currentRunableTracker = new j$.private.CurrentRunableTracker();
        }
        currentSpec() {
          return this.#currentRunableTracker.currentSpec();
        }
        setCurrentSpec(spec) {
          this.#currentRunableTracker.setCurrentSpec(spec);
        }
        currentRunable() {
          return this.#currentRunableTracker.currentRunable();
        }
        currentSuite() {
          return this.#currentRunableTracker.currentSuite();
        }
        parallelReset() {
          this.#executedBefore = false;
        }
        async execute(runablesToRun) {
          if (this.#executedBefore) {
            this.#topSuite.reset();
          }
          this.#executedBefore = true;
          const focusedRunables = this.#getFocusedRunables();
          const config = this.#getConfig();
          if (!runablesToRun) {
            if (focusedRunables.length) {
              runablesToRun = focusedRunables;
            } else {
              runablesToRun = [this.#topSuite.id];
            }
          }
          const order = new j$.private.Order({
            random: config.random,
            seed: j$.private.isNumber(config.seed) ? config.seed + "" : config.seed
          });
          const treeProcessor = new this.#TreeProcessor({
            tree: this.#topSuite,
            runnableIds: runablesToRun,
            orderChildren: function(node) {
              return order.sort(node.children);
            },
            excludeNode: function(spec) {
              return !config.specFilter(spec.metadata);
            }
          });
          this.#executionTree = treeProcessor.processTree();
          return this.#execute2(runablesToRun, order);
        }
        async #execute2(runablesToRun, order) {
          const totalSpecsDefined = this.#getTotalSpecsDefined();
          this.#runableResources.initForRunable(this.#topSuite.id);
          const jasmineTimer = new j$.Timer();
          jasmineTimer.start();
          await this.#reportDispatcher.jasmineStarted({
            // In parallel mode, the jasmineStarted event is separately dispatched
            // by jasmine-npm. This event only reaches reporters in non-parallel.
            totalSpecsDefined,
            numExcludedSpecs: this.#executionTree.numExcludedSpecs(),
            order: orderForReporting(order),
            parallel: false
          });
          this.#currentRunableTracker.pushSuite(this.#topSuite);
          const treeRunner = new j$.private.TreeRunner({
            executionTree: this.#executionTree,
            globalErrors: this.#globalErrors,
            runableResources: this.#runableResources,
            reportDispatcher: this.#reportDispatcher,
            runQueue: this.#runQueue,
            getConfig: this.#getConfig,
            currentRunableTracker: this.#currentRunableTracker
          });
          const { hasFailures } = await treeRunner.execute();
          this.#runableResources.clearForRunable(this.#topSuite.id);
          this.#currentRunableTracker.popSuite();
          let overallStatus, incompleteReason, incompleteCode;
          if (hasFailures || this.#topSuite.hasOwnFailedExpectations()) {
            overallStatus = "failed";
          } else if (this.#getFocusedRunables().length > 0) {
            overallStatus = "incomplete";
            incompleteReason = "fit() or fdescribe() was found";
            incompleteCode = "focused";
          } else if (totalSpecsDefined === 0) {
            overallStatus = "incomplete";
            incompleteReason = "No specs found";
            incompleteCode = "noSpecsFound";
          } else {
            overallStatus = "passed";
          }
          const topSuiteResult = this.#topSuite.doneEvent();
          const jasmineDoneInfo = {
            overallStatus,
            totalTime: jasmineTimer.elapsed(),
            incompleteReason,
            incompleteCode,
            order: orderForReporting(order),
            failedExpectations: topSuiteResult.failedExpectations,
            deprecationWarnings: topSuiteResult.deprecationWarnings
          };
          this.#topSuite.reportedDone = true;
          await this.#reportDispatcher.jasmineDone(jasmineDoneInfo);
          return jasmineDoneInfo;
        }
      }
      function orderForReporting(order) {
        if (order.random) {
          return { random: true, seed: order.seed };
        } else {
          return { random: false };
        }
      }
      return Runner;
    };
    getJasmineRequireObj().SkipAfterBeforeAllErrorPolicy = function(j$) {
      "use strict";
      function SkipAfterBeforeAllErrorPolicy(queueableFns) {
        this.queueableFns_ = queueableFns;
        this.skipping_ = false;
      }
      SkipAfterBeforeAllErrorPolicy.prototype.skipTo = function(lastRanFnIx) {
        if (this.skipping_) {
          return this.nextAfterAllAfter_(lastRanFnIx);
        } else {
          return lastRanFnIx + 1;
        }
      };
      SkipAfterBeforeAllErrorPolicy.prototype.nextAfterAllAfter_ = function(i) {
        for (i++; i < this.queueableFns_.length && this.queueableFns_[i].type !== "afterAll"; i++) {
        }
        return i;
      };
      SkipAfterBeforeAllErrorPolicy.prototype.fnErrored = function(fnIx) {
        if (this.queueableFns_[fnIx].type === "beforeAll") {
          this.skipping_ = true;
          this.queueableFns_[fnIx].suite.hadBeforeAllFailure = true;
        }
      };
      return SkipAfterBeforeAllErrorPolicy;
    };
    getJasmineRequireObj().Spy = function(j$) {
      "use strict";
      const nextOrder = /* @__PURE__ */ (function() {
        let order = 0;
        return function() {
          return order++;
        };
      })();
      function Spy(name, matchersUtil, optionals) {
        const spy = function(context, args, invokeNew) {
          const callData = {
            object: context,
            invocationOrder: nextOrder(),
            args: Array.prototype.slice.apply(args),
            verified: false
          };
          callTracker.track(callData);
          const returnValue = strategyDispatcher.exec(context, args, invokeNew);
          callData.returnValue = returnValue;
          return returnValue;
        };
        const { originalFn, customStrategies, defaultStrategyFn } = optionals || {};
        const numArgs = typeof originalFn === "function" ? originalFn.length : 0;
        const wrapper = makeFunc(numArgs, function(context, args, invokeNew) {
          return spy(context, args, invokeNew);
        });
        const strategyDispatcher = new SpyStrategyDispatcher(
          {
            name,
            fn: originalFn,
            getSpy: function() {
              return wrapper;
            },
            customStrategies
          },
          matchersUtil
        );
        const callTracker = new j$.private.CallTracker();
        function makeFunc(length, fn) {
          switch (length) {
            case 1:
              return function wrap1(a) {
                return fn(this, arguments, this instanceof wrap1);
              };
            case 2:
              return function wrap2(a, b) {
                return fn(this, arguments, this instanceof wrap2);
              };
            case 3:
              return function wrap3(a, b, c) {
                return fn(this, arguments, this instanceof wrap3);
              };
            case 4:
              return function wrap4(a, b, c, d) {
                return fn(this, arguments, this instanceof wrap4);
              };
            case 5:
              return function wrap5(a, b, c, d, e) {
                return fn(this, arguments, this instanceof wrap5);
              };
            case 6:
              return function wrap6(a, b, c, d, e, f) {
                return fn(this, arguments, this instanceof wrap6);
              };
            case 7:
              return function wrap7(a, b, c, d, e, f, g) {
                return fn(this, arguments, this instanceof wrap7);
              };
            case 8:
              return function wrap8(a, b, c, d, e, f, g, h) {
                return fn(this, arguments, this instanceof wrap8);
              };
            case 9:
              return function wrap9(a, b, c, d, e, f, g, h, i) {
                return fn(this, arguments, this instanceof wrap9);
              };
            default:
              return function wrap() {
                return fn(this, arguments, this instanceof wrap);
              };
          }
        }
        for (const prop in originalFn) {
          if (prop === "and" || prop === "calls") {
            throw new Error(
              "Jasmine spies would overwrite the 'and' and 'calls' properties on the object being spied upon"
            );
          }
          wrapper[prop] = originalFn[prop];
        }
        wrapper.and = strategyDispatcher.and;
        wrapper.withArgs = function() {
          return strategyDispatcher.withArgs.apply(strategyDispatcher, arguments);
        };
        wrapper.calls = callTracker;
        if (defaultStrategyFn) {
          defaultStrategyFn(wrapper.and);
        }
        return wrapper;
      }
      function SpyStrategyDispatcher(strategyArgs, matchersUtil) {
        const baseStrategy = new j$.private.SpyStrategy(strategyArgs);
        const argsStrategies = new StrategyDict(function() {
          return new j$.private.SpyStrategy(strategyArgs);
        }, matchersUtil);
        this.and = baseStrategy;
        this.exec = function(spy, args, invokeNew) {
          let strategy = argsStrategies.get(args);
          if (!strategy) {
            if (argsStrategies.any() && !baseStrategy.isConfigured()) {
              throw new Error(
                "Spy '" + strategyArgs.name + "' received a call with arguments " + matchersUtil.pp(Array.prototype.slice.call(args)) + " but all configured strategies specify other arguments."
              );
            } else {
              strategy = baseStrategy;
            }
          }
          return strategy.exec(spy, args, invokeNew);
        };
        this.withArgs = function() {
          return { and: argsStrategies.getOrCreate(arguments) };
        };
      }
      function StrategyDict(strategyFactory, matchersUtil) {
        this.strategies = [];
        this.strategyFactory = strategyFactory;
        this.matchersUtil = matchersUtil;
      }
      StrategyDict.prototype.any = function() {
        return this.strategies.length > 0;
      };
      StrategyDict.prototype.getOrCreate = function(args) {
        let strategy = this.get(args);
        if (!strategy) {
          strategy = this.strategyFactory();
          this.strategies.push({
            args,
            strategy
          });
        }
        return strategy;
      };
      StrategyDict.prototype.get = function(args) {
        for (let i = 0; i < this.strategies.length; i++) {
          if (this.matchersUtil.equals(args, this.strategies[i].args)) {
            return this.strategies[i].strategy;
          }
        }
      };
      return Spy;
    };
    getJasmineRequireObj().SpyFactory = function(j$) {
      "use strict";
      function SpyFactory(getCustomStrategies, getDefaultStrategyFn, getMatchersUtil) {
        this.createSpy = function(name, originalFn) {
          if (j$.private.isFunction(name) && originalFn === void 0) {
            originalFn = name;
            name = originalFn.name;
          }
          return j$.private.Spy(name, getMatchersUtil(), {
            originalFn,
            customStrategies: getCustomStrategies(),
            defaultStrategyFn: getDefaultStrategyFn()
          });
        };
        this.createSpyObj = function(baseName, methodNames, propertyNames) {
          const baseNameIsCollection = j$.private.isObject(baseName) || Array.isArray(baseName);
          if (baseNameIsCollection) {
            propertyNames = methodNames;
            methodNames = baseName;
            baseName = "unknown";
          }
          const obj = {};
          const methods = normalizeKeyValues(methodNames);
          for (let i = 0; i < methods.length; i++) {
            const spy = obj[methods[i][0]] = this.createSpy(
              baseName + "." + methods[i][0]
            );
            if (methods[i].length > 1) {
              spy.and.returnValue(methods[i][1]);
            }
          }
          const properties = normalizeKeyValues(propertyNames);
          for (let i = 0; i < properties.length; i++) {
            const descriptor = {
              enumerable: true,
              get: this.createSpy(baseName + "." + properties[i][0] + ".get"),
              set: this.createSpy(baseName + "." + properties[i][0] + ".set")
            };
            if (properties[i].length > 1) {
              descriptor.get.and.returnValue(properties[i][1]);
              descriptor.set.and.returnValue(properties[i][1]);
            }
            Object.defineProperty(obj, properties[i][0], descriptor);
          }
          if (methods.length === 0 && properties.length === 0) {
            throw new Error(
              "createSpyObj requires a non-empty array or object of method names to create spies for"
            );
          }
          return obj;
        };
      }
      function normalizeKeyValues(object) {
        const result = [];
        if (Array.isArray(object)) {
          for (let i = 0; i < object.length; i++) {
            result.push([object[i]]);
          }
        } else if (j$.private.isObject(object)) {
          for (const key in object) {
            if (object.hasOwnProperty(key)) {
              result.push([key, object[key]]);
            }
          }
        }
        return result;
      }
      return SpyFactory;
    };
    getJasmineRequireObj().SpyRegistry = function(j$) {
      "use strict";
      const spyOnMsg = j$.private.formatErrorMsg(
        "<spyOn>",
        "spyOn(<object>, <methodName>)"
      );
      const spyOnPropertyMsg = j$.private.formatErrorMsg(
        "<spyOnProperty>",
        "spyOnProperty(<object>, <propName>, [accessType])"
      );
      function SpyRegistry(options) {
        options = options || {};
        const global = options.global || j$.getGlobal();
        const createSpy = options.createSpy;
        const currentSpies = options.currentSpies || function() {
          return [];
        };
        this.allowRespy = function(allow) {
          this.respy = allow;
        };
        this.spyOn = function(obj, methodName) {
          const getErrorMsg = spyOnMsg;
          if (obj === void 0 || obj === null) {
            throw new Error(
              getErrorMsg(
                "could not find an object to spy upon for " + methodName + "()"
              )
            );
          }
          if (methodName === void 0 || methodName === null) {
            throw new Error(getErrorMsg("No method name supplied"));
          }
          if (obj[methodName] === void 0) {
            throw new Error(getErrorMsg(methodName + "() method does not exist"));
          }
          if (obj[methodName] && obj[methodName][j$.private.Clock.IsMockClockTimingFn]) {
            throw new Error("Mock clock timing functions can't be spied on");
          }
          if (obj[methodName] && j$.isSpy(obj[methodName])) {
            if (this.respy) {
              return obj[methodName];
            } else {
              throw new Error(
                getErrorMsg(methodName + " has already been spied upon")
              );
            }
          }
          const descriptor = Object.getOwnPropertyDescriptor(obj, methodName);
          if (descriptor && !(descriptor.writable || descriptor.set)) {
            throw new Error(
              getErrorMsg(methodName + " is not declared writable or has no setter")
            );
          }
          const originalMethod = obj[methodName];
          const spiedMethod = createSpy(methodName, originalMethod);
          let restoreStrategy;
          if (Object.prototype.hasOwnProperty.call(obj, methodName) || obj === global && methodName === "onerror") {
            restoreStrategy = function() {
              obj[methodName] = originalMethod;
            };
          } else {
            restoreStrategy = function() {
              try {
                delete obj[methodName];
              } catch (e) {
                obj[methodName] = originalMethod;
              }
            };
          }
          currentSpies().push({
            restoreObjectToOriginalState: restoreStrategy
          });
          obj[methodName] = spiedMethod;
          if (obj[methodName] !== spiedMethod) {
            throw new Error(
              j$.private.formatErrorMsg("<spyOn>")(
                `Can't spy on ${methodName} because assigning to it had no effect`
              )
            );
          }
          return spiedMethod;
        };
        this.spyOnProperty = function(obj, propertyName, accessType) {
          const getErrorMsg = spyOnPropertyMsg;
          accessType = accessType || "get";
          if (!obj) {
            throw new Error(
              getErrorMsg(
                "spyOn could not find an object to spy upon for " + propertyName
              )
            );
          }
          if (propertyName === void 0) {
            throw new Error(getErrorMsg("No property name supplied"));
          }
          const descriptor = j$.private.util.getPropertyDescriptor(
            obj,
            propertyName
          );
          if (!descriptor) {
            throw new Error(getErrorMsg(propertyName + " property does not exist"));
          }
          if (!descriptor.configurable) {
            throw new Error(
              getErrorMsg(propertyName + " is not declared configurable")
            );
          }
          if (!descriptor[accessType]) {
            throw new Error(
              getErrorMsg(
                "Property " + propertyName + " does not have access type " + accessType
              )
            );
          }
          if (j$.isSpy(descriptor[accessType])) {
            if (this.respy) {
              return descriptor[accessType];
            } else {
              throw new Error(
                getErrorMsg(
                  propertyName + "#" + accessType + " has already been spied upon"
                )
              );
            }
          }
          const originalDescriptor = j$.private.util.clone(descriptor);
          const spy = createSpy(propertyName, descriptor[accessType]);
          let restoreStrategy;
          if (Object.prototype.hasOwnProperty.call(obj, propertyName)) {
            restoreStrategy = function() {
              Object.defineProperty(obj, propertyName, originalDescriptor);
            };
          } else {
            restoreStrategy = function() {
              delete obj[propertyName];
            };
          }
          currentSpies().push({
            restoreObjectToOriginalState: restoreStrategy
          });
          descriptor[accessType] = spy;
          Object.defineProperty(obj, propertyName, descriptor);
          return spy;
        };
        this.spyOnAllFunctions = function(obj, includeNonEnumerable) {
          if (!obj) {
            throw new Error(
              "spyOnAllFunctions could not find an object to spy upon"
            );
          }
          let pointer = obj;
          let propsToSpyOn = [];
          let properties;
          let propertiesToSkip = [];
          while (pointer && (!includeNonEnumerable || pointer !== Object.prototype)) {
            properties = getProps(pointer, includeNonEnumerable);
            properties = properties.filter(function(prop) {
              return propertiesToSkip.indexOf(prop) === -1;
            });
            propertiesToSkip = propertiesToSkip.concat(properties);
            propsToSpyOn = propsToSpyOn.concat(
              getSpyableFunctionProps(pointer, properties)
            );
            pointer = Object.getPrototypeOf(pointer);
          }
          for (const prop of propsToSpyOn) {
            this.spyOn(obj, prop);
          }
          return obj;
        };
        this.clearSpies = function() {
          const spies = currentSpies();
          for (let i = spies.length - 1; i >= 0; i--) {
            const spyEntry = spies[i];
            spyEntry.restoreObjectToOriginalState();
          }
        };
      }
      function getProps(obj, includeNonEnumerable) {
        const enumerableProperties = Object.keys(obj);
        if (!includeNonEnumerable) {
          return enumerableProperties;
        }
        return Object.getOwnPropertyNames(obj).filter(function(prop) {
          return prop !== "constructor" || enumerableProperties.indexOf("constructor") > -1;
        });
      }
      function getSpyableFunctionProps(obj, propertiesToCheck) {
        const props = [];
        for (const prop of propertiesToCheck) {
          if (Object.prototype.hasOwnProperty.call(obj, prop) && isSpyableProp(obj, prop)) {
            props.push(prop);
          }
        }
        return props;
      }
      function isSpyableProp(obj, prop) {
        let value;
        try {
          value = obj[prop];
        } catch (e) {
          return false;
        }
        if (value instanceof Function) {
          const descriptor = Object.getOwnPropertyDescriptor(obj, prop);
          return (descriptor.writable || descriptor.set) && descriptor.configurable;
        }
        return false;
      }
      return SpyRegistry;
    };
    getJasmineRequireObj().SpyStrategy = function(j$) {
      "use strict";
      function SpyStrategy(options) {
        options = options || {};
        this.identity = options.name || "unknown";
        this.originalFn = options.fn || function() {
        };
        this.getSpy = options.getSpy || function() {
        };
        this.plan = this._defaultPlan = function() {
        };
        const cs = options.customStrategies || {};
        for (const k in cs) {
          if (j$.private.util.has(cs, k) && !this[k]) {
            this[k] = createCustomPlan(cs[k]);
          }
        }
        this.resolveTo = function(value) {
          this.plan = function() {
            return Promise.resolve(value);
          };
          return this.getSpy();
        };
        this.rejectWith = function(value) {
          this.plan = function() {
            return Promise.reject(value);
          };
          return this.getSpy();
        };
      }
      function createCustomPlan(factory) {
        return function() {
          const plan = factory.apply(null, arguments);
          if (!j$.private.isFunction(plan)) {
            throw new Error("Spy strategy must return a function");
          }
          this.plan = plan;
          return this.getSpy();
        };
      }
      SpyStrategy.prototype.exec = function(context, args, invokeNew) {
        const contextArgs = [context].concat(
          args ? Array.prototype.slice.call(args) : []
        );
        const target = this.plan.bind.apply(this.plan, contextArgs);
        return invokeNew ? new target() : target();
      };
      SpyStrategy.prototype.callThrough = function() {
        this.plan = this.originalFn;
        return this.getSpy();
      };
      SpyStrategy.prototype.returnValue = function(value) {
        this.plan = function() {
          return value;
        };
        return this.getSpy();
      };
      SpyStrategy.prototype.returnValues = function() {
        const values = Array.prototype.slice.call(arguments);
        this.plan = function() {
          return values.shift();
        };
        return this.getSpy();
      };
      SpyStrategy.prototype.throwError = function(something) {
        const error = j$.private.isString(something) ? new Error(something) : something;
        this.plan = function() {
          throw error;
        };
        return this.getSpy();
      };
      SpyStrategy.prototype.callFake = function(fn) {
        if (!(j$.private.isFunction(fn) || j$.private.isAsyncFunction(fn) || j$.private.isGeneratorFunction(fn))) {
          throw new Error(
            "Argument passed to callFake should be a function, got " + fn
          );
        }
        this.plan = fn;
        return this.getSpy();
      };
      SpyStrategy.prototype.stub = function(fn) {
        this.plan = function() {
        };
        return this.getSpy();
      };
      SpyStrategy.prototype.isConfigured = function() {
        return this.plan !== this._defaultPlan;
      };
      return SpyStrategy;
    };
    getJasmineRequireObj().StackClearer = function(j$) {
      "use strict";
      const maxInlineCallCount = 10;
      const safariYieldIntervalMs = 25;
      function browserQueueMicrotaskImpl(global) {
        const unclampedSetTimeout = getUnclampedSetTimeout(global);
        const { queueMicrotask } = global;
        let yieldStrategy = "count";
        let currentCallCount = 0;
        let nextSetTimeoutTime;
        return {
          clearStack(fn) {
            currentCallCount++;
            let shouldSetTimeout;
            if (yieldStrategy === "time") {
              const now = (/* @__PURE__ */ new Date()).getTime();
              shouldSetTimeout = now >= nextSetTimeoutTime;
              if (shouldSetTimeout) {
                nextSetTimeoutTime = now + safariYieldIntervalMs;
              }
            } else {
              shouldSetTimeout = currentCallCount >= maxInlineCallCount;
              if (shouldSetTimeout) {
                currentCallCount = 0;
              }
            }
            if (shouldSetTimeout) {
              unclampedSetTimeout(fn);
            } else {
              queueMicrotask(fn);
            }
          },
          setSafariYieldStrategy(strategy) {
            yieldStrategy = strategy;
            if (yieldStrategy === "time") {
              nextSetTimeoutTime = (/* @__PURE__ */ new Date()).getTime() + safariYieldIntervalMs;
            }
          }
        };
      }
      function nodeQueueMicrotaskImpl(global) {
        const { queueMicrotask } = global;
        return {
          clearStack(fn) {
            queueMicrotask(fn);
          },
          setSafariYieldStrategy() {
          }
        };
      }
      function messageChannelImpl(global) {
        const { setTimeout: setTimeout2 } = global;
        const postMessage = getPostMessage(global);
        let currentCallCount = 0;
        return {
          clearStack(fn) {
            currentCallCount++;
            if (currentCallCount < maxInlineCallCount) {
              postMessage(fn);
            } else {
              currentCallCount = 0;
              setTimeout2(fn);
            }
          },
          setSafariYieldStrategy() {
          }
        };
      }
      function getUnclampedSetTimeout(global) {
        const { setTimeout: setTimeout2 } = global;
        if (!global.MessageChannel) {
          return setTimeout2;
        }
        const postMessage = getPostMessage(global);
        return function unclampedSetTimeout(fn) {
          postMessage(function() {
            setTimeout2(fn);
          });
        };
      }
      function getPostMessage(global) {
        const { MessageChannel: MessageChannel2, setTimeout: setTimeout2 } = global;
        const channel = new MessageChannel2();
        let head = {};
        let tail = head;
        let taskRunning = false;
        channel.port1.onmessage = function() {
          head = head.next;
          const task = head.task;
          delete head.task;
          if (taskRunning) {
            setTimeout2(task, 0);
          } else {
            try {
              taskRunning = true;
              task();
            } finally {
              taskRunning = false;
            }
          }
        };
        return function postMessage(fn) {
          tail = tail.next = { task: fn };
          channel.port2.postMessage(0);
        };
      }
      function getStackClearer(global) {
        const NODE_JS = global.process && global.process.versions && typeof global.process.versions.node === "string";
        const SAFARI_OR_WIN_WEBKIT = global.navigator && /(^((?!chrome|android).)*safari)|(Win64; x64\) AppleWebKit\/[0-9.]+ \(KHTML, like Gecko\)$)/i.test(
          global.navigator.userAgent
        );
        if (NODE_JS) {
          return nodeQueueMicrotaskImpl(global);
        } else if (SAFARI_OR_WIN_WEBKIT) {
          return browserQueueMicrotaskImpl(global);
        } else {
          return messageChannelImpl(global);
        }
      }
      return getStackClearer;
    };
    getJasmineRequireObj().StackTrace = function(j$) {
      "use strict";
      function StackTrace(error) {
        let lines = error.stack.split("\n");
        const extractResult = extractMessage(error.message, lines);
        if (extractResult) {
          this.message = extractResult.message;
          lines = extractResult.remainder;
        }
        lines = lines.filter(function(line) {
          return line !== "";
        });
        const parseResult = tryParseFrames(lines);
        this.frames = parseResult.frames;
        this.style = parseResult.style;
      }
      const framePatterns = [
        // Node, Chrome, Edge
        // e.g. "   at QueueRunner.run (http://localhost:8888/__jasmine__/jasmine.js:4320:20)"
        // Note that the "function name" can include a surprisingly large set of
        // characters, including angle brackets and square brackets.
        {
          re: /^\s*at ([^\)]+) \(([^\)]+)\)$/,
          fnIx: 1,
          fileLineColIx: 2,
          style: "v8"
        },
        // NodeJS alternate form, often mixed in with the Chrome style
        // e.g. "  at /some/path:4320:20
        { re: /\s*at (.+)$/, fileLineColIx: 1, style: "v8" },
        // Safari, most Firefox stack frames
        // e.g. "run@http://localhost:8888/__jasmine__/jasmine.js:4320:27"
        // or "http://localhost:8888/__jasmine__/jasmine.js:4320:27"
        {
          re: /^(?:(([^@\s]+)@)|@)?([^\s]+)$/,
          fnIx: 2,
          fileLineColIx: 3,
          style: "webkit"
        },
        // Some Firefox stack frames when the developer tools are open
        // e.g. "promise callback*specStarted@http://localhost:8888/__jasmine__/jasmine.js:1880:41"
        {
          re: /^^(?:((?:promise callback|[^\s]+ handler)\*([^@\s]+)@)|@)?([^\s]+)$/,
          fnIx: 2,
          fileLineColIx: 3,
          style: "webkit"
        }
      ];
      function tryParseFrames(lines) {
        let style = null;
        const frames = lines.map(function(line) {
          const convertedLine = first(framePatterns, function(pattern) {
            const overallMatch = line.match(pattern.re);
            if (!overallMatch) {
              return null;
            }
            const fileLineColMatch = overallMatch[pattern.fileLineColIx].match(
              /^(.*):(\d+):\d+$/
            );
            if (!fileLineColMatch) {
              return null;
            }
            style = style || pattern.style;
            return {
              raw: line,
              file: fileLineColMatch[1],
              line: parseInt(fileLineColMatch[2], 10),
              func: overallMatch[pattern.fnIx]
            };
          });
          return convertedLine || { raw: line };
        });
        return {
          style,
          frames
        };
      }
      function first(items, fn) {
        for (const item of items) {
          const result = fn(item);
          if (result) {
            return result;
          }
        }
      }
      function extractMessage(message, stackLines) {
        const len = messagePrefixLength(message, stackLines);
        if (len > 0) {
          return {
            message: stackLines.slice(0, len).join("\n"),
            remainder: stackLines.slice(len)
          };
        }
      }
      function messagePrefixLength(message, stackLines) {
        if (!stackLines[0].match(/^\w*Error/)) {
          return 0;
        }
        const messageLines = message.split("\n");
        for (let i = 1; i < messageLines.length; i++) {
          if (messageLines[i] !== stackLines[i]) {
            return 0;
          }
        }
        return messageLines.length;
      }
      return StackTrace;
    };
    getJasmineRequireObj().Suite = function(j$) {
      "use strict";
      class Suite {
        #reportedParentSuiteId;
        #throwOnExpectationFailure;
        #autoCleanClosures;
        #timer;
        #result;
        constructor(attrs) {
          this.id = attrs.id;
          this.parentSuite = attrs.parentSuite;
          this.description = attrs.description;
          this.filename = attrs.filename;
          this.expectationFactory = attrs.expectationFactory;
          this.asyncExpectationFactory = attrs.asyncExpectationFactory;
          this.onLateError = attrs.onLateError || function() {
          };
          this.#reportedParentSuiteId = attrs.reportedParentSuiteId;
          this.#throwOnExpectationFailure = !!attrs.throwOnExpectationFailure;
          this.#autoCleanClosures = attrs.autoCleanClosures === void 0 ? true : !!attrs.autoCleanClosures;
          this.#timer = attrs.timer || new j$.Timer();
          this.beforeFns = [];
          this.afterFns = [];
          this.beforeAllFns = [];
          this.afterAllFns = [];
          this.children = [];
          this.reset();
        }
        setSuiteProperty(key, value) {
          if (!j$.private.isString(key)) {
            throw new Error("Key must be a string");
          }
          j$.private.util.assertReporterCloneable(value, "Value");
          this.#result.properties = this.#result.properties || {};
          this.#result.properties[key] = value;
        }
        getFullName() {
          const fullName = [];
          for (let parentSuite = this; parentSuite; parentSuite = parentSuite.parentSuite) {
            if (parentSuite.parentSuite) {
              fullName.unshift(parentSuite.description);
            }
          }
          return fullName.join(" ");
        }
        // Mark the suite with "pending" status
        pend() {
          this.markedPending = true;
        }
        // Like pend(), but pending state will survive reset().
        // Useful for fdescribe, xdescribe, where pending state should remain.
        exclude(message) {
          this.pend();
          this.markedExcluding = true;
          if (message) {
            this.excludeMessage = message;
          }
        }
        beforeEach(fn) {
          this.beforeFns.unshift({ ...fn, suite: this });
        }
        beforeAll(fn) {
          this.beforeAllFns.push({ ...fn, type: "beforeAll", suite: this });
        }
        afterEach(fn) {
          this.afterFns.unshift({ ...fn, suite: this, type: "afterEach" });
        }
        afterAll(fn) {
          this.afterAllFns.unshift({ ...fn, type: "afterAll" });
        }
        startTimer() {
          this.#timer.start();
        }
        endTimer() {
          this.#result.duration = this.#timer.elapsed();
        }
        cleanupBeforeAfter() {
          if (this.#autoCleanClosures) {
            removeFns(this.beforeAllFns);
            removeFns(this.afterAllFns);
            removeFns(this.beforeFns);
            removeFns(this.afterFns);
          }
        }
        reset() {
          this.#result = {
            id: this.id,
            description: this.description,
            fullName: this.getFullName(),
            parentSuiteId: this.#reportedParentSuiteId,
            filename: this.filename,
            failedExpectations: [],
            deprecationWarnings: [],
            duration: null,
            properties: null
          };
          this.markedPending = this.markedExcluding;
          this.children.forEach(function(child) {
            child.reset();
          });
          this.reportedDone = false;
        }
        startedEvent() {
          return this.#commonEventFields();
        }
        doneEvent() {
          const event = {
            ...this.#commonEventFields(),
            status: this.#status()
          };
          const toCopy = [
            "failedExpectations",
            "deprecationWarnings",
            "duration",
            "properties"
          ];
          for (const k of toCopy) {
            event[k] = this.#result[k];
          }
          return event;
        }
        #commonEventFields() {
          return {
            id: this.id,
            description: this.description,
            fullName: this.getFullName(),
            parentSuiteId: this.#reportedParentSuiteId,
            filename: this.filename
          };
        }
        removeChildren() {
          this.children = [];
        }
        addChild(child) {
          this.children.push(child);
        }
        #status() {
          if (this.markedPending) {
            return "pending";
          }
          if (this.#result.failedExpectations.length > 0) {
            return "failed";
          } else {
            return "passed";
          }
        }
        hasOwnFailedExpectations() {
          return this.#result.failedExpectations.length > 0;
        }
        sharedUserContext() {
          if (!this.sharedContext) {
            this.sharedContext = this.parentSuite ? this.parentSuite.clonedSharedUserContext() : new j$.private.UserContext();
          }
          return this.sharedContext;
        }
        clonedSharedUserContext() {
          return j$.private.UserContext.fromExisting(this.sharedUserContext());
        }
        handleException() {
          if (arguments[0] instanceof j$.private.errors.ExpectationFailed) {
            return;
          }
          const data = {
            matcherName: "",
            passed: false,
            error: arguments[0]
          };
          const failedExpectation = j$.private.buildExpectationResult(data);
          if (!this.parentSuite) {
            failedExpectation.globalErrorType = "afterAll";
          }
          if (this.reportedDone) {
            this.onLateError(failedExpectation);
          } else {
            this.#result.failedExpectations.push(failedExpectation);
          }
        }
        onMultipleDone() {
          let msg;
          if (this.parentSuite) {
            msg = "An asynchronous beforeAll or afterAll function called its 'done' callback more than once.\n(in suite: " + this.getFullName() + ")";
          } else {
            msg = "A top-level beforeAll or afterAll function called its 'done' callback more than once.";
          }
          this.onLateError(new Error(msg));
        }
        addExpectationResult(passed, data) {
          if (passed) {
            return;
          }
          const expectationResult = j$.private.buildExpectationResult(data);
          if (this.reportedDone) {
            this.onLateError(expectationResult);
          } else {
            this.#result.failedExpectations.push(expectationResult);
          }
          if (this.#throwOnExpectationFailure) {
            throw new j$.private.errors.ExpectationFailed();
          }
        }
        addDeprecationWarning(deprecation) {
          if (typeof deprecation === "string") {
            deprecation = { message: deprecation };
          }
          this.#result.deprecationWarnings.push(
            j$.private.buildExpectationResult(deprecation)
          );
        }
        hasChildWithDescription(description) {
          for (const child of this.children) {
            if (child.description === description) {
              return true;
            }
          }
          return false;
        }
        get metadata() {
          if (!this.metadata_) {
            this.metadata_ = new SuiteMetadata(this);
          }
          return this.metadata_;
        }
      }
      function removeFns(queueableFns) {
        for (const qf of queueableFns) {
          qf.fn = null;
        }
      }
      class SuiteMetadata {
        #suite;
        constructor(suite) {
          this.#suite = suite;
          this.id = suite.id;
          this.parentSuite = suite.parentSuite ? suite.parentSuite.metadata : null;
          this.description = suite.description;
          this.filename = suite.filename;
        }
        /**
         * The full description including all ancestors of this suite.
         * @name Suite#getFullName
         * @function
         * @returns {string}
         * @since 2.0.0
         */
        getFullName() {
          return this.#suite.getFullName();
        }
        /**
         * The suite's children.
         * @name Suite#children
         * @type {Array.<(Spec|Suite)>}
         * @since 2.0.0
         */
        get children() {
          return this.#suite.children.map((child) => child.metadata);
        }
      }
      return Suite;
    };
    getJasmineRequireObj().SuiteBuilder = function(j$) {
      "use strict";
      class SuiteBuilder {
        constructor(options) {
          this.env_ = options.env;
          this.expectationFactory_ = options.expectationFactory;
          this.suiteAsyncExpectationFactory_ = function(actual, suite) {
            return options.asyncExpectationFactory(actual, suite, "Suite");
          };
          this.specAsyncExpectationFactory_ = function(actual, suite) {
            return options.asyncExpectationFactory(actual, suite, "Spec");
          };
          this.onLateError_ = options.onLateError;
          this.nextSuiteId_ = 0;
          this.nextSpecId_ = 0;
          this.topSuite = this.suiteFactory_("Jasmine__TopLevel__Suite");
          this.currentDeclarationSuite_ = this.topSuite;
          this.totalSpecsDefined = 0;
          this.focusedRunables = [];
        }
        inDescribe() {
          return this.currentDeclarationSuite_ !== this.topSuite;
        }
        parallelReset() {
          this.topSuite.removeChildren();
          this.topSuite.reset();
          this.totalSpecsDefined = 0;
          this.focusedRunables = [];
        }
        describe(description, definitionFn, filename) {
          ensureIsFunction(definitionFn, "describe");
          const suite = this.suiteFactory_(description, filename);
          if (definitionFn.length > 0) {
            throw new Error("describe does not expect any arguments");
          }
          if (this.currentDeclarationSuite_.markedExcluding) {
            suite.exclude(this.currentDeclarationSuite_.excludeMessage);
          }
          this.addSpecsToSuite_(suite, definitionFn);
          return suite;
        }
        fdescribe(description, definitionFn, filename) {
          ensureIsFunction(definitionFn, "fdescribe");
          const suite = this.suiteFactory_(description, filename);
          suite.isFocused = true;
          this.focusedRunables.push(suite.id);
          this.unfocusAncestor_();
          this.addSpecsToSuite_(suite, definitionFn);
          return suite;
        }
        xdescribe(description, definitionFn, filename) {
          ensureIsFunction(definitionFn, "xdescribe");
          const suite = this.suiteFactory_(description, filename);
          suite.exclude("Temporarily disabled with xdescribe");
          this.addSpecsToSuite_(suite, definitionFn);
          return suite;
        }
        it(description, fn, timeout, filename) {
          if (arguments.length > 1 && typeof fn !== "undefined") {
            ensureIsFunctionOrAsync(fn, "it");
          }
          return this.it_(description, fn, timeout, filename);
        }
        xit(description, fn, timeout, filename) {
          if (arguments.length > 1 && typeof fn !== "undefined") {
            ensureIsFunctionOrAsync(fn, "xit");
          }
          const spec = this.it_(description, fn, timeout, filename);
          spec.exclude("Temporarily disabled with xit");
          return spec;
        }
        fit(description, fn, timeout, filename) {
          ensureIsFunctionOrAsync(fn, "fit");
          if (timeout) {
            j$.private.util.validateTimeout(timeout);
          }
          const spec = this.specFactory_(description, fn, timeout, filename);
          this.currentDeclarationSuite_.addChild(spec);
          this.focusedRunables.push(spec.id);
          this.unfocusAncestor_();
          return spec;
        }
        beforeEach(beforeEachFunction, timeout) {
          ensureIsFunctionOrAsync(beforeEachFunction, "beforeEach");
          if (timeout) {
            j$.private.util.validateTimeout(timeout);
          }
          this.currentDeclarationSuite_.beforeEach({
            fn: beforeEachFunction,
            timeout: timeout || 0
          });
        }
        beforeAll(beforeAllFunction, timeout) {
          ensureIsFunctionOrAsync(beforeAllFunction, "beforeAll");
          if (timeout) {
            j$.private.util.validateTimeout(timeout);
          }
          this.currentDeclarationSuite_.beforeAll({
            fn: beforeAllFunction,
            timeout: timeout || 0
          });
        }
        afterEach(afterEachFunction, timeout) {
          ensureIsFunctionOrAsync(afterEachFunction, "afterEach");
          if (timeout) {
            j$.private.util.validateTimeout(timeout);
          }
          afterEachFunction.isCleanup = true;
          this.currentDeclarationSuite_.afterEach({
            fn: afterEachFunction,
            timeout: timeout || 0
          });
        }
        afterAll(afterAllFunction, timeout) {
          ensureIsFunctionOrAsync(afterAllFunction, "afterAll");
          if (timeout) {
            j$.private.util.validateTimeout(timeout);
          }
          this.currentDeclarationSuite_.afterAll({
            fn: afterAllFunction,
            timeout: timeout || 0
          });
        }
        it_(description, fn, timeout, filename) {
          if (timeout) {
            j$.private.util.validateTimeout(timeout);
          }
          this.checkDuplicate_(description, "spec");
          const spec = this.specFactory_(description, fn, timeout, filename);
          if (this.currentDeclarationSuite_.markedExcluding) {
            spec.exclude(this.currentDeclarationSuite_.excludeMessage);
          }
          this.currentDeclarationSuite_.addChild(spec);
          return spec;
        }
        checkDuplicate_(description, type) {
          if (!this.env_.configuration().forbidDuplicateNames) {
            return;
          }
          if (this.currentDeclarationSuite_.hasChildWithDescription(description)) {
            const parentDesc = this.currentDeclarationSuite_ === this.topSuite ? "top suite" : `"${this.currentDeclarationSuite_.getFullName()}"`;
            throw new Error(
              `Duplicate ${type} name "${description}" found in ${parentDesc}`
            );
          }
        }
        suiteFactory_(description, filename) {
          if (this.topSuite) {
            this.checkDuplicate_(description, "suite");
          }
          const config = this.env_.configuration();
          const parentSuite = this.currentDeclarationSuite_;
          const reportedParentSuiteId = parentSuite === this.topSuite ? null : parentSuite.id;
          return new j$.private.Suite({
            id: "suite" + this.nextSuiteId_++,
            description,
            filename,
            parentSuite,
            reportedParentSuiteId,
            timer: new j$.Timer(),
            expectationFactory: this.expectationFactory_,
            asyncExpectationFactory: this.suiteAsyncExpectationFactory_,
            throwOnExpectationFailure: config.stopSpecOnExpectationFailure,
            autoCleanClosures: config.autoCleanClosures,
            onLateError: this.onLateError_
          });
        }
        addSpecsToSuite_(suite, definitionFn) {
          const parentSuite = this.currentDeclarationSuite_;
          parentSuite.addChild(suite);
          this.currentDeclarationSuite_ = suite;
          let threw = false;
          try {
            definitionFn();
          } catch (e) {
            suite.handleException(e);
            threw = true;
          }
          if (suite.parentSuite && !suite.children.length && !threw) {
            throw new Error(
              `describe with no children (describe() or it()): ${suite.getFullName()}`
            );
          }
          this.currentDeclarationSuite_ = parentSuite;
        }
        specFactory_(description, fn, timeout, filename) {
          this.totalSpecsDefined++;
          const config = this.env_.configuration();
          const suite = this.currentDeclarationSuite_;
          const parentSuiteId = suite === this.topSuite ? null : suite.id;
          const spec = new j$.private.Spec({
            id: "spec" + this.nextSpecId_++,
            filename,
            parentSuiteId,
            beforeAndAfterFns: beforeAndAfterFns(suite),
            expectationFactory: this.expectationFactory_,
            asyncExpectationFactory: this.specAsyncExpectationFactory_,
            onLateError: this.onLateError_,
            getPath: (spec2) => this.getSpecPath_(spec2, suite),
            description,
            userContext: function() {
              return suite.clonedSharedUserContext();
            },
            queueableFn: {
              fn,
              timeout: timeout || 0
            },
            throwOnExpectationFailure: config.stopSpecOnExpectationFailure,
            autoCleanClosures: config.autoCleanClosures,
            timer: new j$.Timer()
          });
          return spec;
        }
        getSpecPath_(spec, suite) {
          const path = [spec.description];
          while (suite && suite !== this.topSuite) {
            path.unshift(suite.description);
            suite = suite.parentSuite;
          }
          return path;
        }
        unfocusAncestor_() {
          const focusedAncestor = findFocusedAncestor(
            this.currentDeclarationSuite_
          );
          if (focusedAncestor) {
            for (let i = 0; i < this.focusedRunables.length; i++) {
              if (this.focusedRunables[i] === focusedAncestor) {
                this.focusedRunables.splice(i, 1);
                break;
              }
            }
          }
        }
      }
      function findFocusedAncestor(suite) {
        while (suite) {
          if (suite.isFocused) {
            return suite.id;
          }
          suite = suite.parentSuite;
        }
        return null;
      }
      function ensureIsFunction(fn, caller) {
        if (!j$.private.isFunction(fn)) {
          throw new Error(
            caller + " expects a function argument; received " + j$.private.getType(fn)
          );
        }
      }
      function ensureIsFunctionOrAsync(fn, caller) {
        if (!j$.private.isFunction(fn) && !j$.private.isAsyncFunction(fn)) {
          throw new Error(
            caller + " expects a function argument; received " + j$.private.getType(fn)
          );
        }
      }
      function beforeAndAfterFns(targetSuite) {
        return function() {
          let befores = [];
          let afters = [];
          let suite = targetSuite;
          while (suite) {
            befores = befores.concat(suite.beforeFns);
            afters = afters.concat(suite.afterFns);
            suite = suite.parentSuite;
          }
          return {
            befores: befores.reverse(),
            afters
          };
        };
      }
      return SuiteBuilder;
    };
    getJasmineRequireObj().Timer = function() {
      "use strict";
      const defaultNow = /* @__PURE__ */ (function(Date2) {
        return function() {
          return new Date2().getTime();
        };
      })(Date);
      function Timer(options) {
        options = options || {};
        const now = options.now || defaultNow;
        let startTime;
        this.start = function() {
          startTime = now();
        };
        this.elapsed = function() {
          return now() - startTime;
        };
      }
      return Timer;
    };
    getJasmineRequireObj().TreeProcessor = function(j$) {
      "use strict";
      const defaultMin = Infinity;
      const defaultMax = 1 - Infinity;
      class TreeProcessor {
        #tree;
        #runnableIds;
        #orderChildren;
        #excludeNode;
        #stats;
        constructor(attrs) {
          this.#tree = attrs.tree;
          this.#runnableIds = attrs.runnableIds;
          this.#orderChildren = attrs.orderChildren || function(node) {
            return node.children;
          };
          this.#excludeNode = attrs.excludeNode || function(node) {
            return false;
          };
        }
        processTree() {
          this.#stats = {};
          this.#processNode(this.#tree, true);
          const result = new ExecutionTree(this.#tree, this.#stats);
          this.#stats = null;
          return result;
        }
        #runnableIndex(id) {
          for (let i = 0; i < this.#runnableIds.length; i++) {
            if (this.#runnableIds[i] === id) {
              return i;
            }
          }
        }
        #processNode(node, parentExcluded) {
          const executableIndex = this.#runnableIndex(node.id);
          if (executableIndex !== void 0) {
            parentExcluded = false;
          }
          if (!node.children) {
            const excluded = parentExcluded || this.#excludeNode(node);
            this.#stats[node.id] = {
              excluded,
              willExecute: !excluded && !node.markedPending,
              segments: [
                {
                  index: 0,
                  owner: node,
                  nodes: [node],
                  min: startingMin(executableIndex),
                  max: startingMax(executableIndex)
                }
              ]
            };
          } else {
            let hasExecutableChild = false;
            const orderedChildren = this.#orderChildren(node);
            for (let i = 0; i < orderedChildren.length; i++) {
              const child = orderedChildren[i];
              this.#processNode(child, parentExcluded);
              const childStats = this.#stats[child.id];
              hasExecutableChild = hasExecutableChild || childStats.willExecute;
            }
            this.#stats[node.id] = {
              excluded: parentExcluded,
              willExecute: hasExecutableChild
            };
            segmentChildren(node, orderedChildren, this.#stats, executableIndex);
            if (this.#stats[node.id].segments.length > 1) {
              throw new Error("Invalid order: would split up a suite");
            }
          }
        }
      }
      class ExecutionTree {
        #stats;
        constructor(topSuite, stats) {
          Object.defineProperty(this, "topSuite", {
            writable: false,
            value: topSuite
          });
          this.#stats = stats;
        }
        childrenOfTopSuite() {
          return this.childrenOfSuite(this.topSuite);
        }
        childrenOfSuite(suite) {
          const segmentChildren2 = this.#stats[suite.id].segments[0].nodes;
          return segmentChildren2.map(function(child) {
            if (child.owner.children) {
              return { suite: child.owner };
            } else {
              return { spec: child.owner };
            }
          });
        }
        isExcluded(node) {
          const nodeStats = this.#stats[node.id];
          return node.children ? !nodeStats.willExecute : nodeStats.excluded;
        }
        numExcludedSpecs(node) {
          if (!node) {
            return this.numExcludedSpecs(this.topSuite);
          } else if (node.children) {
            let result = 0;
            for (const child of node.children) {
              result += this.numExcludedSpecs(child);
            }
            return result;
          } else {
            const nodeStats = this.#stats[node.id];
            return nodeStats.willExecute ? 0 : 1;
          }
        }
      }
      function segmentChildren(node, orderedChildren, stats, executableIndex) {
        let currentSegment = {
          index: 0,
          owner: node,
          nodes: [],
          min: startingMin(executableIndex),
          max: startingMax(executableIndex)
        };
        let result = [currentSegment];
        let lastMax = defaultMax;
        let orderedChildSegments = orderChildSegments(orderedChildren, stats);
        function isSegmentBoundary(minIndex) {
          return lastMax !== defaultMax && minIndex !== defaultMin && lastMax < minIndex - 1;
        }
        for (let i = 0; i < orderedChildSegments.length; i++) {
          const childSegment = orderedChildSegments[i];
          const maxIndex = childSegment.max;
          const minIndex = childSegment.min;
          if (isSegmentBoundary(minIndex)) {
            currentSegment = {
              index: result.length,
              owner: node,
              nodes: [],
              min: defaultMin,
              max: defaultMax
            };
            result.push(currentSegment);
          }
          currentSegment.nodes.push(childSegment);
          currentSegment.min = Math.min(currentSegment.min, minIndex);
          currentSegment.max = Math.max(currentSegment.max, maxIndex);
          lastMax = maxIndex;
        }
        stats[node.id].segments = result;
      }
      function orderChildSegments(children, stats) {
        const specifiedOrder = [];
        const unspecifiedOrder = [];
        for (let i = 0; i < children.length; i++) {
          const child = children[i];
          const segments = stats[child.id].segments;
          for (let j = 0; j < segments.length; j++) {
            const seg = segments[j];
            if (seg.min === defaultMin) {
              unspecifiedOrder.push(seg);
            } else {
              specifiedOrder.push(seg);
            }
          }
        }
        specifiedOrder.sort(function(a, b) {
          return a.min - b.min;
        });
        return specifiedOrder.concat(unspecifiedOrder);
      }
      function startingMin(executableIndex) {
        return executableIndex === void 0 ? defaultMin : executableIndex;
      }
      function startingMax(executableIndex) {
        return executableIndex === void 0 ? defaultMax : executableIndex;
      }
      return TreeProcessor;
    };
    getJasmineRequireObj().TreeRunner = function(j$) {
      "use strict";
      class TreeRunner {
        #executionTree;
        #setTimeout;
        #globalErrors;
        #runableResources;
        #reportDispatcher;
        #runQueue;
        #getConfig;
        #currentRunableTracker;
        #hasFailures;
        constructor(attrs) {
          this.#executionTree = attrs.executionTree;
          this.#globalErrors = attrs.globalErrors;
          this.#setTimeout = attrs.setTimeout || setTimeout.bind(globalThis);
          this.#runableResources = attrs.runableResources;
          this.#reportDispatcher = attrs.reportDispatcher;
          this.#runQueue = attrs.runQueue;
          this.#getConfig = attrs.getConfig;
          this.#currentRunableTracker = attrs.currentRunableTracker;
        }
        async execute() {
          this.#hasFailures = false;
          await new Promise((resolve) => {
            this.#executeSuite(this.#executionTree.topSuite, resolve);
          });
          return { hasFailures: this.#hasFailures };
        }
        #wrapNodes(nodes) {
          return nodes.map((node) => {
            return {
              fn: (done) => {
                if (node.suite) {
                  this.#executeSuite(node.suite, done);
                } else {
                  this._executeSpec(node.spec, done);
                }
              }
            };
          });
        }
        // Only exposed for testing.
        _executeSpec(spec, specOverallDone) {
          const onStart = (next) => {
            this.#currentRunableTracker.setCurrentSpec(spec);
            this.#runableResources.initForRunable(
              spec.id,
              spec.parentSuiteId || this.#executionTree.topSuite.id
            );
            this.#reportDispatcher.specStarted(spec.startedEvent()).then(next);
          };
          const resultCallback = (result, next) => {
            this.#specComplete(spec).then(next);
          };
          const queueableFns = this.#specQueueableFns(
            spec,
            onStart,
            resultCallback
          );
          this.#runQueue({
            isLeaf: true,
            queueableFns,
            onException: (e) => spec.handleException(e),
            onMultipleDone: () => {
              spec.onLateError(
                new Error(
                  "An asynchronous spec, beforeEach, or afterEach function called its 'done' callback more than once.\n(in spec: " + spec.getFullName() + ")"
                )
              );
            },
            onComplete: () => {
              if (spec.status() === "failed") {
                specOverallDone(new j$.private.StopExecutionError("spec failed"));
              } else {
                specOverallDone();
              }
            },
            userContext: spec.userContext(),
            runnableName: spec.getFullName.bind(spec),
            SkipPolicy: j$.private.CompleteOnFirstErrorSkipPolicy
          });
        }
        #specQueueableFns(spec, onStart, resultCallback) {
          const config = this.#getConfig();
          const excluded = this.#executionTree.isExcluded(spec);
          const ba = spec.beforeAndAfterFns();
          let fns = [...ba.befores, spec.queueableFn, ...ba.afters];
          if (spec.markedPending || excluded === true) {
            fns = [];
          }
          const start = {
            fn(done) {
              spec.executionStarted();
              onStart(done);
            }
          };
          const complete = {
            fn(done) {
              spec.executionFinished(excluded, config.failSpecWithNoExpectations);
              resultCallback(spec.doneEvent(), done);
            },
            type: "specCleanup"
          };
          fns.unshift(start);
          if (config.detectLateRejectionHandling) {
            fns.push(this.#lateUnhandledRejectionChecker());
          }
          fns.push(complete);
          return fns;
        }
        #executeSuite(suite, done) {
          const isTopSuite = suite === this.#executionTree.topSuite;
          const isExcluded = this.#executionTree.isExcluded(suite);
          let befores = [];
          let afters = [];
          if (suite.beforeAllFns.length > 0 && !isExcluded) {
            befores = [...suite.beforeAllFns];
            if (this.#getConfig().detectLateRejectionHandling) {
              befores.push(this.#lateUnhandledRejectionChecker());
            }
          }
          if (suite.afterAllFns.length > 0 && !isExcluded) {
            afters = [...suite.afterAllFns];
            if (this.#getConfig().detectLateRejectionHandling) {
              afters.push(this.#lateUnhandledRejectionChecker());
            }
          }
          const children = isTopSuite ? this.#executionTree.childrenOfTopSuite() : this.#executionTree.childrenOfSuite(suite);
          const queueableFns = [
            ...befores,
            ...this.#wrapNodes(children),
            ...afters
          ];
          if (!isTopSuite) {
            queueableFns.unshift({
              fn: (next) => {
                this.#suiteSegmentStart(suite, next);
              }
            });
          }
          this.#runQueue({
            onComplete: (maybeError) => {
              this.#suiteSegmentComplete(suite, () => {
                done(maybeError);
              });
            },
            queueableFns,
            userContext: suite.sharedUserContext(),
            onException: function() {
              suite.handleException.apply(suite, arguments);
            },
            onMultipleDone: suite.onMultipleDone ? suite.onMultipleDone.bind(suite) : null,
            SkipPolicy: this.#suiteSkipPolicy()
          });
        }
        // Returns a queueable fn that reports any still-unhandled rejections in
        // cases where detectLateRejectionHandling is enabled. Should only be called
        // when detectLateRejectionHandling is enabled, because the setTimeout
        // imposes a significant performance penalty in suites with lots of fast
        // specs.
        #lateUnhandledRejectionChecker() {
          const globalErrors = this.#globalErrors;
          return {
            fn: (done) => {
              this.#setTimeout(function() {
                globalErrors.reportUnhandledRejections();
                done();
              });
            }
          };
        }
        #suiteSegmentStart(suite, next) {
          this.#currentRunableTracker.pushSuite(suite);
          this.#runableResources.initForRunable(suite.id, suite.parentSuite.id);
          this.#reportDispatcher.suiteStarted(suite.startedEvent()).then(next);
          suite.startTimer();
        }
        #suiteSegmentComplete(suite, next) {
          suite.endTimer();
          const isTopSuite = suite === this.#executionTree.topSuite;
          if (!isTopSuite) {
            if (suite !== this.#currentRunableTracker.currentSuite()) {
              throw new Error("Tried to complete the wrong suite");
            }
            suite.cleanupBeforeAfter();
            this.#runableResources.clearForRunable(suite.id);
            this.#currentRunableTracker.popSuite();
            if (suite.doneEvent().status === "failed") {
              this.#hasFailures = true;
            }
          }
          const finish = isTopSuite ? next : () => this.#reportSuiteDone(suite, next);
          if (suite.hadBeforeAllFailure) {
            this.#reportChildrenOfBeforeAllFailure(suite).then(finish);
          } else {
            finish();
          }
        }
        #reportSuiteDone(suite, next) {
          suite.reportedDone = true;
          this.#reportDispatcher.suiteDone(suite.doneEvent()).then(next);
        }
        async #specComplete(spec) {
          this.#runableResources.clearForRunable(spec.id);
          this.#currentRunableTracker.setCurrentSpec(null);
          if (spec.status() === "failed") {
            this.#hasFailures = true;
          }
          await this.#reportSpecDone(spec);
        }
        async #reportSpecDone(spec) {
          spec.reportedDone = true;
          await this.#reportDispatcher.specDone(spec.doneEvent());
        }
        async #reportChildrenOfBeforeAllFailure(suite) {
          for (const child of suite.children) {
            if (child instanceof j$.private.Suite) {
              await this.#reportDispatcher.suiteStarted(child.startedEvent());
              await this.#reportChildrenOfBeforeAllFailure(child);
              await this.#reportDispatcher.suiteDone(child.doneEvent());
            } else {
              await this.#reportDispatcher.specStarted(child.startedEvent());
              child.hadBeforeAllFailure();
              await this.#reportSpecDone(child);
            }
          }
        }
        #suiteSkipPolicy() {
          if (this.#getConfig().stopOnSpecFailure) {
            return j$.private.CompleteOnFirstErrorSkipPolicy;
          } else {
            return j$.private.SkipAfterBeforeAllErrorPolicy;
          }
        }
      }
      return TreeRunner;
    };
    getJasmineRequireObj().UserContext = function(j$) {
      "use strict";
      function UserContext() {
      }
      UserContext.fromExisting = function(oldContext) {
        const context = new UserContext();
        for (const prop in oldContext) {
          if (oldContext.hasOwnProperty(prop)) {
            context[prop] = oldContext[prop];
          }
        }
        return context;
      };
      return UserContext;
    };
    getJasmineRequireObj().version = function() {
      return "6.3.0";
    };
  }
});

// dist/jasmine/index.js
import { getConfig, sessionFailed, sessionFinished, sessionStarted } from "@web/test-runner-core/browser/session.js";
var yellow = (s) => `\x1B[33m${s}\x1B[39m`;
var green = (s) => `\x1B[32m${s}\x1B[39m`;
var red = (s) => `\x1B[31m${s}\x1B[39m`;
function assert(condition, message) {
  if (!condition)
    throw new Error(message);
}
var jasmineRequire = await Promise.resolve().then(() => __toESM(require_jasmine(), 1));
var jasmine2 = jasmineRequire.core(jasmineRequire);
var env = jasmine2.getEnv();
Object.assign(window, jasmineRequire.interface(jasmine2, env));
function isSuiteNode(n) {
  return n.suites !== void 0;
}
var findParentNode = (treeNode, result) => {
  if (treeNode.id === result.parentSuiteId && isSuiteNode(treeNode)) {
    return treeNode;
  } else if (isSuiteNode(treeNode)) {
    for (let i = 0; i < treeNode.suites.length; i++) {
      const childSuite = treeNode.suites[i];
      const elementFound = findParentNode(childSuite, result);
      if (elementFound) {
        return elementFound;
      }
    }
  }
  return null;
};
var findResultNode = (treeNode, result) => {
  if (treeNode.id === result.id) {
    return treeNode;
  }
  if (isSuiteNode(treeNode)) {
    for (let i = 0; i < treeNode.tests.length; i++) {
      const childTest = treeNode.tests[i];
      const elementFound = findResultNode(childTest, result);
      if (elementFound) {
        return elementFound;
      }
    }
  }
  if (isSuiteNode(treeNode)) {
    for (let i = 0; i < treeNode.suites.length; i++) {
      const childSuite = treeNode.suites[i];
      const elementFound = findResultNode(childSuite, result);
      if (elementFound) {
        return elementFound;
      }
    }
  }
  return null;
};
function createConsoleReporter() {
  let print = () => {
  };
  let showColors = false;
  let specCount = 0;
  let failureCount = 0;
  let pendingCount = 0;
  const failedSpecs = [];
  const colorize = (text, colorFn) => showColors ? colorFn(text) : text;
  return {
    setOptions(options) {
      print = options.print;
      showColors = options.showColors;
    },
    specDone(result) {
      specCount++;
      if (result.status === "passed") {
        print(colorize(".", green));
      } else if (result.status === "pending") {
        pendingCount++;
        print(colorize("*", yellow));
      } else if (result.status === "failed") {
        failureCount++;
        failedSpecs.push(result);
        print(colorize("F", red));
      }
    },
    jasmineDone() {
      print("\n\n");
      if (failedSpecs.length > 0) {
        print("Failures:\n");
        for (let i = 0; i < failedSpecs.length; i++) {
          const spec = failedSpecs[i];
          print(`${i + 1}) ${spec.fullName}
`);
          for (const expectation of spec.failedExpectations) {
            print(colorize(`   ${expectation.message}
`, red));
            if (expectation.stack) {
              print(`   ${expectation.stack}
`);
            }
          }
          print("\n");
        }
      }
      const summary = `${specCount} spec${specCount === 1 ? "" : "s"}, ${failureCount} failure${failureCount === 1 ? "" : "s"}`;
      const pendingSummary = pendingCount > 0 ? `, ${pendingCount} pending` : "";
      print(summary + pendingSummary + "\n");
    }
  };
}
var suiteErrors = [];
var buildTestResults = (jasmineTreeNode) => {
  var _a, _b;
  const treeNode = {
    name: jasmineTreeNode.name,
    suites: [],
    tests: []
  };
  if (isSuiteNode(jasmineTreeNode)) {
    for (let i = 0; i < jasmineTreeNode.tests.length; i++) {
      const jasmineTestNode = jasmineTreeNode.tests[i];
      treeNode.tests.push({
        name: jasmineTestNode.name,
        passed: jasmineTestNode.passed,
        skipped: jasmineTestNode.skipped,
        duration: (_a = jasmineTestNode.duration) !== null && _a !== void 0 ? _a : void 0,
        error: (_b = jasmineTestNode.errors) === null || _b === void 0 ? void 0 : _b[0]
      });
    }
  }
  if (isSuiteNode(jasmineTreeNode)) {
    for (let i = 0; i < jasmineTreeNode.suites.length; i++) {
      const jasmineSuiteNode = jasmineTreeNode.suites[i];
      treeNode.suites.push(buildTestResults(jasmineSuiteNode));
    }
  }
  return treeNode;
};
var failedExpectationToError = (e, runnableName) => {
  return {
    message: yellow(`

${e.message}
`),
    name: runnableName,
    stack: e.stack
  };
};
var jasmineRootTreeNode = {
  id: null,
  name: "",
  suites: [],
  tests: [],
  passed: true
};
env.addReporter({
  jasmineStarted: (_suiteInfo) => {
  },
  suiteStarted: (result) => {
    const newNode = {
      id: result.id,
      name: result.description,
      passed: true,
      tests: [],
      suites: []
    };
    if (!result.parentSuiteId) {
      jasmineRootTreeNode.suites.push(newNode);
    } else {
      const nodeFound = findParentNode(jasmineRootTreeNode, result);
      assert(nodeFound, "Expected parent suite to be found.");
      nodeFound.suites.push(newNode);
    }
  },
  specStarted: (result) => {
    if (!result.parentSuiteId) {
      jasmineRootTreeNode.id = result.id;
      jasmineRootTreeNode.name = result.description;
    } else {
      const nodeFound = findParentNode(jasmineRootTreeNode, result);
      if (nodeFound) {
        nodeFound.tests.push({
          id: result.id,
          name: result.description,
          passed: true,
          duration: null,
          skipped: false
        });
      }
    }
  },
  specDone: (result) => {
    const nodeFound = findResultNode(jasmineRootTreeNode, result);
    if (nodeFound === null) {
      throw new Error(`Could not find result node for spec: ${result.id}`);
    }
    if (isSuiteNode(nodeFound)) {
      throw new Error(`Unexpectedly found suite node, while spec node was expected: ${result.id}`);
    }
    nodeFound.passed = result.status === "passed" || result.status === "pending";
    nodeFound.skipped = result.status === "pending";
    nodeFound.duration = result.duration;
    if (result.failedExpectations && result.failedExpectations.length > 0) {
      nodeFound.errors = [];
      for (let i = 0; i < result.failedExpectations.length; i++) {
        nodeFound.errors.push(failedExpectationToError(result.failedExpectations[i], result.description));
      }
    }
  },
  suiteDone: (result) => {
    const nodeFound = findResultNode(jasmineRootTreeNode, result);
    if (nodeFound === null) {
      throw new Error(`Could not find result node for suite: ${result.id}`);
    }
    nodeFound.passed = result.status === "passed";
    for (let i = 0; i < result.failedExpectations.length; i++) {
      suiteErrors.push(failedExpectationToError(result.failedExpectations[i], result.fullName));
    }
  },
  jasmineDone: (result) => {
    for (let i = 0; i < result.failedExpectations.length; i++) {
      suiteErrors.push(failedExpectationToError(result.failedExpectations[i], "Error at the top level"));
    }
  }
});
(async () => {
  sessionStarted();
  const { testFile, debug, testFrameworkConfig } = await getConfig();
  const config = { defaultTimeoutInterval: 5e3, ...testFrameworkConfig !== null && testFrameworkConfig !== void 0 ? testFrameworkConfig : {} };
  jasmine2.DEFAULT_TIMEOUT_INTERVAL = config.defaultTimeoutInterval;
  if (debug) {
    const consoleReporter = createConsoleReporter();
    let stdout = "";
    consoleReporter.setOptions({
      print: (t) => stdout += t,
      showColors: true
    });
    env.addReporter(consoleReporter);
    env.addReporter({
      jasmineDone: () => {
        console.log(stdout);
      }
    });
  }
  try {
    env.configure(config);
    await import(new URL(testFile, document.baseURI).href);
    const result = await env.execute();
    if (result.incompleteReason) {
      suiteErrors.push({ message: result.incompleteReason });
    }
    if (result.order.random) {
      console.log(`Jasmine randomize seed: ${result.order.seed}`);
    }
    sessionFinished({
      passed: result.overallStatus === "passed",
      testResults: buildTestResults(jasmineRootTreeNode),
      errors: suiteErrors
    });
  } catch (error) {
    console.log(error);
    sessionFailed(error);
    return;
  }
})();
