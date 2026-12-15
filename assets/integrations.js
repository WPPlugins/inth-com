"use strict";
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };

  // node_modules/@inth/sdk/lib/translations/dist/index.js
  var init_dist = __esm({
    "node_modules/@inth/sdk/lib/translations/dist/index.js"() {
      "use strict";
    }
  });

  // node_modules/@inth/sdk/lib/schema/dist/shared/canonical-order.js
  var ASCII_ORDER, FIRST_PRINTABLE, LAST_PRINTABLE, UPPER_A, UPPER_Z, CASE_OFFSET, PRIMARY, canonical_order_isPrintable, canonical_order_isUppercase, canonical_order_hasNonPrintable, canonical_order_collate, canonical_order_compareCanonical;
  var init_canonical_order = __esm({
    "node_modules/@inth/sdk/lib/schema/dist/shared/canonical-order.js"() {
      "use strict";
      ASCII_ORDER = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz";
      FIRST_PRINTABLE = 32;
      LAST_PRINTABLE = 126;
      UPPER_A = 65;
      UPPER_Z = 90;
      CASE_OFFSET = 32;
      PRIMARY = new Int8Array(LAST_PRINTABLE + 1).fill(-1);
      for (let index = 0; index < ASCII_ORDER.length; index += 1) {
        const code = ASCII_ORDER.charCodeAt(index);
        PRIMARY[code] = index;
        if (code >= UPPER_A + CASE_OFFSET && code <= UPPER_Z + CASE_OFFSET) PRIMARY[code - CASE_OFFSET] = index;
      }
      canonical_order_isPrintable = function(code) {
        return code >= FIRST_PRINTABLE && code <= LAST_PRINTABLE;
      };
      canonical_order_isUppercase = function(code) {
        return code >= UPPER_A && code <= UPPER_Z;
      };
      canonical_order_hasNonPrintable = function(value, from) {
        for (let index = from; index < value.length; index += 1) if (!canonical_order_isPrintable(value.charCodeAt(index))) return true;
        return false;
      };
      canonical_order_collate = function(left, right) {
        return left.localeCompare(right, "en");
      };
      canonical_order_compareCanonical = function(left, right) {
        const shared = Math.min(left.length, right.length);
        let caseDifference = 0;
        for (let index = 0; index < shared; index += 1) {
          const leftCode = left.charCodeAt(index);
          const rightCode = right.charCodeAt(index);
          if (!(canonical_order_isPrintable(leftCode) && canonical_order_isPrintable(rightCode))) return canonical_order_collate(left, right);
          if (leftCode !== rightCode) {
            const difference = PRIMARY[leftCode] - PRIMARY[rightCode];
            if (0 !== difference) return difference;
            if (0 === caseDifference) caseDifference = canonical_order_isUppercase(leftCode) ? 1 : -1;
          }
        }
        if (canonical_order_hasNonPrintable(left, shared) || canonical_order_hasNonPrintable(right, shared)) return canonical_order_collate(left, right);
        if (left.length !== right.length) return left.length - right.length;
        return caseDifference;
      };
    }
  });

  // node_modules/@inth/sdk/lib/schema/dist/shared/policy/policy-rule-invariants.js
  var POLICY_CONSENT_CATEGORIES, POLICY_OPTIONAL_CATEGORIES, POLICY_RULE_MODELS, POLICY_PROMPTS, POLICY_RIGHTS, OPTIONAL_CATEGORY_SET, MODEL_SET, PROMPT_SET, RIGHT_SET;
  var init_policy_rule_invariants = __esm({
    "node_modules/@inth/sdk/lib/schema/dist/shared/policy/policy-rule-invariants.js"() {
      "use strict";
      POLICY_CONSENT_CATEGORIES = ["necessary", "functionality", "experience", "analytics", "marketing"];
      POLICY_OPTIONAL_CATEGORIES = ["analytics", "experience", "functionality", "marketing"];
      POLICY_RULE_MODELS = ["opt-in", "opt-out", "iab", "none"];
      POLICY_PROMPTS = ["choice", "notice", "none"];
      POLICY_RIGHTS = ["disclosure", "preferences", "opt-out"];
      OPTIONAL_CATEGORY_SET = new Set(POLICY_OPTIONAL_CATEGORIES);
      MODEL_SET = new Set(POLICY_RULE_MODELS);
      PROMPT_SET = new Set(POLICY_PROMPTS);
      RIGHT_SET = new Set(POLICY_RIGHTS);
    }
  });

  // node_modules/@inth/sdk/lib/schema/dist/shared/script-sources.model.js
  var script_sources_model_runsAtManifestLevel;
  var init_script_sources_model = __esm({
    "node_modules/@inth/sdk/lib/schema/dist/shared/script-sources.model.js"() {
      "use strict";
      script_sources_model_runsAtManifestLevel = function(manifest, level) {
        const requires = "object" == typeof manifest && null !== manifest ? manifest.requires : void 0;
        return void 0 === requires || Number.isInteger(requires) && requires >= 1 && requires <= level;
      };
    }
  });

  // node_modules/@inth/sdk/lib/schema/dist/shared/iab-storage-keys.js
  var IAB_STORAGE_KEYS;
  var init_iab_storage_keys = __esm({
    "node_modules/@inth/sdk/lib/schema/dist/shared/iab-storage-keys.js"() {
      "use strict";
      IAB_STORAGE_KEYS = { additionalConsent: "addtl_consent", authority: "inth-iab-authority-v1", c15tAuthority: "c15t-iab-authority-v1", tcString: "euconsent-v2" };
    }
  });

  // node_modules/@inth/sdk/lib/schema/dist/shared/tcf-purposes.model.js
  var CONSENT_ONLY_PURPOSES;
  var init_tcf_purposes_model = __esm({
    "node_modules/@inth/sdk/lib/schema/dist/shared/tcf-purposes.model.js"() {
      "use strict";
      CONSENT_ONLY_PURPOSES = [1, 3, 4, 5, 6];
    }
  });

  // node_modules/@inth/sdk/lib/schema/dist/shared/index.js
  var init_shared = __esm({
    "node_modules/@inth/sdk/lib/schema/dist/shared/index.js"() {
      "use strict";
      init_script_sources_model();
      init_iab_storage_keys();
      init_tcf_purposes_model();
      init_policy_rule_invariants();
    }
  });

  // node_modules/@inth/sdk/lib/schema/dist/types.js
  var init_types = __esm({
    "node_modules/@inth/sdk/lib/schema/dist/types.js"() {
      "use strict";
      init_shared();
    }
  });

  // node_modules/@inth/sdk/lib/core/dist/libs/cookie/resolve-cookie-domain.js
  var resolve_cookie_domain_cookieDomainsOf;
  var init_resolve_cookie_domain = __esm({
    "node_modules/@inth/sdk/lib/core/dist/libs/cookie/resolve-cookie-domain.js"() {
      "use strict";
      resolve_cookie_domain_cookieDomainsOf = function(hostname) {
        if (!hostname.includes(".") || /^[\d.]+$/u.test(hostname) || hostname.includes(":")) return [];
        const labels = hostname.split(".");
        return labels.slice(0, -1).map((_, index) => labels.slice(index).join("."));
      };
    }
  });

  // node_modules/@inth/sdk/lib/core/dist/libs/storage-keys.js
  var STORAGE_KEY_V2, OUTBOX_V2_KEY, TEST_OUTBOX_V2_KEY, STORAGE_KEY, C15T_STORAGE_KEY, PENDING_SAVES_STORAGE_KEY, C15T_PENDING_SAVES_STORAGE_KEY, SUBJECT_REASSIGNMENTS_STORAGE_KEY, C15T_SUBJECT_REASSIGNMENTS_STORAGE_KEY, EXPERIMENT_STORAGE_KEY, C15T_EXPERIMENT_STORAGE_KEY, JOURNEY_STORAGE_KEY, C15T_JOURNEY_STORAGE_KEY, OPT_OUT_CONFIRMATION_STORAGE_KEY, storage_keys_familyOf, storage_keys_resolveStorageKeys, storage_keys_storageKeyFamilies, UNSETTLED_OUTBOX_CHECK;
  var init_storage_keys = __esm({
    "node_modules/@inth/sdk/lib/core/dist/libs/storage-keys.js"() {
      "use strict";
      STORAGE_KEY_V2 = "inth";
      OUTBOX_V2_KEY = "inth-outbox-v2";
      TEST_OUTBOX_V2_KEY = "inth-test-outbox-v2";
      STORAGE_KEY = "privacy-consent-storage";
      C15T_STORAGE_KEY = "c15t";
      PENDING_SAVES_STORAGE_KEY = "inth-pending-consent-saves:v1";
      C15T_PENDING_SAVES_STORAGE_KEY = "c15t-v3-pending-consent-saves:v1";
      SUBJECT_REASSIGNMENTS_STORAGE_KEY = "inth-subject-reassignments:v1";
      C15T_SUBJECT_REASSIGNMENTS_STORAGE_KEY = "c15t-v3-subject-reassignments:v1";
      EXPERIMENT_STORAGE_KEY = "inth-experiment-v1";
      C15T_EXPERIMENT_STORAGE_KEY = "c15t-experiment-v1";
      JOURNEY_STORAGE_KEY = "inth-journey-v1";
      C15T_JOURNEY_STORAGE_KEY = "c15t-journey-v1";
      OPT_OUT_CONFIRMATION_STORAGE_KEY = "inth-opt-out-confirmation-v1";
      storage_keys_familyOf = function(consent) {
        return { consent, cookieMiss: `${consent}-cookie-miss`, epoch: `${consent}-epoch`, notice: `${consent}-notice`, noticeCookieMiss: `${consent}-notice-cookie-miss`, noticeSubject: `${consent}-notice-subject`, optOut: `${consent}-opt-out`, optOutCategories: `${consent}-opt-out-categories`, privacy: `${consent}-privacy`, vendors: `${consent}-vendors` };
      };
      storage_keys_resolveStorageKeys = function(config) {
        const consent = config?.storageKey || STORAGE_KEY_V2;
        const legacy = [...consent === STORAGE_KEY_V2 ? [C15T_STORAGE_KEY] : [], ...consent === STORAGE_KEY ? [] : [STORAGE_KEY]];
        return { ...storage_keys_familyOf(consent), legacy: legacy.map(storage_keys_familyOf) };
      };
      storage_keys_storageKeyFamilies = function(keys) {
        const { legacy, ...configured } = keys;
        return [configured, ...legacy];
      };
      UNSETTLED_OUTBOX_CHECK = `function(){try{var s=localStorage,b=${JSON.stringify([OUTBOX_V2_KEY, TEST_OUTBOX_V2_KEY])},i,j,k,v;for(i=0;i<s.length;i++){k=s.key(i);if(k===null)continue;for(j=0;j<b.length;j++){if(k===b[j]||k.indexOf(b[j]+":")===0||k.indexOf(b[j]+"-pending:")===0){v=s.getItem(k);if(v&&/"acts"\\s*:\\s*\\[\\s*\\{/.test(v))return true}}}}catch(e){}return false}`;
    }
  });

  // plugin-runtime-browser.ts
  function isLiveInthGlobal(value) {
    return value != null && !Array.isArray(value);
  }
  function queueInthConfig(config, host) {
    const existing = host.inth;
    if (isLiveInthGlobal(existing)) {
      existing.config(config);
      return;
    }
    const queue = Array.isArray(existing) ? existing : [];
    host.inth = queue;
    queue.push(["config", config]);
  }
  function connectInthGlobal(options) {
    const { host } = options;
    if (options.config) {
      queueInthConfig(options.config, host);
    }
    let disposed = false;
    let pendingOpenDialog = false;
    let activeClient = null;
    let unsubscribeSnapshot = null;
    let unsubscribeInit = null;
    const attachClient = (client) => {
      if (disposed) return;
      unsubscribeSnapshot?.();
      unsubscribeSnapshot = null;
      activeClient = client;
      options.onInit?.(client);
      if (disposed) return;
      if (options.onSnapshot) {
        const listener = options.onSnapshot;
        listener(client.getSnapshot());
        if (disposed) return;
        unsubscribeSnapshot = client.subscribe((snapshot) => {
          if (!disposed) listener(snapshot);
        });
      }
      if (pendingOpenDialog) {
        pendingOpenDialog = false;
        if (client.openDialog) {
          client.openDialog();
        } else if (isLiveInthGlobal(host.inth) && host.inth.openDialog) {
          host.inth.openDialog();
        }
      }
    };
    const existing = host.inth;
    if (isLiveInthGlobal(existing)) {
      if (existing.client) {
        attachClient(existing.client);
      } else {
        unsubscribeInit = existing.onInit((client) => attachClient(client));
      }
    } else {
      const queue = Array.isArray(existing) ? existing : [];
      host.inth = queue;
      queue.push(["onInit", (client) => attachClient(client)]);
    }
    return {
      getClient: () => activeClient,
      openDialog: () => {
        if (disposed) return;
        if (activeClient?.openDialog) {
          activeClient.openDialog();
          return;
        }
        const current = host.inth;
        if (isLiveInthGlobal(current) && current.client) {
          if (current.client.openDialog) {
            current.client.openDialog();
          } else if (current.openDialog) {
            current.openDialog();
          }
          return;
        }
        pendingOpenDialog = true;
      },
      dispose: () => {
        disposed = true;
        pendingOpenDialog = false;
        unsubscribeSnapshot?.();
        unsubscribeSnapshot = null;
        unsubscribeInit?.();
        unsubscribeInit = null;
        activeClient = null;
      }
    };
  }

  // node_modules/@inth/sdk/lib/core/dist/modules/clear-on-revocation/clear-targets.js
  var COOKIE_NAME = /^[!#$%&'*+\-.^_`|~\dA-Za-z]+$/u;
  var COOKIE_DOMAIN = /^\.?[\dA-Za-z.-]+$/u;
  var COOKIE_PATH = /^\/[^;\u0000-\u001f\u007f]*$/u;
  var validPattern = (pattern) => pattern.length > 0 && (!pattern.includes("*") || pattern.length > 1 && pattern.indexOf("*") === pattern.length - 1);
  var matches = (name, pattern) => pattern.endsWith("*") ? name.startsWith(pattern.slice(0, -1)) : name === pattern;
  var cookiePaths = () => {
    const paths = /* @__PURE__ */ new Set(["/"]);
    const { pathname } = window.location;
    for (let index = 1; index <= pathname.length; index += 1) if (index === pathname.length || "/" === pathname[index]) {
      paths.add(pathname.slice(0, index));
      paths.add(`${pathname.slice(0, index)}/`);
    }
    return [...paths].filter((path) => COOKIE_PATH.test(path));
  };
  var cookieDomains = (cookieDomainsOf) => {
    const { hostname } = window.location;
    return COOKIE_DOMAIN.test(hostname) ? ["", ...cookieDomainsOf(hostname)] : [""];
  };
  var visibleCookieNames = () => {
    try {
      return document.cookie.split(";").flatMap((cookie) => {
        const separator = cookie.indexOf("=");
        return separator < 0 ? [] : [cookie.slice(0, separator).trim()];
      });
    } catch {
      return [];
    }
  };
  var validCookieTarget = ({ name, domain, path }) => validPattern(name) && COOKIE_NAME.test(name) && (void 0 === domain || "" === domain || COOKIE_DOMAIN.test(domain)) && (void 0 === path || COOKIE_PATH.test(path));
  var clearCookie = (target, protectedKeys, cookieDomainsOf) => {
    const { name, domain, path, partitioned } = "string" == typeof target ? { name: target } : target;
    if (!validCookieTarget({ domain, name, path })) return;
    const names = name.endsWith("*") ? visibleCookieNames() : [name];
    const domains = void 0 === domain ? cookieDomains(cookieDomainsOf) : [domain];
    const paths = void 0 === path ? cookiePaths() : [path];
    const secure = partitioned || "https:" === window.location.protocol ? "; Secure" : "";
    const partition = partitioned ? "; SameSite=None; Partitioned" : "";
    for (const candidate of new Set(names)) if (!(!COOKIE_NAME.test(candidate) || protectedKeys.has(candidate)) && matches(candidate, name)) for (const candidateDomain of domains) for (const candidatePath of paths) try {
      const domainAttribute = candidateDomain ? `; Domain=${candidateDomain}` : "";
      document.cookie = `${candidate}=; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; Path=${candidatePath}${domainAttribute}${secure}${partition}`;
    } catch {
    }
  };
  var clearStorage = (kind, patterns, protectedKeys) => {
    let storage;
    try {
      storage = window[kind];
    } catch {
      return;
    }
    for (const pattern of patterns) {
      if (!validPattern(pattern)) continue;
      const keys = [];
      if (pattern.endsWith("*")) try {
        for (let index = 0; index < storage.length; index += 1) try {
          const key = storage.key(index);
          if (null !== key && matches(key, pattern)) keys.push(key);
        } catch {
        }
      } catch {
      }
      else keys.push(pattern);
      for (const key of keys) if (!protectedKeys?.has(key)) try {
        storage.removeItem(key);
      } catch {
      }
    }
  };
  var clearTargets = (targets, protectedKeys, protectedSessionKeys, cookieDomainsOf) => {
    for (const cookie of targets.cookies ?? []) clearCookie(cookie, protectedKeys, cookieDomainsOf);
    if (targets.localStorage?.length) clearStorage("localStorage", targets.localStorage, protectedKeys);
    if (targets.sessionStorage?.length) clearStorage("sessionStorage", targets.sessionStorage, protectedSessionKeys);
  };

  // node_modules/@inth/sdk/lib/core/dist/modules/clear-on-revocation/clear.js
  var createClearOnRevocationWith = (options, tools) => {
    if ("u" < typeof window || "u" < typeof document) return { dispose() {
    } };
    const { kernel, config, storageConfig } = options;
    const { gateState } = tools;
    const protectedKeys = /* @__PURE__ */ new Set([...tools.ownedStorageKeys(), ...tools.ownedStorageKeys(storageConfig)]);
    const protectedSessionKeys = new Set(tools.ownedSessionStorageKeys);
    const previous = /* @__PURE__ */ new Map();
    const previousOperations = /* @__PURE__ */ new Map();
    const reconcile = () => {
      const snapshot = kernel.getSnapshot();
      if (snapshot.policyPending || true === snapshot.userConsentPending || snapshot.session?.held === true) return;
      for (const [key, targets] of Object.entries(config.operations ?? {})) {
        const open = snapshot.gates?.get(key)?.open === true;
        const wasOpen = true === previousOperations.get(key);
        previousOperations.set(key, open);
        if (wasOpen && !open) clearTargets(targets, protectedKeys, protectedSessionKeys, tools.cookieDomainsOf);
      }
      const { effectivePermissions } = gateState(snapshot);
      for (const category of tools.optionalConsentCategories) {
        const targets = config[category];
        if (!targets) continue;
        const granted = true === effectivePermissions[category];
        const wasGranted = previous.get(category);
        previous.set(category, granted);
        if (!granted && false !== wasGranted) clearTargets(targets, protectedKeys, protectedSessionKeys, tools.cookieDomainsOf);
      }
    };
    const unsubscribe = kernel.subscribe(reconcile);
    reconcile();
    return { dispose: unsubscribe };
  };

  // node_modules/@inth/sdk/lib/core/dist/modules/clear-on-revocation/tools.js
  init_types();

  // node_modules/@inth/sdk/lib/core/dist/session/legacy-read/types.js
  var OPTIONAL_CONSENT_CATEGORIES = ["functionality", "experience", "analytics", "marketing"];
  var LEGACY_OPT_OUT_CATEGORIES = ["marketing", "analytics"];

  // node_modules/@inth/sdk/lib/core/dist/consent-record/types.js
  var types_policyOptOutCategories = function(policy) {
    const mapped = policy.gpcDenyCategories.length > 0 ? policy.gpcDenyCategories : LEGACY_OPT_OUT_CATEGORIES;
    return OPTIONAL_CONSENT_CATEGORIES.filter((category) => mapped.includes(category) && policy.scope.includes(category)).reverse();
  };
  var types_optOutDecidingCategory = function(policy) {
    return types_policyOptOutCategories(policy)[0] ?? null;
  };

  // node_modules/@inth/sdk/lib/core/dist/modules/clear-on-revocation/tools.js
  init_resolve_cookie_domain();

  // node_modules/@inth/sdk/lib/core/dist/libs/legacy-subject-id.store.js
  init_storage_keys();
  var legacy_subject_id_store_legacySubjectIdKey = function(config) {
    const consent = config?.storageKey || STORAGE_KEY_V2;
    return `${consent === STORAGE_KEY_V2 ? C15T_STORAGE_KEY : consent}-sid`;
  };

  // node_modules/@inth/sdk/lib/core/dist/modules/clear-on-revocation/tools.js
  init_storage_keys();

  // node_modules/@inth/sdk/lib/core/dist/modules/has.js
  init_types();

  // node_modules/@inth/sdk/lib/core/dist/libs/has.js
  var has_validateNonEmptyConditions = function(conditions, conditionType) {
    if (0 === conditions.length) throw new TypeError(`${conditionType} condition cannot be empty`);
  };
  var has_evaluateCategoryCondition = function(category, consents) {
    if (!(category in consents)) throw new Error(`Consent category "${category}" not found in consent state`);
    return consents[category] || false;
  };
  var has_evaluateConditionRecursive = function evaluateConditionRecursive(condition, consents) {
    if ("string" == typeof condition) return has_evaluateCategoryCondition(condition, consents);
    if ("object" == typeof condition && null !== condition) {
      if ("and" in condition) {
        const andConditions = Array.isArray(condition.and) ? condition.and : [condition.and];
        has_validateNonEmptyConditions(andConditions, "AND");
        return andConditions.every((subCondition) => evaluateConditionRecursive(subCondition, consents));
      }
      if ("or" in condition) {
        const orConditions = Array.isArray(condition.or) ? condition.or : [condition.or];
        has_validateNonEmptyConditions(orConditions, "OR");
        return orConditions.some((subCondition) => evaluateConditionRecursive(subCondition, consents));
      }
      if ("not" in condition) return !evaluateConditionRecursive(condition.not, consents);
    }
    throw new TypeError(`Invalid condition structure: ${JSON.stringify(condition)}`);
  };
  var has_has = function(condition, permissions) {
    return has_evaluateConditionRecursive(condition, permissions);
  };
  var has_extractConsentNamesFromCondition = function(condition) {
    const categories = /* @__PURE__ */ new Set();
    const recurse = function recurse2(cond) {
      if ("string" == typeof cond) return void categories.add(cond);
      if ("object" == typeof cond && null !== cond) {
        if ("and" in cond) {
          const conditions = Array.isArray(cond.and) ? cond.and : [cond.and];
          conditions.forEach(recurse2);
        } else if ("or" in cond) {
          const conditions = Array.isArray(cond.or) ? cond.or : [cond.or];
          conditions.forEach(recurse2);
        } else if ("not" in cond) recurse2(cond.not);
      }
    };
    recurse(condition);
    return Array.from(categories);
  };

  // node_modules/@inth/sdk/lib/core/dist/consent-record/decision-authority.js
  var decision_authority_isChoiceBasisCompatible = function(basis, policy) {
    if ("choice-v1" === basis.kind) return basis.fingerprint === policy.choice.fingerprint;
    if (void 0 === basis.materialFingerprint || null === policy.legacyMaterialFingerprint) return true;
    return basis.materialFingerprint === policy.legacyMaterialFingerprint;
  };
  var decision_authority_isBasisCompatible = function(decision, policy) {
    return decision_authority_isChoiceBasisCompatible(decision.basis, policy);
  };
  var decision_authority_decisionExpiry = function(decision, policy) {
    if (void 0 !== decision.expiresAt) return decision.expiresAt;
    return null === policy.choice.maxAgeMs ? null : decision.confirmedAt + policy.choice.maxAgeMs;
  };
  var decision_authority_decisionAuthority = function(decision, policy, now) {
    if (!decision) return { authority: "absent", expiresAt: null };
    if (!decision_authority_isBasisCompatible(decision, policy)) return { authority: "policy-changed", expiresAt: null };
    const expiresAt = decision_authority_decisionExpiry(decision, policy);
    if (null !== expiresAt && now >= expiresAt) return { authority: "expired", expiresAt };
    return { authority: "valid", expiresAt };
  };

  // node_modules/@inth/sdk/lib/core/dist/consent-record/opt-out-rules.model.js
  var opt_out_rules_model_optOutDenyCategories = function(policy, optOut) {
    if (!optOut) return types_policyOptOutCategories(policy);
    const mapped = policy.gpcDenyCategories.length > 0 ? policy.gpcDenyCategories : LEGACY_OPT_OUT_CATEGORIES;
    return types_policyOptOutCategories({ gpcDenyCategories: [...mapped, ...optOut.categories ?? LEGACY_OPT_OUT_CATEGORIES], scope: policy.scope });
  };

  // node_modules/@inth/sdk/lib/core/dist/consent-record/evaluate.js
  var evaluate_defaultPermission = function(policy, inScope) {
    if (!inScope) return "permissive" === policy.scopeMode;
    return "opt-out" === policy.model || "none" === policy.model;
  };
  var evaluate_collectRestrictions = function(category, decision, authority, inScope, input) {
    const restrictions = [];
    if (decision?.value === false) restrictions.push("explicit-denial");
    if (!inScope && "strict" === input.policy.scopeMode) restrictions.push("strict-scope");
    if (true === input.gpc && input.policy.gpcDenyCategories.includes(category)) restrictions.push("gpc");
    if (input.optOut && opt_out_rules_model_optOutDenyCategories(input.policy, input.optOut).includes(category)) {
      const deciding = types_optOutDecidingCategory(input.policy);
      const decidingValue = null === deciding ? void 0 : input.choice?.categories[deciding]?.value;
      const explicitGrantStands = null !== deciding && category !== deciding && decision?.value === true && "valid" === authority && (false === decidingValue || void 0 === decidingValue && decision.confirmedAt > input.optOut.recordedAt);
      if (!explicitGrantStands) restrictions.push("opt-out");
    }
    return restrictions;
  };
  var evaluate_evaluateCategory = function(category, input) {
    const { policy } = input;
    const decision = input.choice?.categories[category];
    const inScope = policy.scope.includes(category);
    const { authority, expiresAt } = decision_authority_decisionAuthority(decision, policy, input.now);
    const restrictions = evaluate_collectRestrictions(category, decision, authority, inScope, input);
    let permitted = evaluate_defaultPermission(policy, inScope);
    let source = "default";
    if (inScope && decision?.value === true && "valid" === authority) {
      permitted = true;
      source = "grant";
    }
    if (restrictions.length > 0) {
      permitted = false;
      source = "restricted";
    }
    return { authority, expiresAt, inScope, permitted, restrictions, source };
  };
  var evaluate_requirement = function(kind, reason) {
    return { kind, reason };
  };
  var evaluate_hasChoiceRefusal = function(policy, categories) {
    return policy.choiceScope.some((category) => categories[category].restrictions.length > 0);
  };
  var evaluate_acknowledgementExpiry = function(acknowledgement, policy) {
    return null === policy.choice.maxAgeMs ? null : acknowledgement.dismissedAt + policy.choice.maxAgeMs;
  };
  var evaluate_choiceAcknowledgedUntil = function(input) {
    const { policy } = input;
    const dismissal = input.noticeDismissal;
    if (!dismissal || dismissal.fingerprint !== policy.choice.fingerprint) return;
    const expiresAt = evaluate_acknowledgementExpiry(dismissal, policy);
    return null === expiresAt || input.now < expiresAt ? expiresAt : void 0;
  };
  var evaluate_rightsAcknowledgedUntil = function(input) {
    const until = evaluate_choiceAcknowledgedUntil(input);
    const dismissal = input.noticeDismissal;
    if (void 0 === until || !dismissal) return;
    const { policy } = input;
    const decisions = input.choice?.categories;
    return policy.choiceScope.some((category) => {
      const decision = decisions?.[category];
      return void 0 !== decision && decision.confirmedAt === dismissal.dismissedAt && decision_authority_isBasisCompatible(decision, policy);
    }) ? until : void 0;
  };
  var evaluate_acknowledgedUntil = function(input, categories) {
    const expiries = [];
    const acknowledged = evaluate_choiceAcknowledgedUntil(input);
    if (void 0 !== acknowledged) expiries.push(acknowledged);
    for (const category of OPTIONAL_CONSENT_CATEGORIES) {
      const evaluation = categories[category];
      if ("valid" === evaluation.authority) expiries.push(evaluation.expiresAt);
    }
    if (0 === expiries.length) return;
    return expiries.includes(null) ? null : Math.max(...expiries);
  };
  var evaluate_deriveAcknowledgementRequirement = function(input, categories) {
    if (void 0 !== evaluate_acknowledgedUntil(input, categories)) return { kind: "none" };
    const { policy } = input;
    const dismissal = input.noticeDismissal;
    const authorities = OPTIONAL_CONSENT_CATEGORIES.map((category) => categories[category].authority);
    if (dismissal && dismissal.fingerprint === policy.choice.fingerprint || authorities.includes("expired")) return evaluate_requirement("choice", "expired");
    if (dismissal || authorities.includes("policy-changed")) return evaluate_requirement("choice", "policy-changed");
    return evaluate_requirement("choice", "missing");
  };
  var evaluate_deriveChoiceRequirement = function(input, categories) {
    const { policy } = input;
    const { choiceScope } = policy;
    if (0 === choiceScope.length) return evaluate_deriveAcknowledgementRequirement(input, categories);
    if (evaluate_hasChoiceRefusal(policy, categories) || void 0 !== evaluate_rightsAcknowledgedUntil(input)) return { kind: "none" };
    const decisions = input.choice?.categories;
    if (!decisions || 0 === Object.keys(decisions).length) return evaluate_requirement("choice", "missing");
    let missing = false;
    let expired = false;
    for (const category of choiceScope) {
      const decision = decisions[category];
      const { authority } = categories[category];
      if ("policy-changed" === authority) return evaluate_requirement("choice", "policy-changed");
      if (decision) {
        if (decision.value && "expired" === authority) expired = true;
      } else missing = true;
    }
    if (missing) return evaluate_requirement("choice", "missing");
    if (expired) return evaluate_requirement("choice", "expired");
    return { kind: "none" };
  };
  var evaluate_noticeExpiry = function(dismissal, policy) {
    return null === policy.notice.maxAgeMs ? null : dismissal.dismissedAt + policy.notice.maxAgeMs;
  };
  var evaluate_deriveNoticeRequirement = function(input) {
    const dismissal = input.noticeDismissal;
    if (!dismissal) return evaluate_requirement("notice", "missing");
    if (dismissal.fingerprint !== input.policy.notice.fingerprint) return evaluate_requirement("notice", "policy-changed");
    const expiresAt = evaluate_noticeExpiry(dismissal, input.policy);
    if (null !== expiresAt && input.now >= expiresAt) return evaluate_requirement("notice", "expired");
    return { kind: "none" };
  };
  var evaluate_derivePromptRequirement = function(input, categories) {
    switch (input.policy.prompt) {
      case "choice":
        return evaluate_deriveChoiceRequirement(input, categories);
      case "notice":
        return evaluate_deriveNoticeRequirement(input);
      default:
        return { kind: "none" };
    }
  };
  var evaluate_acknowledgementDeadline = function(input, categories, promptRequirement) {
    const { policy } = input;
    if ("choice" !== policy.prompt || "none" !== promptRequirement.kind) return [];
    const until = policy.choiceScope.length > 0 ? evaluate_rightsAcknowledgedUntil(input) : evaluate_acknowledgedUntil(input, categories);
    return "number" == typeof until ? [until] : [];
  };
  var evaluate_grantExpiryChangesPermission = function(policy, category, optOutDenied, evaluation) {
    return 0 === evaluation.restrictions.length && (!evaluate_defaultPermission(policy, true) || optOutDenied.includes(category));
  };
  var evaluate_deriveNextDeadline = function(input, categories, promptRequirement) {
    const { policy } = input;
    const candidates = [];
    const { choiceScope } = policy;
    const choicePromptCanChange = "choice" === policy.prompt && "none" === promptRequirement.kind && !evaluate_hasChoiceRefusal(policy, categories);
    const optOutDenied = input.optOut ? opt_out_rules_model_optOutDenyCategories(policy, input.optOut) : [];
    for (const category of policy.scope) {
      const evaluation = categories[category];
      const decision = input.choice?.categories[category];
      if (decision?.value === true && "valid" === evaluation.authority && null !== evaluation.expiresAt && (evaluate_grantExpiryChangesPermission(policy, category, optOutDenied, evaluation) || choicePromptCanChange && choiceScope.includes(category))) candidates.push(evaluation.expiresAt);
    }
    candidates.push(...evaluate_acknowledgementDeadline(input, categories, promptRequirement));
    const dismissal = input.noticeDismissal;
    if ("notice" === policy.prompt && dismissal && dismissal.fingerprint === policy.notice.fingerprint) {
      const expiresAt = evaluate_noticeExpiry(dismissal, policy);
      if (null !== expiresAt && expiresAt > input.now) candidates.push(expiresAt);
    }
    const future = candidates.filter((candidate) => candidate > input.now);
    return 0 === future.length ? null : Math.min(...future);
  };
  var evaluate_evaluateConsentRecord = function(input) {
    const categories = {};
    const permissions = { necessary: true };
    const restrictions = {};
    for (const category of OPTIONAL_CONSENT_CATEGORIES) {
      const evaluation = evaluate_evaluateCategory(category, input);
      categories[category] = evaluation;
      permissions[category] = evaluation.permitted;
      if (evaluation.restrictions.length > 0) restrictions[category] = evaluation.restrictions;
    }
    const promptRequirement = evaluate_derivePromptRequirement(input, categories);
    return { categories, nextDeadline: evaluate_deriveNextDeadline(input, categories, promptRequirement), permissions, promptRequirement, restrictions };
  };

  // node_modules/@inth/sdk/lib/schema/dist/canonical-order.js
  init_canonical_order();

  // node_modules/@inth/sdk/lib/core/dist/modules/script-loader/legacy-category.js
  var legacy_category_legacyCategoryOf = function(script) {
    return script.category ?? script.purpose;
  };

  // node_modules/@inth/sdk/lib/core/dist/libs/vendors.js
  var KNOWN_PURPOSES = /* @__PURE__ */ new Set(["necessary", "functionality", "experience", "analytics", "marketing"]);
  var CONTRACT_TWO_ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,63}$/u;
  var ownerCategoryOf = (owner) => {
    if (void 0 !== owner.category) return "string" != typeof owner.category || KNOWN_PURPOSES.has(owner.category) ? owner.category : void 0;
    return "string" == typeof owner.purpose && KNOWN_PURPOSES.has(owner.purpose) ? owner.purpose : void 0;
  };
  var serviceDeclaredIds = /* @__PURE__ */ new WeakMap();
  var categorisedOwners = (owners = []) => owners.flatMap((owner) => {
    const category = ownerCategoryOf(owner);
    return void 0 === category ? [] : [{ ...owner, category }];
  });
  var SOURCE_RANK = { config: 0, manifest: 1, script: 2 };
  var VENDOR_ID_PATTERN = /^[a-z0-9][a-z0-9._-]{0,63}$/u;
  var invalidSlugWarning = (id) => `[inth] Vendor id "${id}" is not a lowercase slug of up to 64 characters (letters, digits, ".", "_" and "-"). It is ignored: anything it names is gated by its category only.`;
  var vendors_isValidVendorId = function(value) {
    return VENDOR_ID_PATTERN.test(value);
  };
  var vendors_isPresentable = function(vendor) {
    return "string" == typeof vendor.name && vendor.name.length > 0 && "string" == typeof vendor.privacyPolicyUrl && vendor.privacyPolicyUrl.length > 0;
  };
  var vendors_onlyNecessary = function(category) {
    const names = has_extractConsentNamesFromCondition(category);
    return names.length > 0 && names.every((name) => "necessary" === name);
  };
  var vendors_copyCategory = function(category) {
    return "string" == typeof category ? category : JSON.parse(JSON.stringify(category));
  };
  var vendors_copyDetails = function(details) {
    const copy = { name: details.name, privacyPolicyUrl: details.privacyPolicyUrl };
    if (void 0 !== details.description) copy.description = details.description;
    if (void 0 !== details.homepageUrl) copy.homepageUrl = details.homepageUrl;
    if (void 0 !== details.legalName) copy.legalName = details.legalName;
    return copy;
  };
  var vendors_detailsOf = function(vendor) {
    if (!vendor.presentable || void 0 === vendor.name || void 0 === vendor.privacyPolicyUrl) return;
    return vendors_copyDetails({ description: vendor.description, homepageUrl: vendor.homepageUrl, legalName: vendor.legalName, name: vendor.name, privacyPolicyUrl: vendor.privacyPolicyUrl });
  };
  var vendors_toResolved = function(vendor, source) {
    return { ...vendor, category: vendors_copyCategory(vendor.category), disabled: vendors_onlyNecessary(vendor.category) ? true : vendor.disabled, presentable: vendors_isPresentable(vendor), source };
  };
  var vendors_sameVendor = function(left, right) {
    return left.source === right.source && left.name === right.name && left.privacyPolicyUrl === right.privacyPolicyUrl && left.description === right.description && left.legalName === right.legalName && left.homepageUrl === right.homepageUrl && left.disabled === right.disabled && JSON.stringify(left.category) === JSON.stringify(right.category) && JSON.stringify(left.ownerCategory) === JSON.stringify(right.ownerCategory) && JSON.stringify(left.ownerDetails) === JSON.stringify(right.ownerDetails) && JSON.stringify(left.shadowed) === JSON.stringify(right.shadowed);
  };
  var vendors_scriptEntry = function(id, category, details) {
    const entry = { category, disabled: vendors_onlyNecessary(category) || void 0, id, presentable: false, source: "script" };
    if (details) {
      Object.assign(entry, vendors_copyDetails(details));
      entry.presentable = vendors_isPresentable(details);
    }
    return entry;
  };
  var vendors_withOwners = function withOwners(vendor, ownerCategory, ownerDetails) {
    if ("script" === vendor.source) return vendors_scriptEntry(vendor.id, ownerCategory, ownerDetails);
    const { ownerDetails: _previous, ...rest } = vendor;
    const next = { ...rest, ownerCategory };
    if (ownerDetails) next.ownerDetails = vendors_copyDetails(ownerDetails);
    if (next.shadowed) next.shadowed = withOwners(next.shadowed, ownerCategory, ownerDetails);
    return next;
  };
  var vendors_ownerCondition = function(categories) {
    return 1 === categories.length && void 0 !== categories[0] ? categories[0] : { or: [...categories] };
  };
  var vendors_mergeEntry = function(existing, incoming) {
    if (SOURCE_RANK[incoming.source] > SOURCE_RANK[existing.source]) {
      const shadowable = "config" === existing.source && "manifest" === incoming.source;
      if (!shadowable) return existing;
      const shadowed = existing.ownerCategory ? vendors_withOwners(incoming, existing.ownerCategory) : incoming;
      if (existing.shadowed && vendors_sameVendor(existing.shadowed, shadowed)) return existing;
      return { ...existing, shadowed };
    }
    const next = { ...incoming };
    if (existing.source === incoming.source) next.shadowed ?? (next.shadowed = existing.shadowed);
    else if ("script" === existing.source) {
      if (void 0 === next.ownerCategory) {
        next.ownerCategory = existing.category;
        const details = vendors_detailsOf(existing);
        if (details) next.ownerDetails = details;
      }
    } else next.shadowed ?? (next.shadowed = existing);
    return vendors_sameVendor(existing, next) ? existing : next;
  };
  var vendors_resolveVendors = function(input) {
    const byId = /* @__PURE__ */ new Map();
    for (const vendor of input.existing ?? []) byId.set(vendor.id, vendor);
    const place = (candidate) => {
      const existing = byId.get(candidate.id);
      byId.set(candidate.id, existing ? vendors_mergeEntry(existing, candidate) : candidate);
    };
    const declare = (vendor, source) => {
      if (!vendors_isValidVendorId(vendor.id)) return void input.onWarn?.(invalidSlugWarning(vendor.id));
      place(vendors_toResolved(vendor, source));
    };
    for (const vendor of input.config ?? []) declare(vendor, "config");
    for (const vendor of input.manifest ?? []) declare(vendor, "manifest");
    const ownerCategories = /* @__PURE__ */ new Map();
    const ownerDetails = /* @__PURE__ */ new Map();
    for (const owner of categorisedOwners(input.owners)) {
      if (!owner.vendor) continue;
      if (!vendors_isValidVendorId(owner.vendor)) {
        input.onWarn?.(invalidSlugWarning(owner.vendor));
        continue;
      }
      const list = ownerCategories.get(owner.vendor) ?? [];
      list.push(vendors_copyCategory(owner.category));
      ownerCategories.set(owner.vendor, list);
      if (owner.vendorDetails && vendors_isPresentable(owner.vendorDetails) && !ownerDetails.has(owner.vendor)) ownerDetails.set(owner.vendor, owner.vendorDetails);
    }
    for (const [id, categories] of ownerCategories) {
      const existing = byId.get(id);
      const details = ownerDetails.get(id);
      if (existing) {
        byId.set(id, vendors_withOwners(existing, vendors_ownerCondition(categories), details));
        continue;
      }
      const category = vendors_ownerCondition(categories);
      byId.set(id, vendors_scriptEntry(id, category, details));
      if (!details) input.onWarn?.(`[inth] Vendor "${id}" is referenced by a script or rule but has no declaration with a name and privacy policy URL. It gates loading but is hidden from the preference surface until declared in \`vendors\`.`);
    }
    return [...byId.values()].sort((left, right) => canonical_order_compareCanonical(left.id, right.id));
  };
  var registries = /* @__PURE__ */ new WeakMap();
  var vendors_withoutOwnerConditions = function(vendor) {
    if ("script" === vendor.source) return null;
    const { ownerCategory: _own, ownerDetails: _ownDetails, ...rest } = vendor;
    const next = rest;
    if (next.shadowed) {
      const { ownerCategory: _shadowOwn, ownerDetails: _shadowDetails, ...shadow } = next.shadowed;
      next.shadowed = shadow;
    }
    return next;
  };
  var resolveOwnerDeclarations = (existing, union, before) => {
    const named = new Set([...union, ...before].flatMap((owner) => owner.vendor ? [owner.vendor] : []));
    if (0 === named.size) return existing;
    const stripped = existing.flatMap((vendor) => {
      if (!named.has(vendor.id)) return [vendor];
      const bare = vendors_withoutOwnerConditions(vendor);
      return bare ? [bare] : [];
    });
    return vendors_resolveVendors({ existing: stripped, owners: union });
  };
  var withoutOwnedVendors = (kernel, source) => {
    const registry = registries.get(kernel);
    return resolveOwnerDeclarations(kernel.getSnapshot().vendors?.declared ?? [], [...registry ?? []].flatMap(([id, owners]) => id === source ? [] : owners), registry?.get(source) ?? []);
  };
  var contractTwoOwnerKey = (owner) => {
    let kind;
    let name;
    if (void 0 === owner.service) {
      if (void 0 === owner.vendor) return null;
      kind = "vendor";
      name = owner.vendor;
    } else {
      kind = "service";
      name = owner.service;
    }
    if (!CONTRACT_TWO_ID_PATTERN.test(name)) return null;
    const { operation } = owner;
    if (void 0 !== operation && !CONTRACT_TWO_ID_PATTERN.test(operation)) return null;
    return { id: void 0 === operation ? name : `${name}/${operation}`, kind };
  };
  var vendors_declareContractTwoOwners = function(kernel, registry, owners, source) {
    const own = owners.filter((owner) => null !== contractTwoOwnerKey(owner) && void 0 !== ownerCategoryOf(owner));
    if (void 0 !== source) if (own.length > 0) registry.set(source, own);
    else registry.delete(source);
    const byId = /* @__PURE__ */ new Map();
    const allOwners = void 0 === source ? [...[...registry.values()].flat(), ...own] : [...registry.values()].flat();
    for (const owner of allOwners) {
      const identity = contractTwoOwnerKey(owner);
      const category = ownerCategoryOf(owner);
      if (null === identity || void 0 === category) continue;
      const group = byId.get(identity.id) ?? { categories: [], hasVendor: false, seenCategories: /* @__PURE__ */ new Set() };
      if ("vendor" === identity.kind) group.hasVendor = true;
      if (owner.vendorDetails && vendors_isPresentable(owner.vendorDetails) && void 0 === group.details) group.details = owner.vendorDetails;
      const serialized = JSON.stringify(category);
      if (!group.seenCategories.has(serialized)) {
        group.seenCategories.add(serialized);
        group.categories.push(vendors_copyCategory(category));
      }
      byId.set(identity.id, group);
    }
    const serviceIds = /* @__PURE__ */ new Set();
    const declared = [];
    for (const [id, group] of [...byId.entries()].sort(([left], [right]) => canonical_order_compareCanonical(left, right))) {
      if (!group.hasVendor) serviceIds.add(id);
      declared.push(vendors_scriptEntry(id, vendors_ownerCondition(group.categories), group.details));
    }
    serviceDeclaredIds.set(declared, serviceIds);
    kernel.set.vendors({ declared }, { replaceSource: "script" });
  };
  var vendors_declareOwnedVendors = function(kernel, owners, source) {
    let registry = registries.get(kernel);
    if (!registry) {
      registry = /* @__PURE__ */ new Map();
      registries.set(kernel, registry);
    }
    if (2 === kernel.getSnapshot().contract) return void vendors_declareContractTwoOwners(kernel, registry, owners, source);
    const own = owners.filter((owner) => owner.vendor && void 0 !== ownerCategoryOf(owner));
    const before = void 0 === source ? [] : registry.get(source) ?? [];
    if (void 0 !== source) if (own.length > 0) registry.set(source, own);
    else registry.delete(source);
    const seen = /* @__PURE__ */ new Set();
    const union = [];
    for (const owner of [...[...registry.values()].flat(), ...own]) {
      const key = `${owner.vendor}\0${JSON.stringify(ownerCategoryOf(owner))}\0${JSON.stringify(owner.vendorDetails ?? null)}`;
      if (!seen.has(key)) {
        seen.add(key);
        union.push(owner);
      }
    }
    const existing = kernel.getSnapshot().vendors?.declared ?? [];
    const declared = resolveOwnerDeclarations(existing, union, before);
    if (declared === existing) return;
    kernel.set.vendors({ declared }, { replaceSource: "script" });
  };
  var vendors_forgetOwnedVendors = function(kernel, source) {
    if (registries.get(kernel)?.has(source)) vendors_declareOwnedVendors(kernel, [], source);
  };
  var vendorAxisActive = (snapshot) => "iab" !== snapshot.model;

  // node_modules/@inth/sdk/lib/core/dist/modules/vendor-denial.js
  var vendor_denial_toggleableVendorIds = function(snapshot) {
    const ids = /* @__PURE__ */ new Set();
    for (const vendor of snapshot.vendors?.declared ?? []) if (true !== vendor.disabled) ids.add(vendor.id);
    return ids;
  };
  var vendor_denial_deniedVendorIds = function(snapshot) {
    const denied = snapshot.vendorChoice?.denied;
    if (!denied || 0 === denied.length) return null;
    const toggleable = vendor_denial_toggleableVendorIds(snapshot);
    const ids = /* @__PURE__ */ new Set();
    for (const id of denied) if (toggleable.has(id)) ids.add(id);
    return ids.size > 0 ? ids : null;
  };
  var vendor_denial_isVendorDenied = function(snapshot, vendor) {
    return vendor_denial_deniedVendorIds(snapshot)?.has(vendor) ?? false;
  };

  // node_modules/@inth/sdk/lib/core/dist/modules/category-gate.js
  var category_gate_getEffectiveGateState = function(snapshot, now = Date.now()) {
    if (2 === snapshot.contract || snapshot.userConsentPending && !snapshot.externalPermissions || null === snapshot.nextDeadline || now < snapshot.nextDeadline) return snapshot;
    const evaluation = evaluate_evaluateConsentRecord({ choice: snapshot.explicitChoice, gpc: snapshot.privacySignals.gpc.active, noticeDismissal: snapshot.noticeDismissal, now, optOut: snapshot.optOut, policy: snapshot.evaluationPolicy });
    return { effectivePermissions: evaluation.permissions, restrictions: evaluation.restrictions };
  };
  var category_gate_evaluateCategoryGate = function(target, snapshot, now = Date.now()) {
    const allowed = has_has(target.category, category_gate_getEffectiveGateState(snapshot, now).effectivePermissions);
    if (!allowed || void 0 === target.vendor || !vendorAxisActive(snapshot)) return allowed;
    return !vendor_denial_isVendorDenied(snapshot, target.vendor);
  };

  // node_modules/@inth/sdk/lib/core/dist/modules/has.js
  var has_registeredVendorId = function(vendorId2) {
    const id = Number(vendorId2);
    return Number.isSafeInteger(id) && id > 0 && String(id) === String(vendorId2) ? id : null;
  };
  var has_restrictLegalBases = function(target, restrictions, declaration) {
    const consent = [...target.iabPurposes ?? []];
    const legitimateInterest = [...target.iabLegIntPurposes ?? []];
    const vendorId2 = has_registeredVendorId(target.vendorId);
    if (null === vendorId2 || !restrictions?.length) return { consent, legitimateInterest };
    const typeFor = (purposeId) => {
      let type;
      for (const restriction of restrictions) if (restriction.purposeId === purposeId && restriction.vendorIds.includes(vendorId2)) type = void 0 === type || type === restriction.restrictionType ? restriction.restrictionType : 0;
      return type;
    };
    const flexible = (purposeId) => declaration?.flexiblePurposes?.includes(purposeId) === true;
    const bases = { consent: [], legitimateInterest: [] };
    for (const purposeId of consent) {
      const type = typeFor(purposeId);
      if (0 === type) return null;
      if (2 === type) {
        if (!flexible(purposeId) || CONSENT_ONLY_PURPOSES.includes(purposeId)) return null;
        bases.legitimateInterest.push(purposeId);
      } else bases.consent.push(purposeId);
    }
    for (const purposeId of legitimateInterest) {
      const type = typeFor(purposeId);
      if (0 === type) return null;
      if (1 === type) {
        if (!flexible(purposeId)) return null;
        bases.consent.push(purposeId);
      } else bases.legitimateInterest.push(purposeId);
    }
    return bases;
  };
  var has_usesOnlyLegitimateInterest = function(target, restrictions, declaration) {
    const bases = has_restrictLegalBases(target, restrictions, declaration);
    return null !== bases && 0 === bases.consent.length && bases.legitimateInterest.length > 0 && !target.iabSpecialFeatures?.length;
  };
  var has_hasIABConsent = function(target, iab, declaration) {
    const bases = has_restrictLegalBases(target, iab.publisherRestrictions, declaration);
    if (!bases) return false;
    if (void 0 !== target.vendorId) {
      const key = String(target.vendorId);
      const needsLI = bases.legitimateInterest.length > 0;
      const needsConsent = !needsLI || bases.consent.length > 0;
      if (needsLI && (!Object.hasOwn(iab.vendorLegitimateInterests, key) || true !== iab.vendorLegitimateInterests[key])) return false;
      if (needsConsent && (!Object.hasOwn(iab.vendorConsents, key) || true !== iab.vendorConsents[key])) return false;
    }
    return bases.consent.every((id) => Object.hasOwn(iab.purposeConsents, id) && true === iab.purposeConsents[id]) && bases.legitimateInterest.every((id) => Object.hasOwn(iab.purposeLegitimateInterests, id) && true === iab.purposeLegitimateInterests[id]) && (target.iabSpecialFeatures ?? []).every((id) => Object.hasOwn(iab.specialFeatureOptIns, id) && true === iab.specialFeatureOptIns[id]);
  };
  var has_vendorDeclaration = function(snapshot, vendorId2) {
    const vendors = snapshot.iab?.gvl?.vendors;
    const key = String(vendorId2);
    return void 0 !== vendorId2 && vendors && Object.hasOwn(vendors, key) ? vendors[key] : void 0;
  };
  var has_hasCurrentIABAuthority = function(snapshot, now) {
    const { iab } = snapshot;
    const authority = iab?.authority;
    if (!iab?.enabled || !authority || "matched" !== snapshot.resolution.status || authority.choiceFingerprint !== snapshot.evaluationPolicy.choice.fingerprint || !authority.tcString || !Number.isSafeInteger(authority.confirmedAt) || !Number.isSafeInteger(authority.expiresAt) || authority.confirmedAt < 0 || authority.confirmedAt > now || authority.expiresAt <= now || authority.expiresAt <= authority.confirmedAt) return false;
    return true;
  };
  var has_evaluateConsent = function(input, snapshot, now = Date.now()) {
    const resolvedCategory = input.category ?? input.purpose;
    if (void 0 === resolvedCategory) return false;
    const target = { ...input, category: resolvedCategory };
    const hasIABFields = void 0 !== target.vendorId || target.iabPurposes?.length || target.iabLegIntPurposes?.length || target.iabSpecialFeatures?.length;
    if (hasIABFields) {
      if ("iab" !== snapshot.model) return false;
      const { iab } = snapshot;
      const authority = iab?.authority;
      if (!authority || !has_hasCurrentIABAuthority(snapshot, now)) return false;
      const effective = category_gate_getEffectiveGateState(snapshot, now);
      const declaration = has_vendorDeclaration(snapshot, target.vendorId);
      const ignoreRefusal = has_usesOnlyLegitimateInterest(target, authority.publisherRestrictions, declaration);
      for (const category of has_extractConsentNamesFromCondition(target.category)) if ("necessary" !== category && effective.restrictions[category]?.some((reason) => !(ignoreRefusal && "explicit-denial" === reason))) return false;
      return has_hasIABConsent(target, authority, declaration);
    }
    return category_gate_evaluateCategoryGate(target, snapshot, now);
  };

  // node_modules/@inth/sdk/lib/core/dist/modules/clear-on-revocation/tools.js
  var tools_ownedStorageKeys = function(config) {
    return [...storage_keys_storageKeyFamilies(storage_keys_resolveStorageKeys(config)).flatMap((family) => Object.values(family)), legacy_subject_id_store_legacySubjectIdKey(config), PENDING_SAVES_STORAGE_KEY, C15T_PENDING_SAVES_STORAGE_KEY, SUBJECT_REASSIGNMENTS_STORAGE_KEY, C15T_SUBJECT_REASSIGNMENTS_STORAGE_KEY, EXPERIMENT_STORAGE_KEY, C15T_EXPERIMENT_STORAGE_KEY, ...Object.values(IAB_STORAGE_KEYS)];
  };
  var clearOnRevocationTools = { cookieDomainsOf: resolve_cookie_domain_cookieDomainsOf, gateState: category_gate_getEffectiveGateState, optionalConsentCategories: OPTIONAL_CONSENT_CATEGORIES, ownedSessionStorageKeys: [JOURNEY_STORAGE_KEY, C15T_JOURNEY_STORAGE_KEY, OPT_OUT_CONFIRMATION_STORAGE_KEY], ownedStorageKeys: tools_ownedStorageKeys };

  // node_modules/@inth/sdk/lib/core/dist/modules/clear-on-revocation/index.js
  var createClearOnRevocation = (options) => createClearOnRevocationWith(options, clearOnRevocationTools);

  // node_modules/@inth/sdk/lib/core/dist/modules/script-loader/create-debug-emitter.js
  var create_debug_emitter_createDebugEmitter = function(options) {
    const { onDebug, dispatch } = options;
    return function emit(event) {
      if (onDebug) try {
        onDebug(event);
      } catch {
      }
      dispatch?.(event);
    };
  };

  // node_modules/@inth/sdk/lib/core/dist/modules/script-loader/diagnostics.js
  var registries2 = /* @__PURE__ */ new WeakMap();
  var nextLoaderId = 0;
  var registryFor = (kernel) => {
    let registry = registries2.get(kernel);
    if (!registry) {
      registry = { listeners: /* @__PURE__ */ new Set(), loaders: /* @__PURE__ */ new Map() };
      registries2.set(kernel, registry);
    }
    return registry;
  };
  var registerScriptDiagnostics = (kernel, read) => {
    const registry = registryFor(kernel);
    nextLoaderId += 1;
    const loaderId = nextLoaderId;
    const notify = (event) => {
      for (const listener of registry.listeners) try {
        listener(event);
      } catch {
      }
    };
    registry.loaders.set(loaderId, () => read(loaderId));
    notify();
    return { dispose() {
      registry.loaders.delete(loaderId);
      notify();
    }, notify };
  };

  // node_modules/@inth/sdk/lib/core/dist/modules/script-loader/is-callback-only.js
  var isCallbackOnly = (script) => {
    const { callbackOnly } = script;
    return "function" == typeof callbackOnly ? true === callbackOnly() : true === callbackOnly;
  };

  // node_modules/@inth/sdk/lib/core/dist/modules/script-loader/script-callbacks.model.js
  var script_callbacks_model_buildCallbackInfo = function(tools, script, snapshot, hasConsent, elementId, element, error) {
    const info = { consents: tools.gateState(snapshot).effectivePermissions, element, elementId, error, hasConsent, id: script.id };
    if (tools.registration) Object.defineProperty(info, "registration", { value: tools.registration });
    const getCurrentConsent = tools.getConsentReader?.(script);
    if (getCurrentConsent) Object.defineProperty(info, "getCurrentConsent", { value: getCurrentConsent });
    const reportLoadError = tools.getLoadErrorReporter?.(script);
    if (reportLoadError) Object.defineProperty(info, "reportLoadError", { value: reportLoadError });
    if (tools.isReplacing?.(script)) Object.defineProperty(info, "replacing", { value: true });
    if (script.src) {
      const { crossorigin, integrity } = script.attributes ?? {};
      info.source = { src: script.src };
      if (integrity) info.source.integrity = integrity;
      if (crossorigin) info.source.crossorigin = crossorigin;
    }
    if (2 === snapshot.contract) {
      const gate = tools.contractTwo()?.script(script, snapshot);
      info.gate = gate?.gate ?? null;
      info.operation = gate?.operation ?? null;
      const refused = script.service ?? script.vendor;
      if (gate?.refused && void 0 !== refused) info.vendor = { granted: false, id: refused };
    } else if (script.vendor && tools.vendorAxisActive(snapshot)) info.vendor = { granted: !tools.deniedVendors(snapshot)?.has(script.vendor), id: script.vendor };
    return info;
  };
  var script_callbacks_model_hasAnyCallback = function(script) {
    return "function" == typeof script.onBeforeLoad || "function" == typeof script.onLoad || "function" == typeof script.onError || "function" == typeof script.onConsentChange;
  };
  var script_callbacks_model_invokeCallback = function(script, key, info, emit, fn = script[key]) {
    if ("function" != typeof fn) return;
    try {
      fn(info);
      emit({ action: "callback_invoked", callback: key, elementId: info.elementId, hasConsent: info.hasConsent, message: `Invoked ${String(key)}`, scope: "step", scriptId: script.id, source: "script-loader", timestamp: Date.now() });
    } catch (err) {
      emit({ action: "callback_error", callback: key, data: { error: err instanceof Error ? err.message : String(err) }, elementId: info.elementId, message: `Callback ${String(key)} threw`, scope: "step", scriptId: script.id, source: "script-loader", timestamp: Date.now() });
    }
  };

  // node_modules/@inth/sdk/lib/core/dist/modules/script-loader/mount.js
  var completionContext = (deps, script, hasConsent, elementId, element) => {
    const snapshot = deps.getSnapshot();
    const current = deps.getCurrentScript ? deps.getCurrentScript(script.id, snapshot) : { hasConsent: deps.retainedElements.get(script.id) === element ? false : hasConsent, script };
    if (!current) return;
    return { info: script_callbacks_model_hasAnyCallback(current.script) || deps.hasDebugListener ? script_callbacks_model_buildCallbackInfo(deps.tools, current.script, snapshot, current.hasConsent, elementId, element) : void 0, script: current.script };
  };
  var elementObservers = /* @__PURE__ */ new WeakMap();
  var elementCompletions = /* @__PURE__ */ new WeakMap();
  var retainedResources = /* @__PURE__ */ new WeakSet();
  var retainedCompletions = /* @__PURE__ */ new WeakSet();
  var retentionRequests = /* @__PURE__ */ new WeakSet();
  var rememberRetainedCompletion = (element) => {
    if (elementCompletions.has(element) || retainedCompletions.has(element)) return;
    retainedCompletions.add(element);
    const complete = (event) => {
      elementCompletions.set(element, "load" === event.type ? "load" : "error");
      element.removeEventListener("load", complete);
      element.removeEventListener("error", complete);
    };
    element.addEventListener("load", complete);
    element.addEventListener("error", complete);
  };
  var pendingResources = /* @__PURE__ */ new WeakMap();
  var observeElement = (deps, script, hasConsent, elementId, element) => {
    let observers = elementObservers.get(element);
    if (!observers) {
      observers = /* @__PURE__ */ new Map();
      elementObservers.set(element, observers);
    }
    let registrations2 = observers.get(deps);
    if (!registrations2) {
      registrations2 = /* @__PURE__ */ new Map();
      observers.set(deps, registrations2);
    }
    if (registrations2.has(script.id)) return;
    const isRegisteredElement = () => !deps.isDisposed() && (deps.loadedElements.get(script.id) === element || deps.retainedElements.get(script.id) === element);
    const isCurrentElement = () => element.isConnected && document.getElementById(elementId) === element && isRegisteredElement();
    let completed = false;
    const complete = (completion2) => {
      if (completed || !isCurrentElement()) return;
      completed = true;
      const current = completionContext(deps, script, hasConsent, elementId, element);
      if (current?.info) {
        const { info } = current;
        if ("error" === completion2) info.error = new Error(`Failed to load script: ${current.script.src}`);
        script_callbacks_model_invokeCallback(current.script, "load" === completion2 ? "onLoad" : "onError", info, deps.emit);
      }
      if (!isRegisteredElement()) return;
      deps.emit({ action: "load" === completion2 ? "load_completed" : "error", elementId, message: "load" === completion2 ? "Script finished loading" : `Script failed: ${script.src}`, scope: "lifecycle", scriptId: script.id, source: "script-loader", timestamp: Date.now() });
    };
    const onLoad = () => {
      elementCompletions.set(element, "load");
      complete("load");
    };
    const onError = () => {
      elementCompletions.set(element, "error");
      complete("error");
    };
    element.addEventListener("load", onLoad);
    element.addEventListener("error", onError);
    registrations2.set(script.id, { complete, scriptId: script.id, stop: () => {
      completed = true;
      element.removeEventListener("load", onLoad);
      element.removeEventListener("error", onError);
    } });
    const completion = elementCompletions.get(element);
    if (completion) queueMicrotask(() => complete(completion));
  };
  var LOADER_RAN = "__inthLoaderRan";
  var STARTED = "__inthStarted";
  var startedElements = () => globalThis[STARTED];
  var mount_notYetInserted = function(element) {
    return Boolean(element?.__inthInsert || element?.__inthHeld);
  };
  var mount_forgetServerStarted = function(element) {
    const started = startedElements();
    for (const key of Object.keys(started ?? {})) if (started?.[key] === element) Reflect.deleteProperty(started, key);
  };
  var releaseLastOwner = (element, retain) => {
    const started = element;
    delete started.__inthInsert;
    delete started.__inthHeld;
    mount_forgetServerStarted(started);
    retentionRequests.delete(element);
    if (retain && element.isConnected) {
      retainedResources.add(element);
      rememberRetainedCompletion(element);
    } else element.parentNode?.removeChild(element);
  };
  var releaseScriptElement = (deps, scriptId2, element, retainElement = false, removingConfiguration = retainElement) => {
    const observers = elementObservers.get(element);
    const registrations2 = observers?.get(deps);
    const observer = registrations2?.get(scriptId2);
    registrations2?.delete(scriptId2);
    observer?.stop();
    if (registrations2?.size === 0) observers?.delete(deps);
    const survivor = observers?.entries().next().value;
    if (survivor && retainElement) retentionRequests.add(element);
    if (deps.ownedScriptIds.has(scriptId2)) if (survivor) {
      const [nextDeps, nextRegistrations] = survivor;
      const nextObserver = nextRegistrations.values().next().value;
      if (nextObserver) nextDeps.ownedScriptIds.add(nextObserver.scriptId);
    } else releaseLastOwner(element, retainElement || removingConfiguration && retentionRequests.has(element));
    deps.ownedScriptIds.delete(scriptId2);
    if (observers?.size === 0) elementObservers.delete(element);
  };
  var completeMount = (deps, pending) => {
    const { script, element, elementId, hasConsent } = pending;
    if (pending.appended && element.isConnected && !script.src && !element.src) setTimeout(() => {
      elementCompletions.set(element, "load");
      for (const registrations2 of elementObservers.get(element)?.values() ?? []) for (const observer of registrations2.values()) observer.complete("load");
    }, 0);
    if (deps.loadedElements.get(script.id) !== element) return;
    if (!pending.appended) {
      releaseScriptElement(deps, script.id, element);
      deps.loadedElements.delete(script.id);
      deps.ownedScriptIds.delete(script.id);
      return;
    }
    if (deps.isDisposed()) return;
    deps.emit({ action: "loaded", elementId, hasConsent, message: "Script mounted", scope: "lifecycle", scriptId: script.id, source: "script-loader", timestamp: Date.now() });
  };
  var mount_serverStartedFor = function(script) {
    globalThis[LOADER_RAN] = true;
    const started = startedElements();
    const key = script.resourceKey ?? script.id;
    const element = started?.[key];
    if (!(started && element)) return;
    if (element.isConnected || mount_notYetInserted(element)) return element;
    Reflect.deleteProperty(started, key);
  };
  var mount_adoptServerStarted = function(deps, script, snapshot, hasConsent, elementId, element) {
    const startedWithConsent = element.__inthConsent ?? true;
    element.__inthAdopted = true;
    element.id = elementId;
    if (element.__inthDone) elementCompletions.set(element, element.__inthDone);
    deps.loadedElements.set(script.id, element);
    deps.ownedScriptIds.add(script.id);
    if (script_callbacks_model_hasAnyCallback(script) || deps.hasDebugListener) {
      const info = script_callbacks_model_buildCallbackInfo(deps.tools, script, snapshot, startedWithConsent, elementId, element);
      info.startedOnServer = true;
      script_callbacks_model_invokeCallback(script, "onBeforeLoad", info, deps.emit);
      if (startedWithConsent !== hasConsent) script_callbacks_model_invokeCallback(script, "onConsentChange", script_callbacks_model_buildCallbackInfo(deps.tools, script, snapshot, hasConsent, elementId, element), deps.emit);
    }
    observeElement(deps, script, hasConsent, elementId, element);
    const event = { action: "already_loaded", elementId, hasConsent, message: "Adopted the script element the server started", scope: "step", scriptId: script.id, source: "script-loader", timestamp: Date.now() };
    const serverSrc = element.getAttribute("src");
    if (serverSrc !== script.src) {
      event.data = { serverSrc };
      event.message = `Adopted the script element the server started from ${serverSrc}, not ${script.src}. Render the same src on the server and the client.`;
    }
    deps.emit(event);
  };
  var mount_adoptToRevoke = function(deps, script, snapshot) {
    const started = mount_serverStartedFor(script);
    if (!started || started.__inthAdopted || started.__inthEarly || started.__inthScript !== script.id) return;
    mount_adoptServerStarted(deps, script, snapshot, started.__inthConsent ?? true, deps.elementIds.resolve(script), started);
    return started;
  };
  var mount_mountScript = function(deps, script, snapshot, hasConsent, batch, isCurrentPass = () => true) {
    if ("u" < typeof document) return;
    const elementId = deps.elementIds.resolve(script);
    if (deps.loadedElements.has(script.id)) {
      if ("function" == typeof script.onConsentChange || deps.hasDebugListener) {
        const existing = deps.loadedElements.get(script.id) ?? void 0;
        const info2 = script_callbacks_model_buildCallbackInfo(deps.tools, script, snapshot, hasConsent, elementId, existing);
        script_callbacks_model_invokeCallback(script, "onConsentChange", info2, deps.emit);
      }
      deps.emit({ action: "already_loaded", elementId, hasConsent, message: "Script already mounted", scope: "step", scriptId: script.id, source: "script-loader", timestamp: Date.now() });
      return;
    }
    if (isCallbackOnly(script)) {
      const info2 = script_callbacks_model_buildCallbackInfo(deps.tools, script, snapshot, hasConsent, elementId, void 0);
      script_callbacks_model_invokeCallback(script, "onBeforeLoad", info2, deps.emit);
      if (deps.isDisposed() || !isCurrentPass()) return;
      script_callbacks_model_invokeCallback(script, "onLoad", info2, deps.emit);
      deps.loadedElements.set(script.id, null);
      deps.emit({ action: "loaded", elementId: info2.elementId, hasConsent: info2.hasConsent, message: "Callback-only script loaded", scope: "lifecycle", scriptId: script.id, source: "script-loader", timestamp: Date.now() });
      return;
    }
    if (script.src && script.textContent) throw new Error(`Script '${script.id}' cannot have both 'src' and 'textContent'. Choose one.`);
    if (!script.src && !script.textContent) throw new Error(`Script '${script.id}' must have either 'src', 'textContent', or 'callbackOnly' set to true.`);
    const started = mount_serverStartedFor(script);
    if (started && !started.__inthAdopted) {
      mount_adoptServerStarted(deps, script, snapshot, hasConsent, elementId, started);
      if (started.__inthHeld && !deps.isDisposed()) {
        delete started.__inthHeld;
        ("body" === script.target ? document.body ?? document.head : document.head).appendChild(started);
      }
      return;
    }
    const existingElement = started ?? ("function" == typeof document.getElementById ? document.getElementById(elementId) : null);
    if (existingElement) {
      const element2 = existingElement;
      if (retainedResources.has(element2)) {
        deps.ownedScriptIds.add(script.id);
        retainedResources.delete(element2);
      }
      deps.loadedElements.set(script.id, element2);
      observeElement(deps, script, hasConsent, elementId, element2);
      if ("function" == typeof script.onConsentChange || deps.hasDebugListener) {
        const info2 = script_callbacks_model_buildCallbackInfo(deps.tools, script, snapshot, hasConsent, elementId, element2);
        script_callbacks_model_invokeCallback(script, "onConsentChange", info2, deps.emit);
      }
      const event = { action: "already_loaded", elementId, hasConsent, message: "Script element already exists in DOM; reused it", scope: "step", scriptId: script.id, source: "script-loader", timestamp: Date.now() };
      const existingSrc = element2.getAttribute("src");
      const existingIntegrity = element2.getAttribute("integrity");
      const wanted = script.attributes?.integrity ?? null;
      if (existingSrc !== (script.src ?? null) || existingIntegrity !== wanted) {
        event.data = { existingIntegrity, existingSrc };
        event.message = `Reused the existing #${elementId}, which loads ${existingSrc ?? "inline code"}${existingIntegrity ? ` with integrity ${existingIntegrity}` : " without integrity"}, not ${script.src ?? "inline code"}${wanted ? ` with integrity ${wanted}` : ""}. Remove it, or give it the same src and integrity.`;
      }
      deps.emit(event);
      return;
    }
    const pendingResource = batch ? pendingResources.get(batch)?.get(elementId) : void 0;
    const element = pendingResource?.element ?? document.createElement("script");
    if (!pendingResource) {
      element.id = elementId;
      if (script.src) element.src = script.src;
      if (script.textContent) element.textContent = script.textContent;
      if (void 0 !== script.async) element.async = script.async;
      if (void 0 !== script.defer) element.defer = script.defer;
      const nonce = script.nonce ?? deps.nonce;
      if (nonce) element.nonce = nonce;
      if (script.fetchPriority) element.fetchPriority = script.fetchPriority;
      if (script.attributes) for (const [key, value] of Object.entries(script.attributes)) element.setAttribute(key, "string" == typeof value ? value : String(value));
    }
    const infoCallers = script_callbacks_model_hasAnyCallback(script) || deps.hasDebugListener;
    const info = infoCallers ? script_callbacks_model_buildCallbackInfo(deps.tools, script, snapshot, hasConsent, elementId, element) : void 0;
    if (info) script_callbacks_model_invokeCallback(script, "onBeforeLoad", info, deps.emit);
    if (deps.isDisposed()) return;
    observeElement(deps, script, hasConsent, elementId, element);
    const target = pendingResource?.target ?? ("body" === script.target ? document.body ?? document.head : document.head);
    if (batch) {
      const pending = { appended: false, element, elementId, hasConsent, info, script, target };
      batch.push(pending);
      let resources = pendingResources.get(batch);
      if (!resources) {
        resources = /* @__PURE__ */ new Map();
        pendingResources.set(batch, resources);
      }
      resources.set(elementId, pending);
      return;
    }
    deps.loadedElements.set(script.id, element);
    deps.ownedScriptIds.add(script.id);
    target.appendChild(element);
    completeMount(deps, { appended: true, element, elementId, hasConsent, info, script, target });
  };
  var persistsAfterRevocation = (script, element) => true === script.persistAfterConsentRevoked || "loaded" === script.persistAfterConsentRevoked && null !== element && "load" === elementCompletions.get(element);
  var mount_unmountScript = function(deps, script, snapshot, hasConsent, removeConfiguration = false) {
    let element = deps.loadedElements.get(script.id);
    if (void 0 === element && (removeConfiguration || !persistsAfterRevocation(script, deps.retainedElements.get(script.id) ?? null))) element = deps.retainedElements.get(script.id);
    if (void 0 === element) element = mount_adoptToRevoke(deps, script, snapshot);
    if (void 0 === element) {
      if (script.observeConsentBeforeLoad && "function" == typeof script.onConsentChange && "u" > typeof document) script_callbacks_model_invokeCallback(script, "onConsentChange", script_callbacks_model_buildCallbackInfo(deps.tools, script, snapshot, hasConsent, deps.elementIds.resolve(script)), deps.emit);
      return;
    }
    const elementId = deps.elementIds.resolve(script);
    const neverInserted = mount_notYetInserted(element);
    if (persistsAfterRevocation(script, element) && !removeConfiguration && !neverInserted) {
      if (element) deps.retainedElements.set(script.id, element);
      deps.loadedElements.delete(script.id);
      if ("function" == typeof script.onConsentChange) {
        const info = script_callbacks_model_buildCallbackInfo(deps.tools, script, snapshot, hasConsent, elementId, element ?? void 0);
        script_callbacks_model_invokeCallback(script, "onConsentChange", info, deps.emit);
      }
      deps.emit({ action: "unloaded", data: { retained: true }, elementId, message: "Script persisted after consent revoked", scope: "lifecycle", scriptId: script.id, source: "script-loader", timestamp: Date.now() });
      return;
    }
    if (element) releaseScriptElement(deps, script.id, element, removeConfiguration && true === script.persistAfterDispose, removeConfiguration);
    deps.loadedElements.delete(script.id);
    deps.retainedElements.delete(script.id);
    deps.ownedScriptIds.delete(script.id);
    if ("function" == typeof script.onConsentChange) {
      const info = script_callbacks_model_buildCallbackInfo(deps.tools, script, snapshot, hasConsent, elementId);
      script_callbacks_model_invokeCallback(script, "onConsentChange", info, deps.emit);
    }
    deps.emit({ action: "unloaded", elementId, message: "Script unmounted", scope: "lifecycle", scriptId: script.id, source: "script-loader", timestamp: Date.now() });
  };
  var mount_flushPendingMounts = function(deps, batch, isCurrentPass = () => true) {
    pendingResources.delete(batch);
    if (0 === batch.length || !isCurrentPass()) return;
    const resources = /* @__PURE__ */ new Set();
    for (const pending of batch) {
      deps.loadedElements.set(pending.script.id, pending.element);
      if (!resources.has(pending.element)) {
        deps.ownedScriptIds.add(pending.script.id);
        resources.add(pending.element);
      }
    }
    if (1 === batch.length) {
      const only = batch[0];
      if (!only) return;
      only.target.appendChild(only.element);
      only.appended = true;
    } else {
      const byTarget = /* @__PURE__ */ new Map();
      for (const pending of batch) {
        const list = byTarget.get(pending.target);
        if (list) list.push(pending);
        else byTarget.set(pending.target, [pending]);
      }
      for (const [target, entries] of byTarget) {
        if (deps.isDisposed() || !isCurrentPass()) break;
        const elements = [...new Set(entries.filter(({ script, element }) => deps.loadedElements.get(script.id) === element).map((pending) => {
          pending.appended = true;
          return pending.element;
        }))];
        if (0 === elements.length) continue;
        if (1 === elements.length) {
          const first = elements[0];
          if (first) target.appendChild(first);
          continue;
        }
        const fragment = document.createDocumentFragment();
        for (const element of elements) fragment.appendChild(element);
        target.appendChild(fragment);
      }
    }
    for (const pending of batch) completeMount(deps, pending);
  };

  // node_modules/@inth/sdk/lib/core/dist/modules/script-loader/normalize-scripts.js
  var anonymizedElementIds = /* @__PURE__ */ new Map();
  var normalize_scripts_generateRandomId = function() {
    if ("u" > typeof crypto && "function" == typeof crypto.randomUUID) return crypto.randomUUID().replace(/-/gu, "").slice(0, 8);
    return Math.random().toString(36).slice(2, 10);
  };
  var normalize_scripts_normalizeScripts = function(scripts, isVendorId) {
    return scripts.map((script) => ({ hasIabMeta: Boolean(void 0 !== script.vendorId || script.iabPurposes && script.iabPurposes.length > 0 || script.iabLegIntPurposes && script.iabLegIntPurposes.length > 0 || script.iabSpecialFeatures && script.iabSpecialFeatures.length > 0), script, simpleCategory: "string" == typeof script.category ? script.category : void 0 === script.category && script.purpose || null, vendor: "string" == typeof script.vendor && isVendorId(script.vendor) ? script.vendor : null }));
  };
  var normalize_scripts_createElementIdResolver = function() {
    return { clear() {
    }, resolve(script) {
      if (script.attributes?.id) return script.attributes.id;
      const key = script.resourceKey ?? script.id;
      const anonymize = false !== script.anonymizeId;
      if (!anonymize) return `inth-script-${key}`;
      const cached = anonymizedElementIds.get(key);
      if (cached) return cached;
      const generated = `inth-${normalize_scripts_generateRandomId()}`;
      anonymizedElementIds.set(key, generated);
      return generated;
    } };
  };
  var hasSameResource = (previous, next) => {
    const fields = ["resourceKey", "src", "textContent", "callbackOnly", "anonymizeId", "target", "async", "defer", "nonce", "fetchPriority"];
    const attributes = previous.attributes ?? {};
    const nextAttributes = next.attributes ?? {};
    return fields.every((field) => previous[field] === next[field]) && Object.keys(attributes).length === Object.keys(nextAttributes).length && Object.entries(attributes).every(([key, value]) => nextAttributes[key] === value);
  };

  // node_modules/@inth/sdk/lib/core/dist/modules/script-loader/remembered-registry.store.js
  var isRecord = (value) => "object" == typeof value && null !== value && !Array.isArray(value);
  var entryCount = (map) => isRecord(map) ? Object.keys(map).length : 0;
  var isRegistryUnavailable = (registry) => isRecord(registry) && true === registry.unavailable && entryCount(registry.sources) + entryCount(registry.files) === 0 && !(Array.isArray(registry.load) && registry.load.length > 0);
  var isUnreadableInitFailure = (resolution) => resolution?.status === "failed" && "insufficient-inputs" !== resolution.reason && "invalid-configuration" !== resolution.reason;
  var createRegistryRememberer = (memory) => {
    let remembered = /* @__PURE__ */ Symbol("nothing remembered yet");
    return (snapshot) => {
      if (snapshot.policyPending || 2 === snapshot.contract && snapshot.session?.status !== "ready" || null === snapshot.scriptRegistry && isUnreadableInitFailure(snapshot.resolution) || snapshot.scriptRegistry === remembered || isRegistryUnavailable(snapshot.scriptRegistry) || null !== snapshot.scriptRegistry && null === snapshot.explicitChoice) return;
      remembered = snapshot.scriptRegistry;
      memory.write(snapshot.scriptRegistry);
    };
  };

  // node_modules/@inth/sdk/lib/core/dist/modules/script-loader/remote.js
  init_types();

  // node_modules/@inth/sdk/lib/core/dist/modules/script-loader/category-condition.js
  var CATEGORY_NAMES = /* @__PURE__ */ new Set(["necessary", "functionality", "experience", "analytics", "marketing"]);
  var MAX_DEPTH = 16;
  var isCategoryName = (value) => CATEGORY_NAMES.has(value);
  var category_condition_categoryConditionNames = function categoryConditionNames(value, depth = 0) {
    if ("string" == typeof value) return CATEGORY_NAMES.has(value) ? [value] : null;
    if ("object" != typeof value || null === value || Array.isArray(value) || depth > MAX_DEPTH) return null;
    const record = value;
    const keys = Object.keys(record);
    if (1 !== keys.length) return null;
    if (Object.hasOwn(record, "not")) return categoryConditionNames(record.not, depth + 1);
    const operands = Object.hasOwn(record, "and") ? record.and : record.or;
    if (!(Object.hasOwn(record, "and") || Object.hasOwn(record, "or")) || !Array.isArray(operands) || 0 === operands.length) return null;
    const names = [];
    for (const operand of operands) {
      const nested = categoryConditionNames(operand, depth + 1);
      if (!nested) return null;
      names.push(...nested);
    }
    return names;
  };
  var isCategoryCondition = (value) => null !== category_condition_categoryConditionNames(value);

  // node_modules/@inth/sdk/lib/core/dist/modules/script-loader/remote.js
  var isRecord2 = (value) => "object" == typeof value && null !== value && !Array.isArray(value);
  var remote_readRemoteEntries = function(load, level) {
    const entries = [];
    const problems = [];
    if (!Array.isArray(load)) return { entries, problems };
    const seen = /* @__PURE__ */ new Set();
    for (const entry of load) {
      const id = isRecord2(entry) && "string" == typeof entry.id ? entry.id : "";
      if (!(isRecord2(entry) && id && "string" == typeof entry.integration && isRecord2(entry.manifest))) {
        problems.push({ id, message: "The Inth server sent a remote script without an id, an integration and a manifest, so it does not load." });
        continue;
      }
      if (!script_sources_model_runsAtManifestLevel(entry.manifest, level)) {
        problems.push({ id, message: `The Inth server sent remote script ${id}, whose manifest requires runtime level ${JSON.stringify(entry.manifest.requires)}; this SDK runs level ${level}, so it does not load. Update the SDK to load it.` });
        continue;
      }
      if (!isCategoryCondition(entry.manifest.category)) {
        problems.push({ id, message: `The Inth server sent remote script ${id} with a category Inth does not know, so it does not load.` });
        continue;
      }
      if (entry.manifest.vendor !== id) {
        problems.push({ id, message: `The Inth server sent remote script ${id} with a manifest for ${String(entry.manifest.vendor)}, so it does not load.` });
        continue;
      }
      if (seen.has(id)) {
        problems.push({ id, message: `The Inth server sent remote script ${id} twice; only the first loads.` });
        continue;
      }
      seen.add(id);
      entries.push({ id, integration: entry.integration, manifest: entry.manifest });
    }
    return { entries, problems };
  };
  var remote_remoteDeclaration = function(entry) {
    const { category, vendorDetails: vendorDetails2 } = entry.manifest;
    const details = isRecord2(vendorDetails2) && "string" == typeof vendorDetails2.name && "string" == typeof vendorDetails2.privacyPolicyUrl ? vendorDetails2 : void 0;
    const declaration = { callbackOnly: true, category, id: entry.id, vendor: entry.id };
    if (details) declaration.vendorDetails = details;
    return declaration;
  };
  var codeScriptKey = (script) => script.integration ?? script.vendor ?? script.id;

  // node_modules/@inth/sdk/lib/core/dist/modules/script-loader/reuse.js
  var registrationStates = /* @__PURE__ */ new WeakMap();
  var getScriptRegistrations = (info) => info.registrations ?? registrationStates.get(info) ?? [info];
  var isConfigObject = (value) => {
    if ("object" != typeof value || null === value) return false;
    const prototype = Object.getPrototypeOf(value);
    return Array.isArray(value) && prototype === Array.prototype || prototype === Object.prototype || null === prototype;
  };
  var snapshotConfig = (value, seen = /* @__PURE__ */ new WeakMap()) => {
    if (!isConfigObject(value)) return value;
    const known = seen.get(value);
    if (known) return known;
    const copy = Array.isArray(value) ? Array.prototype.slice.call(value) : Object.create(Object.getPrototypeOf(value));
    seen.set(value, copy);
    for (const key of Reflect.ownKeys(value)) if (Object.prototype.propertyIsEnumerable.call(value, key)) Object.defineProperty(copy, key, { configurable: true, enumerable: true, value: snapshotConfig(value[key], seen), writable: true });
    return copy;
  };
  var configKeys = (value) => Reflect.ownKeys(value).filter((key) => Object.prototype.propertyIsEnumerable.call(value, key) && void 0 !== value[key]);
  var equalConfig = (previous, next, seen = /* @__PURE__ */ new WeakMap()) => {
    if (Object.is(previous, next)) return true;
    if (!isConfigObject(previous) || !isConfigObject(next)) return false;
    if (Object.getPrototypeOf(previous) !== Object.getPrototypeOf(next) || Array.isArray(previous) && previous.length !== next.length) return false;
    const known = seen.get(previous);
    if (known) return known === next;
    seen.set(previous, next);
    const keys = configKeys(previous);
    return keys.length === configKeys(next).length && keys.every((key) => Object.hasOwn(next, key) && equalConfig(previous[key], next[key], seen));
  };
  var createScriptReuse = ({ deniedView = false } = {}) => {
    const entries = /* @__PURE__ */ new Set();
    const collected = new FinalizationRegistry((reference) => {
      entries.delete(reference);
    });
    return (options, create) => {
      if ("u" > typeof document) for (const reference2 of entries) {
        const entry2 = reference2.deref();
        if (entry2) {
          if (equalConfig(entry2.options, options)) return entry2.script;
        } else entries.delete(reference2);
      }
      const savedOptions = snapshotConfig(options);
      let current = create(savedOptions);
      const script = { ...current };
      const entry = { options: savedOptions, script };
      const reference = new WeakRef(entry);
      collected.register(entry, reference);
      const register = () => {
        if ("u" > typeof document) entries.add(reference);
      };
      register();
      const standaloneRegistration = /* @__PURE__ */ Symbol("script-registration");
      const registrations2 = /* @__PURE__ */ new Map();
      const registrationOf = (info) => info.registration ?? registrations2.keys().next().value ?? standaloneRegistration;
      const combine = (info) => {
        const states = [...registrations2.values()];
        const vendor = states.find((state) => state.vendor)?.vendor;
        const hasConsent = states.every((state) => state.hasConsent);
        const own = registrationOf(info);
        const denied = deniedView && [...registrations2].some(([registration, state]) => registration !== own && !state.hasConsent);
        const combined = { ...info, hasConsent, vendor: vendor ? { ...vendor, granted: !denied && states.every((state) => state.vendor?.granted !== false) } : void 0 };
        if (denied) combined.consents = Object.fromEntries(Object.keys(info.consents).map((name) => [name, false]));
        for (const key of Reflect.ownKeys(info)) {
          const field = Object.getOwnPropertyDescriptor(info, key);
          if (field && !field.enumerable && "registrations" !== key) Object.defineProperty(combined, key, field);
        }
        registrationStates.set(combined, states);
        Object.defineProperty(combined, "registrations", { value: states });
        return combined;
      };
      const activate = (info) => {
        current ?? (current = create(entry.options));
        registrations2.set(registrationOf(info), info);
        register();
        return current;
      };
      const originalBeforeLoad = script.onBeforeLoad;
      const originalServerStart = script.serverStart;
      const onBeforeLoad = (info) => activate(info).onBeforeLoad?.(combine(info));
      script.onBeforeLoad = onBeforeLoad;
      if (originalServerStart) script.serverStart = (info, started) => started.onBeforeLoad === onBeforeLoad ? originalServerStart(info, { ...started, onBeforeLoad: originalBeforeLoad }) : void 0;
      script.onConsentChange = (info) => activate(info).onConsentChange?.(combine(info));
      script.onDispose = (info) => {
        const removed = registrations2.delete(registrationOf(info));
        const remaining = registrations2.values().next().value;
        if (remaining) {
          if (removed) current?.onConsentChange?.(combine(remaining));
          return;
        }
        const previous = current;
        current = void 0;
        previous?.onDispose?.(info);
      };
      script.onLoad = (info) => activate(info).onLoad?.(combine(info));
      if (script.onError) script.onError = (info) => current?.onError?.(combine(info));
      return script;
    };
  };

  // node_modules/@inth/sdk/lib/core/dist/modules/script-loader/script-eligibility.model.js
  var isConsentPending = (snapshot) => !snapshot.externalPermissions && (snapshot.policyPending || true === snapshot.userConsentPending);
  var isInitFailed = (snapshot) => snapshot.policyPending && "failed" === snapshot.resolution.status && true !== snapshot.userConsentPending;
  var script_eligibility_model_buildReconcilePass = function(snapshot, tools) {
    return { consents: tools.gateState(snapshot).effectivePermissions, iab: snapshot.iab, isIabMode: !tools.vendorAxisActive(snapshot), snapshot, tools, vendorDenied: tools.deniedVendors(snapshot) };
  };
  var script_eligibility_model_vendorAllowed = function(entry, pass) {
    return null === entry.vendor || pass.isIabMode || null === pass.vendorDenied || !pass.vendorDenied.has(entry.vendor);
  };
  var script_eligibility_model_hasScriptConsent = function(entry, pass) {
    const { script } = entry;
    if (2 === pass.snapshot.contract) return pass.tools.contractTwo()?.script(script, pass.snapshot).open === true;
    if (entry.hasIabMeta) {
      if (isConsentPending(pass.snapshot)) return false;
      return pass.tools.evaluate(script, pass.snapshot);
    }
    if (entry.simpleCategory) {
      if (!(entry.simpleCategory in pass.consents)) throw new Error(`Consent category "${entry.simpleCategory}" not found in consent state`);
      if (isConsentPending(pass.snapshot) && ("necessary" !== entry.simpleCategory || null !== entry.vendor && !isInitFailed(pass.snapshot))) return false;
      return (pass.consents[entry.simpleCategory] || false) && script_eligibility_model_vendorAllowed(entry, pass);
    }
    if (isConsentPending(pass.snapshot)) return false;
    const category = legacy_category_legacyCategoryOf(script);
    return void 0 !== category && pass.tools.has(category, pass.consents) && script_eligibility_model_vendorAllowed(entry, pass);
  };

  // node_modules/@inth/sdk/lib/core/dist/modules/script-loader/signing-keys.js
  var SIGNING_KEYS = { preview: /* @__PURE__ */ new Map([["3cdc334c-86f8-4164-8f54-c8144b1d7196", { algorithm: "ecdsa-p256", spki: "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEbQLWWtlM5w6BBfAeUN+n6d0JX0IcTIfiyM4tHYFNttCtkGdRhpkVDiQRkhgF1nRpI0b9SZKuDLRXGRdPaVboyA==" }], ["031a64eb-ac16-4383-9cd5-54ff358d4b0b", { algorithm: "ecdsa-p256", spki: "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEHCg/djhoeKOI5WdEEWlqUfCjqWELZiHTbYH8NfSdkocXs2KCQPt+zFyLlQ3wR20M5A2IitHPuERm3cqgIVRQ9Q==" }]]), production: /* @__PURE__ */ new Map([["c8a6463e-b429-4962-a93c-1e81f9b9ea1a", { algorithm: "ecdsa-p256", spki: "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEFlSX0P3rj6dAi/AyLDrIzHKMCOOmbemduQYDnFeGaCzupC5uYz1eFcrbN4B8kRohXWKRNSW1PfP7yIw3Ytu0JQ==" }], ["0c87a4ce-e4b5-44bf-aa5e-4a306153ab14", { algorithm: "ecdsa-p256", spki: "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE9iUKSP3xg80apNGOtHBNQoKvvRZnr4EqQi7EPxw7oGQrWC/z5mR1Y8GwgTOQ2Dwjgd3R2TlcL+Cf/C9qQ+QbcA==" }]]) };

  // node_modules/@inth/sdk/lib/core/dist/modules/script-loader/script-signature.model.js
  var SIGNING_FORMAT_V2 = "inth-script-registry-v2";
  var SIGNING_FORMAT_V3 = "inth-script-registry-v3";
  var MAX_LIFETIME_MS = 12096e5;
  var MAX_CLOCK_SKEW_MS = 864e5;
  var script_signature_model_isRegistrySignatureCurrent = function(signature, now) {
    const signedAt = Date.parse(signature.signedAt);
    if (Number.isNaN(signedAt) || signedAt > now + MAX_CLOCK_SKEW_MS) return false;
    if (void 0 === signature.expiresAt) return true;
    const expiresAt = Date.parse(signature.expiresAt);
    return !Number.isNaN(expiresAt) && expiresAt > now && expiresAt > signedAt && expiresAt - signedAt <= MAX_LIFETIME_MS;
  };
  var script_signature_model_isRegistrySignatureExpired = function(signature, now = Date.now()) {
    if (void 0 === signature.expiresAt) return false;
    const expiresAt = Date.parse(signature.expiresAt);
    if (Number.isNaN(expiresAt) || expiresAt > now) return false;
    return script_signature_model_isRegistrySignatureCurrent(signature, expiresAt - 1);
  };
  var SIGNATURE_LENGTHS = { "ecdsa-p256": 64, "ml-dsa-65": 3309 };
  var fromBase64 = (value) => {
    try {
      return Uint8Array.from(atob(value), (char) => char.charCodeAt(0));
    } catch {
      return null;
    }
  };
  var toBase64 = (bytes) => {
    let binary = "";
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary);
  };
  var isRecord3 = (value) => "object" == typeof value && null !== value && !Array.isArray(value);
  var script_signature_model_parseRegistrySignature = function(value) {
    if (!isRecord3(value)) return null;
    const { algorithm, expiresAt, keyId, sha256, signedAt, value: signature } = value;
    if ("string" != typeof keyId || "string" != typeof sha256 || "string" != typeof signedAt || !(null == expiresAt || "string" == typeof expiresAt) || "string" != typeof signature || void 0 !== algorithm && ("string" != typeof algorithm || "" === algorithm)) return null;
    const parsed = { keyId, sha256, signedAt, value: signature };
    if ("string" == typeof expiresAt) parsed.expiresAt = expiresAt;
    if (void 0 !== algorithm) parsed.algorithm = algorithm;
    return parsed;
  };
  var MAX_ENTRY_SIGNATURES = 8;
  var script_signature_model_parseRegistrySignatures = function(value) {
    if (!Array.isArray(value) || value.length > MAX_ENTRY_SIGNATURES) return null;
    const parsed = [];
    for (const item of value) {
      const signature = script_signature_model_parseRegistrySignature(item);
      if (null === signature) return null;
      parsed.push(signature);
    }
    return parsed;
  };
  var script_signature_model_releaseStatement = function(fields) {
    const signedAt = Date.parse(fields.signedAt);
    const expiresAt = void 0 === fields.expiresAt ? void 0 : Date.parse(fields.expiresAt);
    if (Number.isNaN(signedAt) || Number.isNaN(expiresAt)) return null;
    const lines = [void 0 === expiresAt ? SIGNING_FORMAT_V3 : SIGNING_FORMAT_V2, "released", fields.url, fields.integrity, fields.sha256, new Date(signedAt).toISOString(), ...void 0 === expiresAt ? [] : [new Date(expiresAt).toISOString()]];
    if (lines.some((line) => /[\r\n]/u.test(line))) return null;
    return new TextEncoder().encode(lines.join("\n"));
  };
  var importedKeys = /* @__PURE__ */ new Map();
  var importParams = (algorithm) => "ml-dsa-65" === algorithm ? { name: "ML-DSA-65" } : { name: "ECDSA", namedCurve: "P-256" };
  var verifyParams = (algorithm) => "ml-dsa-65" === algorithm ? { name: "ML-DSA-65" } : { hash: "SHA-256", name: "ECDSA" };
  var importKeyUncached = async (cacheKey, algorithm, spkiBytes) => {
    try {
      return await crypto.subtle.importKey("spki", spkiBytes, importParams(algorithm), false, ["verify"]);
    } catch (error) {
      importedKeys.delete(cacheKey);
      throw error;
    }
  };
  var pinnedKeyCacheId = (pinned) => `${pinned.algorithm}:${"spki" in pinned ? pinned.spki : pinned.spkiSha256}`;
  var importKey = (pinned, spkiBytes) => {
    const cacheKey = pinnedKeyCacheId(pinned);
    let key = importedKeys.get(cacheKey);
    if (!key) {
      key = importKeyUncached(cacheKey, pinned.algorithm, spkiBytes);
      importedKeys.set(cacheKey, key);
    }
    return key;
  };
  var isUnsupportedError = (error) => "object" == typeof error && null !== error && "name" in error && "NotSupportedError" === error.name;
  var isAlgorithmSupported = async (algorithm) => {
    if ("u" < typeof crypto || !crypto.subtle) return false;
    try {
      await crypto.subtle.importKey("spki", new Uint8Array(0), importParams(algorithm), false, ["verify"]);
      return true;
    } catch (error) {
      return !isUnsupportedError(error);
    }
  };
  var resolvePinnedSpki = async (pinned, keyId, registryKeys) => {
    if ("spki" in pinned) {
      const bytes2 = fromBase64(pinned.spki);
      return bytes2 && bytes2.length > 0 ? bytes2 : null;
    }
    const wireSpki = registryKeys && Object.hasOwn(registryKeys, keyId) ? registryKeys[keyId] : void 0;
    if ("string" != typeof wireSpki) return null;
    const bytes = fromBase64(wireSpki);
    if (!bytes || 0 === bytes.length) return null;
    const digest = toBase64(new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)));
    return digest === pinned.spkiSha256 ? bytes : null;
  };
  var vendorHref = (src) => {
    try {
      const url = new URL(src.startsWith("//") ? `https:${src}` : src, globalThis.document?.baseURI ?? globalThis.location?.href);
      url.hash = "";
      if ("" === url.search) url.search = "";
      if (url.hostname.endsWith(".")) url.hostname = url.hostname.slice(0, -1);
      return url.href;
    } catch {
      return null;
    }
  };
  var verifyOneSignature = async (input, keys, registryKeys, now = Date.now()) => {
    const pinned = SIGNING_KEYS[keys].get(input.signature.keyId);
    if (!pinned) return { status: "unknown-key" };
    if (void 0 !== input.signature.algorithm && input.signature.algorithm !== pinned.algorithm) return { status: "invalid" };
    const signature = fromBase64(input.signature.value);
    const url = vendorHref(input.url);
    if (null === url) return { status: "invalid" };
    const statement = script_signature_model_releaseStatement({ expiresAt: input.signature.expiresAt, integrity: input.integrity, sha256: input.signature.sha256, signedAt: input.signature.signedAt, url });
    if (!statement || !script_signature_model_isRegistrySignatureCurrent(input.signature, now) || signature?.length !== SIGNATURE_LENGTHS[pinned.algorithm] || "u" < typeof crypto || !crypto.subtle) return { status: "invalid" };
    try {
      const spkiBytes = await resolvePinnedSpki(pinned, input.signature.keyId, registryKeys);
      if (!spkiBytes) return { status: "invalid" };
      const key = await importKey(pinned, spkiBytes);
      const verified = await crypto.subtle.verify(verifyParams(pinned.algorithm), key, signature, statement);
      return verified ? { algorithm: pinned.algorithm, status: "valid" } : { status: "invalid" };
    } catch (error) {
      return isUnsupportedError(error) ? { algorithm: pinned.algorithm, status: "unsupported" } : { status: "invalid" };
    }
  };
  var requiredAlgorithmsFor = (keys) => {
    const required = /* @__PURE__ */ new Set();
    for (const entry of SIGNING_KEYS[keys].values()) if (entry.required) required.add(entry.algorithm);
    return [...required];
  };
  var verifyReleaseSignatures = async (input, keys, registryKeys, now) => {
    const outcomes = await Promise.all(input.signatures.map((signature) => verifyOneSignature({ integrity: input.integrity, signature, url: input.url }, keys, registryKeys, now)));
    if (outcomes.some((outcome) => "invalid" === outcome.status) || !outcomes.some((outcome) => "valid" === outcome.status)) return false;
    const verified = new Set(outcomes.flatMap((outcome) => "valid" === outcome.status ? [outcome.algorithm] : []));
    const unsupported = new Set(outcomes.flatMap((outcome) => "unsupported" === outcome.status ? [outcome.algorithm] : []));
    const missingRequired = requiredAlgorithmsFor(keys).filter((algorithm) => !(verified.has(algorithm) || unsupported.has(algorithm)));
    if (0 === missingRequired.length) return true;
    const supported = await Promise.all(missingRequired.map((algorithm) => isAlgorithmSupported(algorithm)));
    return !supported.some(Boolean);
  };
  var settled = /* @__PURE__ */ new Map();
  var MAX_SETTLED = 512;
  var running = /* @__PURE__ */ new Map();
  var checkKey = (keys, url, integrity, signatures, registryKeys) => JSON.stringify([keys, url, integrity, signatures.map((signature) => [signature.algorithm ?? null, signature.keyId, signature.value, signature.sha256, signature.signedAt, signature.expiresAt ?? null, registryKeys && Object.hasOwn(registryKeys, signature.keyId) ? registryKeys[signature.keyId] ?? null : null])]);
  var runCheck = async (key, input, keys, registryKeys, now) => {
    const valid = await verifyReleaseSignatures(input, keys, registryKeys, now);
    if (settled.size >= MAX_SETTLED) settled.clear();
    settled.set(key, valid);
    running.delete(key);
    return valid;
  };
  var notifyWhenDone = async (check, keep, onSettled) => {
    keep(await check);
    onSettled?.();
  };
  var script_signature_model_collectEntrySignatures = function(entry) {
    if (null === entry.signature || null === entry.signatures) return null;
    const collected = [];
    if (entry.signature) collected.push(entry.signature);
    if (entry.signatures) for (const signature of entry.signatures) collected.push(signature);
    return collected;
  };
  var script_signature_model_createRegistryVerifier = function(options) {
    const watched = /* @__PURE__ */ new WeakSet();
    const decided = /* @__PURE__ */ new Map();
    return (url, entry, registryKeys, now = Date.now()) => {
      const collected = script_signature_model_collectEntrySignatures(entry);
      if (null === collected) return "refuse";
      if (0 === collected.length) return options.requireSignatures ? "refuse" : "load";
      if ("string" != typeof entry.integrity) return "refuse";
      const href = vendorHref(url);
      if (null === href) return "refuse";
      const current = [];
      for (const signature of collected) if (script_signature_model_isRegistrySignatureCurrent(signature, now)) current.push(signature);
      else if (!script_signature_model_isRegistrySignatureExpired(signature, now)) return "refuse";
      if (0 === current.length) return options.requireSignatures ? "refuse" : "load";
      const key = checkKey(options.keys, href, entry.integrity, current, registryKeys);
      const result = decided.get(key) ?? settled.get(key);
      if (void 0 !== result) {
        decided.set(key, result);
        return result ? "load" : "refuse";
      }
      let check = running.get(key);
      if (!check) {
        check = runCheck(key, { integrity: entry.integrity, signatures: current, url: href }, options.keys, registryKeys, now);
        running.set(key, check);
      }
      if (!watched.has(check)) {
        watched.add(check);
        notifyWhenDone(check, (valid) => decided.set(key, valid), options.onSettled);
      }
      return "wait";
    };
  };

  // node_modules/@inth/sdk/lib/core/dist/modules/script-loader/script-sources.model.js
  var setsOption = (options, path) => {
    let value = options;
    for (const key of path.split(".")) {
      if (!(value && ("object" == typeof value || "function" == typeof value)) || !Object.hasOwn(value, key)) return false;
      value = value[key];
    }
    return Boolean(value);
  };
  var refusedOption = (script, paths) => {
    if (!paths?.length) return;
    const options = script.integrationOptions;
    if (!options) return paths[0];
    return paths.find((path) => setsOption(options, path));
  };
  var SRI_STRENGTH = { sha256: 1, sha384: 2, sha512: 3 };
  var sriStrength = (token) => SRI_STRENGTH[token.split("-")[0] ?? ""] ?? 0;
  var SRI_TOKEN = /^sha(?:256|384|512)-[A-Za-z0-9+/_-]+={0,2}(?:\?[\x21-\x7e]*)?$/u;
  var sriHashes = (metadata) => metadata.split(/[\t\n\f\r ]+/u).filter((token) => SRI_TOKEN.test(token)).map((token) => token.split("?")[0] ?? "");
  var pinAllows = (pinned, integrity) => {
    const pins = sriHashes(pinned);
    const strongest = Math.max(0, ...pins.map(sriStrength));
    const hashes = new Set(sriHashes(integrity));
    return pins.some((token) => sriStrength(token) === strongest && hashes.has(token));
  };
  var DATA_ATTRIBUTE = /^data-[a-z0-9][a-z0-9._-]*$/u;
  var withTagAttributes = (attributes, own, tagAttributes) => {
    if (!tagAttributes || "object" != typeof tagAttributes) return attributes;
    const ownNames = new Set(Object.keys(own).map((name) => name.toLowerCase()));
    const effective = /* @__PURE__ */ new Map();
    for (const [rawName, value] of Object.entries(tagAttributes)) {
      const name = rawName.toLowerCase();
      if (DATA_ATTRIBUTE.test(name) && (null === value || "string" == typeof value)) effective.set(name, value);
    }
    const removed = /* @__PURE__ */ new Set();
    const added = [];
    for (const [name, value] of effective) if (null === value) removed.add(name);
    else if (!ownNames.has(name)) added.push([name, value]);
    return Object.fromEntries([...Object.entries(attributes).filter(([name]) => !removed.has(name.toLowerCase())), ...added]);
  };
  var applySource = (script, source) => {
    if (!(script.src && "string" == typeof source.src && source.src)) return script;
    const own = script.attributes ?? {};
    const isPin = (name) => "integrity" === name.toLowerCase();
    const pinned = Object.entries(own).findLast(([name]) => isPin(name))?.[1];
    const ownWithoutPin = Object.fromEntries(Object.entries(own).filter(([name]) => !isPin(name)));
    const attributes = withTagAttributes(ownWithoutPin, own, source.attributes);
    if (pinned?.trim()) {
      if (source.integrity && !pinAllows(pinned, source.integrity)) return script;
      return { ...script, attributes: { ...attributes, crossorigin: "anonymous", integrity: pinned }, src: source.src };
    }
    if (source.integrity) {
      attributes.integrity = source.integrity;
      attributes.crossorigin = "anonymous";
    }
    return { ...script, attributes, src: source.src };
  };
  var heldReason = (script, entry, verify, registryKeys, now) => {
    if (null === entry) return "refused";
    if (!entry) return;
    const verdict = verify?.(script, entry, registryKeys, now) ?? "load";
    if ("load" === verdict) return;
    return "wait" === verdict ? "waiting" : "unsigned";
  };
  var heldByRegistry = (script, entry, verify, registryKeys, remote, now) => {
    const path = entry && !remote ? refusedOption(script, entry.refuseIfSet) : void 0;
    if (void 0 !== path) return { path, reason: "option", script };
    const reason = heldReason(script, entry, verify, registryKeys, now);
    return reason ? { reason, script } : void 0;
  };
  var earliestSignatureExpiry = (entry, now) => {
    const signatures = script_signature_model_collectEntrySignatures(entry);
    if (!signatures || 0 === signatures.length) return;
    let earliest;
    for (const signature of signatures) {
      if (void 0 === signature.expiresAt || !script_signature_model_isRegistrySignatureCurrent(signature, now)) continue;
      const time = Date.parse(signature.expiresAt);
      if (void 0 === earliest || time < earliest) earliest = time;
    }
    return earliest;
  };
  var registryEntry = (state, script, isRemote) => {
    const entry = "listed" === state.status && Object.hasOwn(state.sources, script.id) ? state.sources[script.id] : void 0;
    if (entry && isRemote?.(script) && entry.upstreamUrl !== script.src) return;
    return entry;
  };
  var script_sources_model_createScriptSourceResolver = function(sources, registry, verify, isRemote) {
    const copies = /* @__PURE__ */ new WeakMap();
    const applyOnce = (script, source) => {
      const cached = copies.get(script);
      if (cached?.source === source) return cached.copy;
      const copy = applySource(script, source);
      copies.set(script, { copy, source });
      return copy;
    };
    return (scripts) => {
      const resolved = { expiresAt: /* @__PURE__ */ new Map(), held: [], scripts: [] };
      const state = registry?.();
      for (const script of scripts) {
        const listed = sources && Object.hasOwn(sources, script.id) ? sources[script.id] : void 0;
        if (listed) {
          if (script.src && listed.src && void 0 !== listed.integrity && 0 === sriHashes(listed.integrity).length) resolved.held.push({ reason: "unparsable", script });
          else resolved.scripts.push(applyOnce(script, listed));
          continue;
        }
        if (!(state && script.integration && script.src)) {
          resolved.scripts.push(script);
          continue;
        }
        if ("pending" === state.status) {
          resolved.held.push({ reason: "waiting", script });
          continue;
        }
        const entry = registryEntry(state, script, isRemote);
        const registryKeys = "listed" === state.status ? state.keys : void 0;
        const now = Date.now();
        const held = heldByRegistry(script, entry, verify, registryKeys, Boolean(isRemote?.(script)), now);
        if (held) resolved.held.push(held);
        else if (entry) {
          const copy = applyOnce(script, entry);
          resolved.scripts.push(copy);
          if (copy !== script) {
            const expiresAt = earliestSignatureExpiry(entry, now);
            if (void 0 !== expiresAt) resolved.expiresAt.set(copy, expiresAt);
          }
        } else resolved.scripts.push(script);
      }
      return resolved;
    };
  };

  // node_modules/@inth/sdk/lib/core/dist/modules/script-loader/script-files.js
  var script_files_normalizeFileUrl = function(url, base) {
    try {
      const parsed = new URL(String(url), base);
      if ("https:" !== parsed.protocol && "http:" !== parsed.protocol) return null;
      parsed.hash = "";
      return parsed.href;
    } catch {
      return null;
    }
  };
  var REFUSED = { integrity: "sha384-yV4YBBnXjEy7Ehxk1n24pq1i7Qs3OB3jMcxv/WAESNNp7rzxfk7jZbXyDzmhtUXE", src: "data:text/javascript," };
  var lists = [];
  var script_files_fileFor = function(url) {
    let found;
    for (const { files } of lists) if (null !== url && Object.hasOwn(files, url)) {
      const file = files[url];
      if (!file) return REFUSED;
      found ?? (found = file);
    }
    return found;
  };
  var attribute = (element, name) => Element.prototype.getAttribute.call(element, name);
  var writeAttribute = (element, name, value) => {
    Element.prototype.setAttribute.call(element, name, value);
  };
  var script_files_route = function(element, value) {
    const file = script_files_fileFor(script_files_normalizeFileUrl(value, element.baseURI || void 0));
    if (!file) return value;
    const own = attribute(element, "integrity") ?? "";
    if (file === REFUSED || 0 === sriHashes(own).length) writeAttribute(element, "integrity", file.integrity);
    else if (!pinAllows(own, file.integrity)) return value;
    writeAttribute(element, "crossorigin", "anonymous");
    return file.src;
  };
  var isTree = (node) => node instanceof Element || "u" > typeof DocumentFragment && node instanceof DocumentFragment;
  var script_files_sweep = function(node) {
    if (!isTree(node) || node.isConnected) return;
    const scripts = node instanceof HTMLScriptElement ? [node] : node.querySelectorAll("script");
    for (const element of scripts) {
      const src = attribute(element, "src");
      const next = null === src ? src : script_files_route(element, src);
      if (next !== src) writeAttribute(element, "src", String(next));
    }
  };
  var fetchesNow = (element) => lists.length > 0 && element instanceof HTMLScriptElement && element.isConnected && null === attribute(element, "src");
  var patches = [];
  var script_files_wrapMember = function(proto, name, wrap) {
    const target = proto;
    if (!target || "function" != typeof target[name]) return;
    const patch = { put() {
      const below = target[name];
      patch.below = below;
      patch.ours = wrap(below);
      target[name] = patch.ours;
    }, read: () => target[name], restore() {
      target[name] = patch.below;
    } };
    patches.push(patch);
  };
  var insertion = (pick) => (below) => function inserted(...args) {
    const anchor = "u" > typeof Range && this instanceof Range ? this.startContainer : this;
    if (lists.length > 0 && anchor instanceof Node && anchor.isConnected) for (const node of pick(args)) script_files_sweep(node);
    return below.apply(this, args);
  };
  var script_files_wrapSrcSetter = function() {
    const scriptProto = HTMLScriptElement.prototype;
    const current = () => Object.getOwnPropertyDescriptor(scriptProto, "src");
    let belowDescriptor;
    const patch = { put() {
      const below = current();
      const belowSet = below?.set;
      if (!(below?.configurable && belowSet)) return;
      belowDescriptor = below;
      patch.below = belowSet;
      const ours = function(value) {
        belowSet.call(this, fetchesNow(this) ? script_files_route(this, value) : value);
      };
      patch.ours = ours;
      Object.defineProperty(scriptProto, "src", { ...below, get: below.get, set: ours });
    }, read: () => current()?.set, restore() {
      if (belowDescriptor) Object.defineProperty(scriptProto, "src", belowDescriptor);
    } };
    patches.push(patch);
  };
  var script_files_createPatches = function() {
    script_files_wrapSrcSetter();
    const elementProto = Element.prototype;
    script_files_wrapMember(elementProto, "setAttribute", (below) => function routed(...args) {
      if (fetchesNow(this) && "src" === String(args[0]).toLowerCase()) args[1] = script_files_route(this, args[1]);
      return below.apply(this, args);
    });
    const first = (args) => args.slice(0, 1);
    const all = (args) => args;
    for (const name of ["appendChild", "insertBefore", "replaceChild"]) script_files_wrapMember(Node.prototype, name, insertion(first));
    const fragmentProto = "u" < typeof DocumentFragment ? void 0 : DocumentFragment.prototype;
    for (const proto of [elementProto, fragmentProto]) for (const name of ["append", "prepend", "replaceChildren"]) script_files_wrapMember(proto, name, insertion(all));
    const characterProto = "u" < typeof CharacterData ? void 0 : CharacterData.prototype;
    for (const proto of [elementProto, characterProto]) for (const name of ["after", "before", "replaceWith"]) script_files_wrapMember(proto, name, insertion(all));
    script_files_wrapMember(elementProto, "insertAdjacentElement", insertion((args) => args.slice(1, 2)));
    if ("u" > typeof Range) for (const name of ["insertNode", "surroundContents"]) script_files_wrapMember(Range.prototype, name, insertion(first));
  };
  var script_files_install = function() {
    if (0 === patches.length) script_files_createPatches();
    for (const patch of patches) {
      const now = patch.read();
      if (now !== patch.ours && now !== patch.above) {
        patch.put();
        patch.above = void 0;
      }
    }
  };
  var script_files_uninstall = function() {
    for (const patch of patches) {
      const now = patch.read();
      if (now === patch.ours) patch.restore();
      patch.above = now === patch.ours || now === patch.below ? void 0 : now;
    }
  };
  var script_files_pinRegistryFiles = function(files) {
    if ("u" < typeof document || "u" < typeof HTMLScriptElement) return null;
    const list = { files };
    lists.push(list);
    script_files_install();
    return { dispose() {
      const index = lists.indexOf(list);
      if (-1 !== index) {
        lists.splice(index, 1);
        if (0 === lists.length) script_files_uninstall();
      }
    } };
  };

  // node_modules/@inth/sdk/lib/core/dist/modules/script-loader/script-registry.model.js
  var isRecord4 = (value) => "object" == typeof value && null !== value && !Array.isArray(value);
  var hasSriHash = (integrity) => sriHashes(integrity).length > 0;
  var isHttpsURL = (value) => {
    try {
      return "https:" === new URL(value).protocol;
    } catch {
      return false;
    }
  };
  var parseRefuseIfSet = (value) => {
    if (null == value) return [];
    return Array.isArray(value) && value.every((path) => "string" == typeof path && "" !== path) ? [...value] : null;
  };
  var parseEntry = (entry) => {
    if (!isRecord4(entry)) return null;
    const { attributes, integrity, refuseIfSet, signature, signatures, src, upstreamUrl } = entry;
    if (!("string" == typeof src && isHttpsURL(src)) || !("string" == typeof integrity && hasSriHash(integrity))) return null;
    const signed = {};
    if (null != signature) signed.signature = script_signature_model_parseRegistrySignature(signature);
    if (null != signatures) signed.signatures = script_signature_model_parseRegistrySignatures(signatures);
    if ("string" == typeof upstreamUrl) signed.upstreamUrl = upstreamUrl;
    const paths = parseRefuseIfSet(refuseIfSet);
    if (null === paths) return null;
    const refuse = paths.length > 0 ? { refuseIfSet: paths } : {};
    if (null == attributes) return { integrity, src, ...signed, ...refuse };
    if (!(isRecord4(attributes) && Object.values(attributes).every((value) => null === value || "string" == typeof value))) return null;
    return { attributes: Object.fromEntries(Object.entries(attributes)), integrity, src, ...signed, ...refuse };
  };
  var script_registry_model_parseRegistrySources = function(sources) {
    if (!isRecord4(sources)) return null;
    return Object.fromEntries(Object.entries(sources).map(([id, entry]) => [id, parseEntry(entry)]));
  };
  var parseFile = (entry) => {
    if (!isRecord4(entry)) return null;
    const { integrity, src } = entry;
    return "string" == typeof src && isHttpsURL(src) && "string" == typeof integrity && hasSriHash(integrity) ? { integrity, src } : null;
  };
  var script_registry_model_parseRegistryFiles = function(files) {
    if (!isRecord4(files)) return null;
    const parsed = /* @__PURE__ */ new Map();
    for (const [url, entry] of Object.entries(files)) {
      const key = script_files_normalizeFileUrl(url);
      if (null !== key) {
        const file = parseFile(entry);
        parsed.set(key, parsed.has(key) && null === parsed.get(key) ? null : file);
      }
    }
    return Object.fromEntries(parsed);
  };
  var parseRegistryKeys = (keys) => {
    if (!isRecord4(keys)) return;
    const entries = Object.entries(keys).filter((entry) => "string" == typeof entry[1]);
    return entries.length > 0 ? Object.fromEntries(entries) : void 0;
  };
  var script_registry_model_readScriptRegistry = function(snapshot) {
    if (snapshot.policyPending) return snapshot.resolution?.status === "failed" ? { status: "failed" } : { status: "pending" };
    const registry = snapshot.scriptRegistry;
    const sources = script_registry_model_parseRegistrySources(registry?.sources ?? (Array.isArray(registry?.load) ? {} : void 0));
    const files = script_registry_model_parseRegistryFiles(registry?.files);
    if (!(sources || files) || isRegistryUnavailable(registry)) return { status: "failed" };
    const keys = parseRegistryKeys(registry?.keys);
    const listed = { files: files ?? {}, sources: sources ?? {}, status: "listed" };
    return keys ? { ...listed, keys } : listed;
  };

  // node_modules/@inth/sdk/lib/core/dist/modules/script-loader/loader.js
  var MAX_RECONCILE_PASSES = 100;
  var heldMessage = (reason, script, path) => {
    if ("unparsable" === reason) return `scriptLoader.sources gives ${script.id} an integrity with no hash a browser can parse, so it does not load: the browser would run it unchecked.`;
    if ("unsigned" === reason) return `The script registry lists ${script.id} without a release signature Inth can verify, so it loads neither from the registry nor from ${script.src}.`;
    if ("option" === reason) return script.integrationOptions ? `The script registry refuses ${script.id} because its options set ${path}: with it, its loader downloads code from a server the registry cannot pin. It loads neither from the registry nor from ${script.src}.` : `The script registry refuses ${script.id} unless its options leave ${path} unset, and ${script.id} carries no integrationOptions to check, so it loads neither from the registry nor from ${script.src}.`;
    return `The script registry holds ${script.id} back, or lists it without an https src and an integrity hash, so it loads neither from the registry nor from ${script.src}.`;
  };
  var validateScripts = (scripts) => {
    for (const script of scripts) script.validate?.(script);
  };
  var sharedRemote = /* @__PURE__ */ new Map();
  var shareRemote = (holder, key, build) => {
    let shared = sharedRemote.get(key);
    if (!shared) {
      shared = { holders: /* @__PURE__ */ new Set(), script: createScriptReuse({ deniedView: true })({ key }, build) };
      sharedRemote.set(key, shared);
    }
    shared.holders.add(holder);
    return shared.script;
  };
  var releaseRemote = (holder, key) => {
    const shared = sharedRemote.get(key);
    if (shared?.holders.delete(holder) && 0 === shared.holders.size) sharedRemote.delete(key);
  };
  var loader_createScriptLoaderWith = function(options, tools) {
    const { categoriesOf, declareOwners, forgetOwners, gateState, isVendorId } = tools;
    const { kernel, onDebug } = options;
    const emitToV2 = options.emitToV2DebugListeners ?? true;
    const emitDebug = create_debug_emitter_createDebugEmitter({ dispatch: emitToV2 ? tools.debug : void 0, onDebug });
    const hasDebugListener = !!onDebug || emitToV2;
    const lastEvents = /* @__PURE__ */ new Map();
    const statuses = /* @__PURE__ */ new Map();
    let diagnostics;
    const emit = (event) => {
      lastEvents.set(event.scriptId, event);
      if ("load_completed" === event.action) statuses.set(event.scriptId, "loaded");
      else if ("loaded" !== event.action || statuses.has(event.scriptId)) if ("error" === event.action) statuses.set(event.scriptId, "error");
      else if ("already_loaded" !== event.action || statuses.has(event.scriptId)) {
        if ("unloaded" === event.action && event.data?.retained !== true) statuses.delete(event.scriptId);
      } else statuses.set(event.scriptId, "present");
      else statuses.set(event.scriptId, "loading");
      emitDebug(event);
      diagnostics?.notify(event);
    };
    const ownerSource = /* @__PURE__ */ Symbol("script-loader");
    let replacingScript;
    let codeScripts = options.scripts;
    let remoteEntries = [];
    let remoteScripts = [];
    const remoteObjects = /* @__PURE__ */ new WeakSet();
    let activeRemote = /* @__PURE__ */ new Map();
    const remoteEntryIds = /* @__PURE__ */ new WeakMap();
    const copiedFrom = /* @__PURE__ */ new WeakMap();
    const copyRoot = (script) => copiedFrom.get(script) ?? script;
    const keepsRegistration = (script, replacement, mountedCallbackOnly, sameOrigin) => copyRoot(script) === copyRoot(replacement) || sameOrigin && script.onDispose === replacement.onDispose && (!script.onDispose || !mountedCallbackOnly) && hasSameResource(script, replacement);
    const claimedByCode = () => new Set(codeScripts.flatMap((script) => [codeScriptKey(script), script.id]));
    const registerCategories = (scripts) => {
      const claimed = claimedByCode();
      const all = [...scripts, ...remoteEntries.filter((entry) => !claimed.has(entry.id)).map(remote_remoteDeclaration)];
      kernel.set.registerConsentCategories(all.flatMap((script) => categoriesOf(legacy_category_legacyCategoryOf(script))));
      declareOwners(kernel, all, ownerSource);
    };
    const memory = options.registry?.waitForInit ? options.registry.memory : void 0;
    let lastLoad;
    const reportedRemote = /* @__PURE__ */ new Set();
    const reportRemote = (action, scriptId2, message) => {
      const key = `${action}\0${scriptId2}\0${message}`;
      if (reportedRemote.has(key)) return;
      reportedRemote.add(key);
      emitDebug({ action, message, scope: "lifecycle", scriptId: scriptId2, source: "script-loader", timestamp: Date.now() });
    };
    const readLoad = (snapshot) => {
      const load = snapshot.scriptRegistry?.load;
      if (!options.remote || load === lastLoad) return false;
      lastLoad = load;
      reportedRemote.clear();
      const { entries, problems } = remote_readRemoteEntries(load, options.remote.level);
      for (const problem of problems) reportRemote("error", problem.id, problem.message);
      remoteEntries = entries;
      return true;
    };
    readLoad(kernel.getSnapshot());
    let syncRemote = (_snapshot) => void 0;
    const readRegistry = (snapshot) => {
      const state = script_registry_model_readScriptRegistry(options.registry?.waitForInit ? snapshot : { ...snapshot, policyPending: false });
      if (2 === snapshot.contract && null === snapshot.policy) return state;
      const remembered = "failed" === state.status && (snapshot.session?.status === "failed" || isUnreadableInitFailure(snapshot.resolution) || isRegistryUnavailable(snapshot.scriptRegistry)) ? memory?.read() : void 0;
      return void 0 === remembered ? state : script_registry_model_readScriptRegistry({ policyPending: false, scriptRegistry: remembered });
    };
    const remember = memory ? createRegistryRememberer(memory) : void 0;
    let registryState = options.registry ? readRegistry(kernel.getSnapshot()) : { status: "failed" };
    let stopRemembering;
    let stopWaiting;
    let signatureSettled = () => void 0;
    const unsignedIds = /* @__PURE__ */ new Set();
    let verifyEntry;
    if (options.registry) {
      const verifier = script_signature_model_createRegistryVerifier({ keys: options.registry.signingKeys ?? "production", onSettled: () => {
        signatureSettled();
      }, requireSignatures: options.registry.requireSignatures ?? true });
      verifyEntry = (script, entry, registryKeys, now) => {
        const verdict = verifier(script.src ?? "", entry, registryKeys, now);
        const signatures = script_signature_model_collectEntrySignatures(entry) ?? [];
        const expired = signatures.length > 0 && signatures.every((signature) => script_signature_model_isRegistrySignatureExpired(signature, now));
        if ("load" === verdict && (0 === signatures.length || expired) && !unsignedIds.has(script.id)) {
          unsignedIds.add(script.id);
          emitDebug({ action: "error", message: `The script registry lists ${script.id} with ${expired ? "an expired" : "no"} release signature. It loads from the registry on its integrity hash because experimentalScriptRegistry.requireSignatures is false.`, scope: "step", scriptId: script.id, source: "script-loader", timestamp: Date.now() });
        }
        return verdict;
      };
    }
    let filePin;
    let pinReleased = false;
    const releasePin = () => {
      pinReleased = true;
      filePin?.dispose();
      filePin = void 0;
    };
    const pinFiles = (state) => {
      if (!options.registry || pinReleased || void 0 !== filePin || "listed" !== state.status || 0 === Object.keys(state.files ?? {}).length) return;
      filePin = script_files_pinRegistryFiles(state.files ?? {});
    };
    const withSources = script_sources_model_createScriptSourceResolver(options.sources, options.registry ? () => registryState : void 0, verifyEntry, (script) => remoteObjects.has(script));
    let configured = options.scripts;
    let staged = false;
    let held = [];
    const refusedIds = /* @__PURE__ */ new Set();
    const signatureExpiry = /* @__PURE__ */ new WeakMap();
    const REMOTE_SCRIPT_SYMBOL = /* @__PURE__ */ Symbol.for("inth.remoteScript");
    const markRemoteScript = (script) => {
      Object.defineProperty(script, REMOTE_SCRIPT_SYMBOL, { configurable: true, enumerable: false, value: true });
    };
    const resolveSources = (scripts) => {
      const resolved = withSources(scripts);
      const contractTwo = tools.contractTwo();
      const byId = new Map(scripts.map((script) => [script.id, script]));
      for (const copy of resolved.scripts) {
        const from = byId.get(copy.id);
        if (void 0 !== from && from !== copy) {
          if (remoteObjects.has(from)) markRemoteScript(copy);
          contractTwo?.inheritLoaderRule(from, copy);
        }
      }
      if (options.registry?.requireSignatures !== false) for (const [script, expiresAt] of resolved.expiresAt) signatureExpiry.set(script, expiresAt);
      validateScripts(resolved.scripts);
      ({ held } = resolved);
      for (const { path, reason, script } of held) if (!("waiting" === reason || refusedIds.has(script.id))) {
        refusedIds.add(script.id);
        emit({ action: "error", data: void 0 === path ? void 0 : { refuseIfSet: path }, message: heldMessage(reason, script, path), scope: "lifecycle", scriptId: script.id, source: "script-loader", timestamp: Date.now() });
      }
      return resolved.scripts;
    };
    const initialScripts = resolveSources(options.scripts);
    registerCategories([...initialScripts, ...held.map(({ script }) => script)]);
    let normalized = normalize_scripts_normalizeScripts(initialScripts, isVendorId);
    const loadedElements = /* @__PURE__ */ new Map();
    const signatureExpiredBeforeMount = (script) => {
      const expiresAt = signatureExpiry.get(script);
      return void 0 !== expiresAt && !loadedElements.has(script.id) && !(Date.now() < expiresAt);
    };
    const retainedElements = /* @__PURE__ */ new Map();
    const ownedScriptIds = /* @__PURE__ */ new Set();
    const elementIds = normalize_scripts_createElementIdResolver();
    const eligibilityByScriptId = /* @__PURE__ */ new Map();
    const consentByScriptId = /* @__PURE__ */ new Map();
    const consentReaders = /* @__PURE__ */ new Map();
    let cleaningUp = false;
    const replacementEffects = /* @__PURE__ */ new Set();
    const declareMissingVendors = (snapshot) => {
      const declared = new Set(2 === snapshot.contract ? Object.keys(snapshot.codeServices ?? {}) : snapshot.vendors?.declared.map((vendor) => vendor.id) ?? []);
      const missing = normalized.some(({ script, vendor }) => {
        const id = 2 === snapshot.contract ? script.service ?? script.vendor ?? null : vendor;
        return null !== id && !declared.has(id);
      }) || held.some(({ script }) => {
        const id = 2 === snapshot.contract ? script.service ?? script.vendor : script.vendor;
        return Boolean(id && !declared.has(id));
      });
      if (missing) declareOwners(kernel, [...normalized.map(({ script }) => script), ...held.map(({ script }) => script)], ownerSource);
    };
    const callbackTools = { ...tools, getConsentReader: (script) => {
      const existing = consentReaders.get(script);
      if (existing) return existing.read;
      if (!normalized.some((entry) => entry.script === script)) return;
      const reader = { read: () => {
        if (reader.frozen) return reader.frozen;
        const entry = normalized.find((candidate) => candidate.script === script);
        if (!entry) throw new Error("Script consent reader outlived its registration");
        declareMissingVendors(kernel.getSnapshot());
        if (reader.frozen) return reader.frozen;
        const snapshot = kernel.getSnapshot();
        return script_callbacks_model_buildCallbackInfo(callbackTools, script, snapshot, script_eligibility_model_hasScriptConsent(entry, script_eligibility_model_buildReconcilePass(snapshot, tools)), elementIds.resolve(script), loadedElements.get(script.id) ?? retainedElements.get(script.id));
      } };
      consentReaders.set(script, reader);
      return reader.read;
    }, getLoadErrorReporter: (script) => (error) => {
      const entry = normalized.find((candidate) => candidate.script === script);
      if (!entry) return;
      const snapshot = kernel.getSnapshot();
      const elementId = elementIds.resolve(script);
      script_callbacks_model_invokeCallback(script, "onError", script_callbacks_model_buildCallbackInfo(callbackTools, script, snapshot, script_eligibility_model_hasScriptConsent(entry, script_eligibility_model_buildReconcilePass(snapshot, tools)), elementId, void 0, error), emit);
      emit({ action: "error", elementId, message: `Script failed: ${error.message}`, scope: "lifecycle", scriptId: script.id, source: "script-loader", timestamp: Date.now() });
    }, isReplacing: (script) => script === replacingScript, registration: ownerSource };
    const freezeConsentReader = (script) => {
      if (!consentReaders.has(script) && !script.onDispose) return;
      const current = callbackTools.getConsentReader?.(script)?.();
      const reader = consentReaders.get(script);
      if (reader) reader.frozen = current;
    };
    let unsubscribe;
    let disposed = false;
    let processing = false;
    let pendingScripts;
    let reconcileRequested = false;
    let forceReconcile = false;
    const isCurrentPass = () => !disposed && void 0 === pendingScripts && !reconcileRequested;
    const mountDeps = { elementIds, emit, getCurrentScript: (scriptId2, snapshot) => {
      const entry = normalized.find(({ script }) => script.id === scriptId2);
      return entry ? { hasConsent: script_eligibility_model_hasScriptConsent(entry, script_eligibility_model_buildReconcilePass(snapshot, tools)), script: entry.script } : void 0;
    }, getSnapshot: kernel.getSnapshot, hasDebugListener, isDisposed: () => disposed, loadedElements, nonce: options.nonce, ownedScriptIds, retainedElements, tools: callbackTools };
    let lastConsents = null;
    let lastPolicyCategories = null;
    let lastScopeMode = null;
    let lastIab = null;
    let lastRestrictions = null;
    let lastModel = null;
    let lastEvaluationPolicy = null;
    let lastVendorChoice = null;
    let lastRefusedServices = null;
    let lastVendors = null;
    let lastContract = null;
    let lastGates = null;
    let lastPolicy = null;
    let lastVendorCheck = null;
    const gatesUnchanged = (gates) => {
      if (gates === lastGates) return true;
      if (void 0 === gates || null == lastGates) return false;
      if (0 === lastGates.size) {
        for (const [key, gate] of gates) if ("purpose:necessary" !== key && gate.open) return false;
        return true;
      }
      return gates.size === lastGates.size && [...gates].every(([key, gate]) => lastGates?.get(key)?.open === gate.open);
    };
    let lastConsentPending = null;
    let lastInitFailed = null;
    const isConsentStateUnchanged = (snapshot) => {
      const effective = gateState(snapshot);
      return snapshot.contract === lastContract && gatesUnchanged(snapshot.gates) && snapshot.policy === lastPolicy && (snapshot.iabVendorCheck ?? null) === lastVendorCheck && effective.effectivePermissions === lastConsents && snapshot.policyRule.scope === lastPolicyCategories && snapshot.policyRule.scopeMode === lastScopeMode && snapshot.iab === lastIab && effective.restrictions === lastRestrictions && snapshot.model === lastModel && snapshot.evaluationPolicy === lastEvaluationPolicy && snapshot.vendorChoice === lastVendorChoice && (snapshot.refusedServices ?? null) === lastRefusedServices && snapshot.vendors === lastVendors && isConsentPending(snapshot) === lastConsentPending && isInitFailed(snapshot) === lastInitFailed;
    };
    const notifyHeldDenials = (snapshot, pass) => {
      if ("u" < typeof document) return;
      for (const entry of normalize_scripts_normalizeScripts(held.map(({ script }) => script), isVendorId)) {
        const { script } = entry;
        if (!(!isCurrentPass() || !script.observeConsentBeforeLoad || "function" != typeof script.onConsentChange || script_eligibility_model_hasScriptConsent(entry, pass))) script_callbacks_model_invokeCallback(script, "onConsentChange", script_callbacks_model_buildCallbackInfo(callbackTools, script, snapshot, false, elementIds.resolve(script)), emit);
      }
    };
    const reconcile = function(force = false) {
      let snapshot = kernel.getSnapshot();
      if (snapshot.vendors !== lastVendors) {
        declareMissingVendors(snapshot);
        snapshot = kernel.getSnapshot();
      }
      const effective = gateState(snapshot);
      const permissionsChanged = effective.effectivePermissions !== lastConsents || !gatesUnchanged(snapshot.gates);
      if (!force && isConsentStateUnchanged(snapshot)) return;
      lastContract = snapshot.contract;
      lastGates = snapshot.gates;
      lastPolicy = snapshot.policy;
      lastVendorCheck = snapshot.iabVendorCheck ?? null;
      lastVendorChoice = snapshot.vendorChoice;
      lastRefusedServices = snapshot.refusedServices ?? null;
      lastVendors = snapshot.vendors;
      lastConsents = effective.effectivePermissions;
      lastRestrictions = effective.restrictions;
      lastModel = snapshot.model;
      lastEvaluationPolicy = snapshot.evaluationPolicy;
      lastPolicyCategories = snapshot.policyRule.scope;
      lastScopeMode = snapshot.policyRule.scopeMode;
      lastIab = snapshot.iab;
      lastConsentPending = isConsentPending(snapshot);
      lastInitFailed = isInitFailed(snapshot);
      const pass = script_eligibility_model_buildReconcilePass(snapshot, tools);
      if (normalized.some((entry) => signatureExpiredBeforeMount(entry.script) && (true === entry.script.alwaysLoad || script_eligibility_model_hasScriptConsent(entry, pass)))) {
        pendingScripts ?? (pendingScripts = configured);
        return;
      }
      const batch = [];
      for (const entry of normalized) {
        const { script } = entry;
        const hasConsent = script_eligibility_model_hasScriptConsent(entry, pass);
        const eligible = true === script.alwaysLoad || hasConsent;
        const previousEligibility = eligibilityByScriptId.get(script.id);
        const previousConsent = consentByScriptId.get(script.id);
        eligibilityByScriptId.set(script.id, eligible);
        consentByScriptId.set(script.id, hasConsent);
        if (force || previousEligibility !== eligible || previousConsent !== hasConsent || (permissionsChanged || script.observeConsentBeforeLoad) && "function" == typeof script.onConsentChange) {
          if (eligible) {
            retainedElements.delete(script.id);
            mount_mountScript(mountDeps, script, snapshot, hasConsent, batch, isCurrentPass);
          } else mount_unmountScript(mountDeps, script, snapshot, hasConsent);
          if (!isCurrentPass()) break;
        }
      }
      notifyHeldDenials(snapshot, pass);
      mount_flushPendingMounts(mountDeps, batch, isCurrentPass);
      diagnostics?.notify();
    };
    diagnostics = registerScriptDiagnostics(kernel, (loaderId) => normalized.map((entry) => {
      const { script } = entry;
      const eligible = eligibilityByScriptId.get(script.id) ?? false;
      const elementId = elementIds.resolve(script);
      const retainedElement = retainedElements.get(script.id);
      const retained = !eligible && retainedElement?.isConnected && "u" > typeof document && document.getElementById(elementId) === retainedElement;
      let status = eligible ? "pending" : "blocked";
      if (retained) status = "retained";
      else if (loadedElements.has(script.id)) {
        status = statuses.get(script.id) ?? "present";
        if ((!script.src || null === loadedElements.get(script.id)) && "loading" === status) status = "loaded";
      }
      return { alwaysLoad: script.alwaysLoad ?? false, callbackOnly: isCallbackOnly(script), category: legacy_category_legacyCategoryOf(script), elementId, eligible, hasConsent: script_eligibility_model_hasScriptConsent(entry, script_eligibility_model_buildReconcilePass(kernel.getSnapshot(), tools)), id: script.id, lastEvent: lastEvents.get(script.id), loaderId, persistAfterConsentRevoked: script.persistAfterConsentRevoked ?? false, src: script.src, status, vendor: script.vendor, vendorId: script.vendorId };
    }));
    const disposeScript = (script, element = loadedElements.get(script.id) ?? retainedElements.get(script.id)) => {
      if (!script.onDispose) return;
      const current = kernel.getSnapshot();
      const snapshot = cleaningUp ? { ...current, vendors: { declared: tools.withoutOwners(kernel, ownerSource), listVersion: current.vendors?.listVersion ?? null } } : current;
      const hasConsent = consentByScriptId.get(script.id) ?? false;
      const info = script_callbacks_model_buildCallbackInfo(callbackTools, script, snapshot, hasConsent, elementIds.resolve(script), element);
      if (info.replacing) Object.defineProperty(info, "afterReplacement", { value: (effect) => replacementEffects.add(() => script_callbacks_model_invokeCallback(script, "onDispose", info, emit, effect)) });
      script_callbacks_model_invokeCallback(script, "onDispose", info, emit);
    };
    const cleanup = () => {
      const scripts = new Set(normalized.map(({ script }) => script));
      const persistentIds = new Set([...scripts].filter((script) => script.persistAfterDispose).map((script) => script.id));
      cleaningUp = true;
      pendingScripts = void 0;
      for (const script of scripts) {
        disposeScript(script);
        freezeConsentReader(script);
      }
      normalized = [];
      forgetOwners(kernel, ownerSource);
      cleaningUp = false;
      diagnostics?.dispose();
      diagnostics = void 0;
      stopWaiting?.();
      stopRemembering?.();
      for (const [scriptId2, element] of new Map([...retainedElements, ...loadedElements])) if (element) releaseScriptElement(mountDeps, scriptId2, element, persistentIds.has(scriptId2), true);
      releasePin();
      loadedElements.clear();
      retainedElements.clear();
      ownedScriptIds.clear();
      elementIds.clear();
      eligibilityByScriptId.clear();
      consentByScriptId.clear();
      consentReaders.clear();
      lastEvents.clear();
      statuses.clear();
    };
    const replaceScripts = (configuredNext) => {
      const heldBefore = held;
      const next = resolveSources(configuredNext);
      configured = configuredNext;
      staged = held.some(({ reason, script }) => "waiting" === reason && script.validate);
      if (staged) {
        held = heldBefore;
        return;
      }
      const nextScripts = new Set(next);
      const nextById = new Map(next.map((script) => [script.id, script]));
      const nextRemote = new Map(configuredNext.filter((script) => remoteObjects.has(script)).map((script) => [script.id, script]));
      const previous = new Set(normalized.map(({ script }) => script));
      const snapshot = kernel.getSnapshot();
      for (const script of previous) {
        if (nextScripts.has(script)) continue;
        const replacement = nextById.get(script.id);
        let mountedCallbackOnly = isCallbackOnly(script);
        if (loadedElements.has(script.id)) mountedCallbackOnly = null === loadedElements.get(script.id);
        else if (retainedElements.has(script.id)) mountedCallbackOnly = false;
        if (replacement && keepsRegistration(script, replacement, mountedCallbackOnly, activeRemote.has(script.id) === nextRemote.has(script.id))) {
          freezeConsentReader(script);
          consentReaders.delete(script);
          continue;
        }
        const element = loadedElements.get(script.id) ?? retainedElements.get(script.id);
        replacingScript = replacement ? script : void 0;
        try {
          mount_unmountScript(mountDeps, script, snapshot, false, true);
          disposeScript(script, element);
        } finally {
          replacingScript = void 0;
        }
        freezeConsentReader(script);
        consentReaders.delete(script);
        retainedElements.delete(script.id);
        eligibilityByScriptId.delete(script.id);
        consentByScriptId.delete(script.id);
        lastEvents.delete(script.id);
        statuses.delete(script.id);
      }
      normalized = normalize_scripts_normalizeScripts(next, isVendorId);
      activeRemote = nextRemote;
      if (!disposed) {
        registerCategories([...next, ...held.map(({ script }) => script)]);
        reconcileRequested = true;
        forceReconcile = true;
      }
    };
    const drain = () => {
      if (processing) return;
      processing = true;
      let passes = 0;
      try {
        while (pendingScripts || reconcileRequested) {
          if (disposed) break;
          passes += 1;
          if (passes > MAX_RECONCILE_PASSES) {
            shutDown();
            emit({ action: "error", message: "Script callback feedback loop detected; loader disposed", scope: "phase", scriptId: "", source: "script-loader", timestamp: Date.now() });
            break;
          }
          if (pendingScripts) {
            const next = pendingScripts;
            pendingScripts = void 0;
            replaceScripts(next);
          } else {
            const force = forceReconcile;
            reconcileRequested = false;
            forceReconcile = false;
            reconcile(force);
          }
        }
      } finally {
        if (disposed) cleanup();
        processing = false;
        const effects = [...replacementEffects];
        replacementEffects.clear();
        for (const effect of effects) effect();
      }
    };
    unsubscribe = kernel.subscribe((snapshot) => {
      syncRemote(snapshot);
      if (processing && isConsentStateUnchanged(kernel.getSnapshot())) return;
      forceReconcile || (forceReconcile = processing);
      reconcileRequested = true;
      drain();
    });
    let runtime;
    let runtimeLoad;
    let built = /* @__PURE__ */ new Map();
    const holder = /* @__PURE__ */ Symbol("remote scripts");
    let heldKeys = /* @__PURE__ */ new Set();
    const sharedKeys = /* @__PURE__ */ new WeakMap();
    const holdShared = (next) => {
      const inUse = /* @__PURE__ */ new Set();
      for (const { script } of next.values()) {
        const key = script && sharedKeys.get(script);
        if (null != key) inUse.add(key);
      }
      for (const key of heldKeys) if (!inUse.has(key)) releaseRemote(holder, key);
      heldKeys = inUse;
    };
    const keepStarted = (earlier, fresh) => {
      if (!earlier || activeRemote.get(earlier.id) !== earlier || !(loadedElements.has(earlier.id) || retainedElements.has(earlier.id))) return fresh;
      if (JSON.stringify(earlier.category) === JSON.stringify(fresh.category)) return earlier;
      const kept = { ...earlier, category: fresh.category };
      remoteObjects.add(kept);
      markRemoteScript(kept);
      copiedFrom.set(kept, copyRoot(earlier));
      const key = sharedKeys.get(earlier);
      if (void 0 !== key) sharedKeys.set(kept, key);
      remoteEntryIds.set(kept, remoteEntryIds.get(earlier) ?? earlier.id);
      return kept;
    };
    const buildRemote = (loaded) => {
      const next = /* @__PURE__ */ new Map();
      const scripts = [];
      for (const entry of remoteEntries) {
        const manifest = JSON.stringify(entry.manifest);
        const cached = built.get(entry.id);
        let script = null;
        if (cached?.manifest === manifest) ({ script } = cached);
        else {
          const parsed = loaded.parseResolvedManifest(entry.manifest);
          if (parsed.ok) {
            const fresh = shareRemote(holder, manifest, () => loaded.resolvedManifestToScript(parsed.manifest));
            sharedKeys.set(fresh, manifest);
            heldKeys.add(manifest);
            remoteObjects.add(fresh);
            markRemoteScript(fresh);
            remoteEntryIds.set(fresh, entry.id);
            script = keepStarted(cached?.script, fresh);
          } else reportRemote("error", entry.id, `Remote script ${entry.id} (${entry.integration}) does not load: ${parsed.reason}.`);
        }
        next.set(entry.id, { manifest, script });
        if (script) scripts.push(script);
      }
      built = next;
      holdShared(next);
      return scripts;
    };
    const mergedScripts = () => {
      const claimed = claimedByCode();
      const merged = [...codeScripts];
      for (const script of remoteScripts) {
        const entryId = remoteEntryIds.get(script) ?? script.id;
        if (claimed.has(entryId) || claimed.has(script.id)) {
          reportRemote("skipped", entryId, `Remote script ${entryId} does not load: a script in code loads ${entryId}, and code wins.`);
          continue;
        }
        merged.push(script);
      }
      return merged;
    };
    const setRemoteScripts = (scripts) => {
      if (disposed || 0 === scripts.length && 0 === remoteScripts.length) return;
      remoteScripts = scripts;
      pendingScripts = mergedScripts();
      try {
        drain();
      } catch (error) {
        emit({ action: "error", message: `Applying the remote script list failed: ${error instanceof Error ? error.message : String(error)}`, scope: "phase", scriptId: "", source: "script-loader", timestamp: Date.now() });
      }
    };
    const loadRemote = async (remote, entries) => {
      try {
        runtimeLoad ?? (runtimeLoad = remote.loadRuntime());
        runtime = await runtimeLoad;
      } catch (error) {
        runtimeLoad = void 0;
        reportRemote("error", "", `The manifest runtime for remote scripts failed to load, so they do not load: ${error instanceof Error ? error.message : String(error)}`);
        return;
      }
      if (!disposed && remoteEntries === entries) setRemoteScripts(buildRemote(runtime));
    };
    const applyRemote = () => {
      if (0 === remoteEntries.length || !options.remote) {
        built = /* @__PURE__ */ new Map();
        holdShared(built);
        setRemoteScripts([]);
        return;
      }
      if (runtime) return void setRemoteScripts(buildRemote(runtime));
      loadRemote(options.remote, remoteEntries);
    };
    syncRemote = (snapshot) => {
      if (!readLoad(snapshot)) return;
      applyRemote();
      registerCategories([...normalized.map(({ script }) => script), ...held.map(({ script }) => script)]);
    };
    const shutDown = () => {
      disposed = true;
      holdShared(/* @__PURE__ */ new Map());
      unsubscribe?.();
      unsubscribe = void 0;
      stopWaiting?.();
    };
    const handle = { dispose() {
      if (disposed) return;
      shutDown();
      drain();
    }, getLoadedScriptIds() {
      return Array.from(loadedElements.keys());
    }, updateScripts(next) {
      if (disposed) return;
      const previous = codeScripts;
      codeScripts = next;
      pendingScripts = mergedScripts();
      try {
        drain();
      } catch (error) {
        codeScripts = previous;
        throw error;
      }
    } };
    const resolveAgain = () => {
      if (disposed || 0 === held.length && !staged) return;
      pendingScripts ?? (pendingScripts = configured);
      try {
        drain();
      } catch (error) {
        emit({ action: "error", message: `Applying the script registry's list failed: ${error instanceof Error ? error.message : String(error)}`, scope: "phase", scriptId: "", source: "script-loader", timestamp: Date.now() });
      }
    };
    signatureSettled = resolveAgain;
    if (options.registry && "pending" === registryState.status) {
      const settle = (state) => {
        if ("pending" === state.status || "pending" !== registryState.status) return;
        registryState = state;
        stopWaiting?.();
        pinFiles(state);
        resolveAgain();
      };
      const offSnapshot = kernel.subscribe((snapshot) => {
        settle(readRegistry(snapshot));
      });
      stopWaiting = () => {
        offSnapshot();
        stopWaiting = void 0;
      };
    }
    try {
      if (remember) {
        remember(kernel.getSnapshot());
        stopRemembering = kernel.subscribe(remember);
      }
      pinFiles(registryState);
      reconcileRequested = true;
      forceReconcile = true;
      drain();
    } catch (error) {
      handle.dispose();
      throw error;
    }
    if (remoteEntries.length > 0) applyRemote();
    return handle;
  };

  // node_modules/@inth/sdk/lib/core/dist/libs/page-globals.js
  var SCRIPT_DEBUG_LISTENERS_KEY = "__inthScriptDebugListeners";
  var registered = null;
  var contractTwoGates = () => registered;

  // node_modules/@inth/sdk/lib/core/dist/libs/script-loader/debug.js
  var fallbackListeners = null;
  var debug_getListeners = function() {
    if ("u" < typeof window) {
      if (!fallbackListeners) fallbackListeners = /* @__PURE__ */ new Set();
      return fallbackListeners;
    }
    const host = window;
    const existing = host[SCRIPT_DEBUG_LISTENERS_KEY];
    if (existing) return existing;
    const listeners = /* @__PURE__ */ new Set();
    host[SCRIPT_DEBUG_LISTENERS_KEY] = listeners;
    return listeners;
  };
  var debug_dispatchScriptDebugEvent = function(event) {
    for (const listener of debug_getListeners()) try {
      listener(event);
    } catch (error) {
      console.error("Failed to handle Inth script debug event listener", error);
    }
  };
  var debug_emitScriptDebugEvent = function(event) {
    const fullEvent = { ...event, timestamp: Date.now() };
    debug_dispatchScriptDebugEvent(fullEvent);
    return fullEvent;
  };

  // node_modules/@inth/sdk/lib/core/dist/modules/script-loader/tools.js
  var contractTwoTools = { contractTwo: contractTwoGates };
  var scriptLoaderTools = { categoriesOf: has_extractConsentNamesFromCondition, debug: debug_dispatchScriptDebugEvent, declareOwners: vendors_declareOwnedVendors, deniedVendors: vendor_denial_deniedVendorIds, evaluate: has_evaluateConsent, forgetOwners: vendors_forgetOwnedVendors, gateState: category_gate_getEffectiveGateState, has: has_has, isVendorId: vendors_isValidVendorId, vendorAxisActive, withoutOwners: withoutOwnedVendors, ...contractTwoTools };

  // node_modules/@inth/sdk/lib/core/dist/modules/script-loader/index.js
  var script_loader_createScriptLoader = function(options) {
    return loader_createScriptLoaderWith(options, scriptLoaderTools);
  };

  // catalogue/analytics.json
  var analytics_default = [
    {
      key: "gainsightPx",
      label: "Gainsight PX",
      hint: "Product analytics and in-app engagements",
      category: "analytics",
      loadNote: "Gainsight PX loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "productKey",
          label: "Product key",
          help: "Copy the product key from this tool's installation settings.",
          placeholder: "AP-WORDPRESS-QA-2",
          pattern: "/^[A-Za-z0-9._:\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9._:\\-]{1,200}",
          emptyError: "Enter product key.",
          formatError: "Enter a valid product key.",
          identifies: true,
          defaultValue: ""
        }
      ],
      cleanup: {
        cookies: ["apt.uid", "apt.sid"],
        localStorage: ["apt.uid", "apt.sid"]
      },
      sampleValues: {
        productKey: "AP-WORDPRESS-QA-2"
      }
    },
    {
      key: "fullStory",
      label: "FullStory",
      hint: "Session replay and behavioral analytics",
      category: "analytics",
      loadNote: "FullStory loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "orgId",
          label: "Organization ID",
          help: "Copy the organization id from this tool's installation settings.",
          placeholder: "o-QATEST-eu1",
          pattern: "/^[A-Za-z0-9._:\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9._:\\-]{1,200}",
          emptyError: "Enter organization id.",
          formatError: "Enter a valid organization id.",
          identifies: true,
          defaultValue: ""
        }
      ],
      cleanup: {
        cookies: ["fs_uid", "fs_cid", "fs_lua"],
        sessionStorage: ["_fs_tab_id"]
      },
      sampleValues: {
        orgId: "o-QATEST-eu1"
      }
    },
    {
      key: "pendo",
      label: "Pendo",
      hint: "Product analytics and in-app guides",
      category: "analytics",
      loadNote: "Pendo loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "apiKey",
          label: "Public API key",
          help: "Copy the public api key from this tool's installation settings.",
          placeholder: "wordpress-pendo-qa",
          pattern: "/^[A-Za-z0-9._:\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9._:\\-]{1,200}",
          emptyError: "Enter public api key.",
          formatError: "Enter a valid public api key.",
          identifies: true,
          defaultValue: ""
        }
      ],
      cleanup: {
        cookies: ["_pendo_*"],
        localStorage: ["_pendo_*"]
      },
      sampleValues: {
        apiKey: "wordpress-pendo-qa"
      }
    },
    {
      key: "luckyOrange",
      label: "Lucky Orange",
      hint: "Session recordings, heatmaps, chat and surveys",
      category: "analytics",
      loadNote: "Lucky Orange loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "siteId",
          label: "Site ID",
          help: "Copy the site id from this tool's installation settings.",
          placeholder: "wordpress-lucky-orange-qa",
          pattern: "/^[A-Za-z0-9._:\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9._:\\-]{1,200}",
          emptyError: "Enter site id.",
          formatError: "Enter a valid site id.",
          identifies: true,
          defaultValue: ""
        }
      ],
      cleanup: {
        cookies: ["lo-*"],
        localStorage: ["lo-session", "lo-messenger", "lo-visitor"]
      },
      sampleValues: {
        siteId: "wordpress-lucky-orange-qa"
      }
    },
    {
      key: "gtag",
      label: "Google tag",
      hint: "Google Analytics 4, Google Ads or Floodlight",
      category: "analytics",
      loadNote: "Google loads after explicit Analytics consent for G- IDs, or Marketing consent for AW- and DC- IDs. Withdrawal stops tracking and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "id",
          label: "Measurement or tag ID",
          help: "Use G- for Google Analytics 4, AW- for Google Ads or DC- for Floodlight. Ads and Floodlight require Marketing consent.",
          placeholder: "G-ABC1234567",
          pattern: "/^(?:G-[A-Za-z0-9]{4,20}|AW-[0-9]{4,20}|DC-[0-9]{4,20})$/D",
          htmlPattern: "(?:G-[A-Za-z0-9]{4,20}|AW-[0-9]{4,20}|DC-[0-9]{4,20})",
          emptyError: "Enter measurement or tag id.",
          formatError: "Enter a valid measurement or tag id.",
          identifies: true,
          defaultValue: "",
          uppercase: true
        }
      ],
      cleanup: {
        cookies: ["_ga", "_ga_*", "_gcl_*"]
      },
      sampleValues: {
        id: "G-ABC1234567"
      }
    },
    {
      key: "ahrefsAnalytics",
      label: "Ahrefs Analytics",
      hint: "Cookieless web analytics from Ahrefs",
      category: "analytics",
      loadNote: "Ahrefs Analytics loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "key",
          label: "Project key",
          help: "Copy the project key from this tool's installation settings.",
          placeholder: "wordpress-ahrefs-qa",
          pattern: "/^[A-Za-z0-9._:\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9._:\\-]{1,200}",
          emptyError: "Enter project key.",
          formatError: "Enter a valid project key.",
          identifies: true,
          defaultValue: ""
        }
      ],
      cleanup: {},
      sampleValues: {
        key: "wordpress-ahrefs-qa"
      }
    },
    {
      key: "adobeAnalytics",
      label: "Adobe Analytics",
      hint: "Adobe Experience Platform tags",
      category: "analytics",
      loadNote: "Adobe Analytics loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "scriptUrl",
          label: "Tags embed URL",
          help: "Use the full HTTPS URL from your installation settings. This URL is public in the page source.",
          placeholder: "https://assets.adobedtm.com/wordpress-qa/launch-qa.min.js",
          pattern: '/^https:\\/\\/[^\\s<>"\\x27]{1,240}$/D',
          htmlPattern: 'https:\\/\\/[^\\s<>"\\x27]{1,240}',
          emptyError: "Enter tags embed url.",
          formatError: "Enter a valid tags embed url.",
          identifies: true,
          defaultValue: "",
          format: "url",
          required: true
        }
      ],
      cleanup: {
        cookies: ["AMCV_*", "AMCVS_*", "s_ecid", "s_sq", "s_vi", "s_fid"]
      },
      sampleValues: {
        scriptUrl: "https://assets.adobedtm.com/wordpress-qa/launch-qa.min.js"
      }
    },
    {
      key: "amplitude",
      label: "Amplitude",
      hint: "Product analytics",
      category: "analytics",
      loadNote: "Amplitude loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "apiKey",
          label: "Public API key",
          help: "Copy the public api key from this tool's installation settings.",
          placeholder: "wordpress-amplitude-qa",
          pattern: "/^[A-Za-z0-9._:\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9._:\\-]{1,200}",
          emptyError: "Enter public api key.",
          formatError: "Enter a valid public api key.",
          identifies: true,
          defaultValue: ""
        }
      ],
      cleanup: {
        cookies: ["AMP_*"],
        localStorage: ["AMP_*"]
      },
      sampleValues: {
        apiKey: "wordpress-amplitude-qa"
      }
    },
    {
      key: "cloudflareWebAnalytics",
      label: "Cloudflare Web Analytics",
      hint: "Cookieless analytics from Cloudflare",
      category: "analytics",
      loadNote: "Cloudflare Web Analytics loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "token",
          label: "Beacon token",
          help: "Copy the beacon token from this tool's installation settings.",
          placeholder: "0123456789abcdef0123456789abcdef",
          pattern: "/^[A-Za-z0-9._:\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9._:\\-]{1,200}",
          emptyError: "Enter beacon token.",
          formatError: "Enter a valid beacon token.",
          identifies: true,
          defaultValue: ""
        },
        {
          kind: "toggle",
          name: "spa",
          label: "Track client-side navigation",
          help: "Keep this on if your theme changes routes without loading a new page.",
          defaultValue: true
        }
      ],
      cleanup: {},
      sampleValues: {
        token: "0123456789abcdef0123456789abcdef",
        spa: true
      }
    },
    {
      key: "microsoft-clarity",
      label: "Microsoft Clarity",
      hint: "Session replay and heatmaps",
      category: "analytics",
      loadNote: "Microsoft Clarity loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "id",
          label: "Project ID",
          help: "In Clarity, open Settings, then Overview, and copy the project ID.",
          placeholder: "abcd1234ef",
          pattern: "/^[A-Za-z0-9]{1,64}$/D",
          htmlPattern: "[A-Za-z0-9]{1,64}",
          emptyError: "Enter a project ID.",
          formatError: "Enter a valid project ID.",
          identifies: true,
          defaultValue: ""
        }
      ],
      cleanup: {
        cookies: ["_clck", "_clsk"]
      },
      sampleValues: {
        id: "abcd1234ef"
      }
    },
    {
      key: "databuddy",
      label: "Databuddy",
      hint: "Web analytics",
      category: "analytics",
      loadNote: "Databuddy loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "clientId",
          label: "Client ID",
          help: "Copy the client id from this tool's installation settings.",
          placeholder: "wordpress-databuddy-qa",
          pattern: "/^[A-Za-z0-9._:\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9._:\\-]{1,200}",
          emptyError: "Enter client id.",
          formatError: "Enter a valid client id.",
          identifies: true,
          defaultValue: ""
        }
      ],
      cleanup: {},
      sampleValues: {
        clientId: "wordpress-databuddy-qa"
      }
    },
    {
      key: "fathomAnalytics",
      label: "Fathom Analytics",
      hint: "Privacy-friendly cookieless analytics",
      category: "analytics",
      loadNote: "Fathom Analytics loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "site",
          label: "Site ID",
          help: "Copy the site id from this tool's installation settings.",
          placeholder: "QATESTAB",
          pattern: "/^[A-Za-z0-9._:\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9._:\\-]{1,200}",
          emptyError: "Enter site id.",
          formatError: "Enter a valid site id.",
          identifies: true,
          defaultValue: ""
        }
      ],
      cleanup: {},
      sampleValues: {
        site: "QATESTAB"
      }
    },
    {
      key: "heap",
      label: "Heap",
      hint: "Autocapture product analytics",
      category: "analytics",
      loadNote: "Heap loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "envId",
          label: "Environment ID",
          help: "Copy the environment id from this tool's installation settings.",
          placeholder: "1234567890",
          pattern: "/^[0-9]{1,30}$/D",
          htmlPattern: "[0-9]{1,30}",
          emptyError: "Enter environment id.",
          formatError: "Enter a valid environment id.",
          identifies: true,
          defaultValue: ""
        }
      ],
      cleanup: {
        cookies: ["_hp2_*"],
        localStorage: ["_hp2_*"]
      },
      sampleValues: {
        envId: "1234567890"
      }
    },
    {
      key: "mixpanelAnalytics",
      label: "Mixpanel Analytics",
      hint: "Product analytics and funnels",
      category: "analytics",
      loadNote: "Mixpanel Analytics loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "token",
          label: "Project token",
          help: "Copy the project token from this tool's installation settings.",
          placeholder: "0123456789abcdef0123456789abcdef",
          pattern: "/^[A-Fa-f0-9]{32}$/D",
          htmlPattern: "[A-Fa-f0-9]{32}",
          emptyError: "Enter project token.",
          formatError: "Enter a valid project token.",
          identifies: true,
          defaultValue: ""
        }
      ],
      cleanup: {
        cookies: ["mp_*"],
        localStorage: ["mp_*"]
      },
      sampleValues: {
        token: "0123456789abcdef0123456789abcdef"
      }
    },
    {
      key: "oneDollarStats",
      label: "OneDollarStats",
      hint: "Website analytics with no API key",
      category: "analytics",
      loadNote: "OneDollarStats loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [],
      cleanup: {},
      sampleValues: {}
    },
    {
      key: "hotjar",
      label: "Hotjar",
      hint: "Heatmaps and session recordings",
      category: "analytics",
      loadNote: "Hotjar loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "siteId",
          label: "Site ID",
          help: "Copy the site id from this tool's installation settings.",
          placeholder: "1234567",
          pattern: "/^[1-9][0-9]{0,9}$/D",
          htmlPattern: "[1-9][0-9]{0,9}",
          emptyError: "Enter site id.",
          formatError: "Enter a valid site id.",
          identifies: true,
          defaultValue: "",
          format: "integer"
        }
      ],
      cleanup: {
        cookies: ["_hj*"],
        localStorage: ["hj*", "_hj*"],
        sessionStorage: ["hj*", "_hj*"]
      },
      sampleValues: {
        siteId: "1234567"
      }
    },
    {
      key: "logRocket",
      label: "LogRocket",
      hint: "Session replay and monitoring",
      category: "analytics",
      loadNote: "LogRocket loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "appId",
          label: "App ID",
          help: "Copy the app ID in organization/app format from LogRocket setup.",
          placeholder: "wordpress/qa",
          pattern: "/^[A-Za-z0-9._\\-]+\\/[A-Za-z0-9._\\-]+$/D",
          htmlPattern: "[A-Za-z0-9._\\-]+\\/[A-Za-z0-9._\\-]+",
          emptyError: "Enter app id.",
          formatError: "Enter a valid app id.",
          identifies: true,
          defaultValue: ""
        }
      ],
      cleanup: {
        cookies: ["_lr_*"],
        localStorage: ["_lr_*"]
      },
      sampleValues: {
        appId: "wordpress/qa"
      }
    },
    {
      key: "matomoAnalytics",
      label: "Matomo Analytics",
      hint: "Self-hosted or cloud web analytics",
      category: "analytics",
      loadNote: "Matomo Analytics loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "matomoUrl",
          label: "Matomo URL",
          help: "Use the full HTTPS URL from your installation settings. This URL is public in the page source.",
          placeholder: "https://analytics.example.test",
          pattern: '/^https:\\/\\/[^\\s<>"\\x27]{1,240}$/D',
          htmlPattern: 'https:\\/\\/[^\\s<>"\\x27]{1,240}',
          emptyError: "Enter matomo url.",
          formatError: "Enter a valid matomo url.",
          identifies: true,
          defaultValue: "",
          format: "url",
          required: true
        },
        {
          kind: "text",
          name: "siteId",
          label: "Site ID",
          help: "Copy the site id from this tool's installation settings.",
          placeholder: "1",
          pattern: "/^[1-9][0-9]{0,9}$/D",
          htmlPattern: "[1-9][0-9]{0,9}",
          emptyError: "Enter site id.",
          formatError: "Enter a valid site id.",
          identifies: true,
          defaultValue: "",
          format: "integer"
        }
      ],
      cleanup: {
        cookies: ["_pk_*"]
      },
      sampleValues: {
        matomoUrl: "https://analytics.example.test",
        siteId: "1"
      }
    },
    {
      key: "posthog",
      label: "PostHog",
      hint: "Product analytics",
      category: "analytics",
      loadNote: "PostHog loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "id",
          label: "Project token",
          help: "Copy the project token from this tool's installation settings.",
          placeholder: "phc_12345678901234567890123456789012",
          pattern: "/^phc_[A-Za-z0-9]{10,200}$/D",
          htmlPattern: "phc_[A-Za-z0-9]{10,200}",
          emptyError: "Enter project token.",
          formatError: "Enter a valid project token.",
          identifies: true,
          defaultValue: ""
        },
        {
          kind: "choice",
          name: "region",
          label: "Data region",
          help: "Use the region where your PostHog project was created.",
          defaultValue: "eu",
          identifies: true,
          options: [
            {
              value: "eu",
              label: "EU",
              help: "eu.posthog.com"
            },
            {
              value: "us",
              label: "US",
              help: "us.posthog.com"
            }
          ]
        }
      ],
      cleanup: {
        cookies: ["ph_*"],
        localStorage: ["ph_*"],
        sessionStorage: ["ph_*"]
      },
      sampleValues: {
        id: "phc_12345678901234567890123456789012",
        region: "eu"
      }
    },
    {
      key: "promptwatch",
      label: "Promptwatch",
      hint: "AI traffic analytics",
      category: "analytics",
      loadNote: "Promptwatch loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "projectId",
          label: "Project ID",
          help: "Copy the project id from this tool's installation settings.",
          placeholder: "wordpress-promptwatch-qa",
          pattern: "/^[A-Za-z0-9._:\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9._:\\-]{1,200}",
          emptyError: "Enter project id.",
          formatError: "Enter a valid project id.",
          identifies: true,
          defaultValue: ""
        }
      ],
      cleanup: {},
      sampleValues: {
        projectId: "wordpress-promptwatch-qa"
      }
    },
    {
      key: "pirsch",
      label: "Pirsch",
      hint: "Privacy-friendly cookieless analytics",
      category: "analytics",
      loadNote: "Pirsch loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "identificationCode",
          label: "Identification code",
          help: "Copy the identification code from this tool's installation settings.",
          placeholder: "wordpress-pirsch-qa",
          pattern: "/^[A-Za-z0-9._:\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9._:\\-]{1,200}",
          emptyError: "Enter identification code.",
          formatError: "Enter a valid identification code.",
          identifies: true,
          defaultValue: ""
        }
      ],
      cleanup: {},
      sampleValues: {
        identificationCode: "wordpress-pirsch-qa"
      }
    },
    {
      key: "sentry",
      label: "Sentry",
      hint: "Error monitoring after consent",
      category: "analytics",
      loadNote: "Error monitoring starts only after an explicit Analytics opt-in. Session Replay is off. Withdrawal stops monitoring and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "dsn",
          label: "Public DSN",
          help: "Copy the public client DSN from Sentry project settings. Do not enter an auth token or secret key.",
          placeholder: "https://public123@o123.ingest.sentry.io/456",
          pattern: "/^https:\\/\\/[A-Za-z0-9]+@[A-Za-z0-9.\\-]+\\/[0-9]{1,30}$/D",
          htmlPattern: "https:\\/\\/[A-Za-z0-9]+@[A-Za-z0-9.\\-]+\\/[0-9]{1,30}",
          emptyError: "Enter public dsn.",
          formatError: "Enter a valid public dsn.",
          identifies: true,
          defaultValue: ""
        }
      ],
      cleanup: {
        sessionStorage: ["sentryReplaySession"]
      },
      sampleValues: {
        dsn: "https://public123@o123.ingest.sentry.io/456"
      }
    },
    {
      key: "rybbitAnalytics",
      label: "Rybbit Analytics",
      hint: "Privacy-friendly web analytics",
      category: "analytics",
      loadNote: "Rybbit Analytics loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "siteId",
          label: "Site ID",
          help: "Copy the site id from this tool's installation settings.",
          placeholder: "12345",
          pattern: "/^[A-Za-z0-9._:\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9._:\\-]{1,200}",
          emptyError: "Enter site id.",
          formatError: "Enter a valid site id.",
          identifies: true,
          defaultValue: ""
        },
        {
          kind: "text",
          name: "analyticsHost",
          label: "Self-hosted analytics URL",
          help: "Use the full HTTPS URL from your installation settings. This URL is public in the page source.",
          placeholder: "https://analytics.example.test",
          pattern: '/^https:\\/\\/[^\\s<>"\\x27]{1,240}$/D',
          htmlPattern: 'https:\\/\\/[^\\s<>"\\x27]{1,240}',
          emptyError: "Enter self-hosted analytics url.",
          formatError: "Enter a valid self-hosted analytics url.",
          identifies: true,
          defaultValue: "",
          format: "url",
          required: false
        }
      ],
      cleanup: {},
      sampleValues: {
        siteId: "12345",
        analyticsHost: ""
      }
    },
    {
      key: "plausibleAnalytics",
      label: "Plausible Analytics",
      hint: "Cookieless web analytics",
      category: "analytics",
      loadNote: "Plausible Analytics loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "scriptId",
          label: "Script ID",
          help: "Your Plausible snippet loads pa-<script ID>.js. Copy the part between pa- and .js.",
          placeholder: "AbC123xYz",
          pattern: "/^[A-Za-z0-9_\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_\\-]{1,200}",
          emptyError: "Enter script id.",
          formatError: "Enter a valid script id.",
          identifies: true,
          defaultValue: ""
        }
      ],
      cleanup: {},
      sampleValues: {
        scriptId: "AbC123xYz"
      }
    },
    {
      key: "statableAnalytics",
      label: "Statable",
      hint: "Cookieless web analytics",
      category: "analytics",
      loadNote: "Statable loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "siteId",
          label: "Site ID",
          help: "Copy the site id from this tool's installation settings.",
          placeholder: "12345",
          pattern: "/^[1-9][0-9]{0,14}$/D",
          htmlPattern: "[1-9][0-9]{0,14}",
          emptyError: "Enter site id.",
          formatError: "Enter a valid site id.",
          identifies: true,
          defaultValue: "",
          format: "integer"
        }
      ],
      cleanup: {},
      sampleValues: {
        siteId: "12345"
      }
    },
    {
      key: "umamiAnalytics",
      label: "Umami Analytics",
      hint: "Open-source cookieless analytics",
      category: "analytics",
      loadNote: "Umami Analytics loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "websiteId",
          label: "Website ID",
          help: "Copy the website id from this tool's installation settings.",
          placeholder: "12345678-1234-1234-1234-123456789012",
          pattern: "/^[A-Za-z0-9._:\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9._:\\-]{1,200}",
          emptyError: "Enter website id.",
          formatError: "Enter a valid website id.",
          identifies: true,
          defaultValue: ""
        },
        {
          kind: "text",
          name: "scriptUrl",
          label: "Self-hosted tracker URL",
          help: "Use the full HTTPS URL from your installation settings. This URL is public in the page source.",
          placeholder: "https://analytics.example.test/script.js",
          pattern: '/^https:\\/\\/[^\\s<>"\\x27]{1,240}$/D',
          htmlPattern: 'https:\\/\\/[^\\s<>"\\x27]{1,240}',
          emptyError: "Enter self-hosted tracker url.",
          formatError: "Enter a valid self-hosted tracker url.",
          identifies: true,
          defaultValue: "",
          format: "url",
          required: false
        }
      ],
      cleanup: {},
      sampleValues: {
        websiteId: "12345678-1234-1234-1234-123456789012",
        scriptUrl: ""
      }
    },
    {
      key: "vercelAnalytics",
      label: "Vercel Analytics",
      hint: "Vercel web analytics",
      category: "analytics",
      loadNote: "Vercel Analytics loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "dsn",
          label: "Public project DSN",
          help: "Enable Web Analytics on a Vercel project, then copy its public project DSN. WordPress requires this so reporting works when the site is hosted outside Vercel.",
          placeholder: "wordpress-vercel-qa",
          pattern: "/^[A-Za-z0-9._:\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9._:\\-]{1,200}",
          emptyError: "Enter public project dsn.",
          formatError: "Enter a valid public project dsn.",
          identifies: true,
          defaultValue: ""
        },
        {
          kind: "text",
          name: "endpoint",
          label: "Custom ingestion endpoint",
          help: "Leave blank to use the project DSN. Use a full HTTPS endpoint only when you have configured a collector or proxy for this project.",
          placeholder: "https://analytics.example.test/collect",
          pattern: '/^https:\\/\\/[^\\s<>"\\x27]{1,240}$/D',
          htmlPattern: 'https:\\/\\/[^\\s<>"\\x27]{1,240}',
          format: "url",
          required: false,
          identifies: true,
          defaultValue: "",
          emptyError: "Enter an ingestion endpoint.",
          formatError: "Enter a full HTTPS ingestion endpoint."
        }
      ],
      cleanup: {},
      sampleValues: {
        dsn: "wordpress-vercel-qa",
        endpoint: ""
      }
    },
    {
      key: "vercelSpeedInsights",
      label: "Vercel Speed Insights",
      hint: "Web Vitals reports",
      category: "analytics",
      loadNote: "Vercel Speed Insights loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "dsn",
          label: "Public project DSN",
          help: "Enable Speed Insights on a Vercel project, then copy its public project DSN. WordPress requires this so reporting works when the site is hosted outside Vercel.",
          placeholder: "wordpress-vercel-speed-qa",
          pattern: "/^[A-Za-z0-9._:\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9._:\\-]{1,200}",
          emptyError: "Enter public project dsn.",
          formatError: "Enter a valid public project dsn.",
          identifies: true,
          defaultValue: ""
        },
        {
          kind: "text",
          name: "endpoint",
          label: "Custom ingestion endpoint",
          help: "Leave blank to use the project DSN. Use a full HTTPS endpoint only when you have configured a collector or proxy for this project.",
          placeholder: "https://analytics.example.test/collect",
          pattern: '/^https:\\/\\/[^\\s<>"\\x27]{1,240}$/D',
          htmlPattern: 'https:\\/\\/[^\\s<>"\\x27]{1,240}',
          format: "url",
          required: false,
          identifies: true,
          defaultValue: "",
          emptyError: "Enter an ingestion endpoint.",
          formatError: "Enter a full HTTPS ingestion endpoint."
        }
      ],
      cleanup: {},
      sampleValues: {
        dsn: "wordpress-vercel-speed-qa",
        endpoint: ""
      }
    },
    {
      key: "revnu",
      label: "Revnu",
      hint: "Product and revenue analytics",
      category: "analytics",
      loadNote: "Revnu loads after an explicit Analytics opt-in. Withdrawal stops loading and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "siteKey",
          label: "Site key",
          help: "Copy the public site key from your Revnu installation settings.",
          placeholder: "rk_a1b2c3d4e5f6",
          pattern: "/^rk_[A-Za-z0-9_\\-]{1,128}$/D",
          htmlPattern: "rk_[A-Za-z0-9_\\-]{1,128}",
          emptyError: "Enter site key.",
          formatError: "Enter a valid Revnu site key starting with rk_.",
          identifies: true,
          defaultValue: ""
        }
      ],
      cleanup: {},
      sampleValues: {
        siteKey: "rk_a1b2c3d4e5f6"
      }
    }
  ];

  // node_modules/@inth/sdk/lib/core/dist/manifest-runtime/types.js
  var VENDOR_MANIFEST_KIND = "inth.vendor-manifest";
  var VENDOR_MANIFEST_SCHEMA_VERSION = 1;
  var vendorManifestContract = { kind: VENDOR_MANIFEST_KIND, schemaVersion: VENDOR_MANIFEST_SCHEMA_VERSION };
  var RUNTIME_VALUE_KIND = "inth.runtime-value";
  var runtimeDateValue = { kind: RUNTIME_VALUE_KIND, value: "date" };
  var runtimeTimestampValue = { kind: RUNTIME_VALUE_KIND, value: "timestamp" };

  // node_modules/@inth/sdk/lib/core/dist/manifest-runtime/consent-mapping.js
  var consent_mapping_mapConsentState = function(mapping, consents) {
    const result = {};
    for (const [category, vendorTypes] of Object.entries(mapping)) {
      const isGranted = consents[category];
      for (const vendorType of vendorTypes) result[vendorType] = isGranted ? "granted" : "denied";
    }
    return result;
  };

  // node_modules/@inth/sdk/lib/core/dist/manifest-runtime/vendor-consent.js
  var ALL_DENIED = Object.freeze({ analytics: false, experience: false, functionality: false, marketing: false, necessary: true });
  var vendor_consent_signalConsents = function(info) {
    return info.vendor?.granted === false ? ALL_DENIED : info.consents;
  };

  // node_modules/@inth/sdk/lib/core/dist/manifest-runtime/runtime.js
  var runtime_isRuntimeValue = function(value) {
    if (null === value || "object" != typeof value || Array.isArray(value)) return false;
    const candidate = value;
    return candidate.kind === RUNTIME_VALUE_KIND && ("date" === candidate.value || "timestamp" === candidate.value);
  };
  var runtime_resolveRuntimeValue = function(value) {
    if ("date" === value.value) return /* @__PURE__ */ new Date();
    return Date.now();
  };
  var runtime_cloneStepValue = function cloneStepValue(value) {
    if (runtime_isRuntimeValue(value)) return runtime_resolveRuntimeValue(value);
    if (value instanceof Date) return new Date(value);
    if (Array.isArray(value)) return value.map((item) => cloneStepValue(item));
    if (null !== value && "object" == typeof value) return Object.fromEntries(Object.entries(value).map(([key, nestedValue]) => [key, cloneStepValue(nestedValue)]));
    return value;
  };
  var runtime_isRecord = function(value) {
    return null !== value && "object" == typeof value && !Array.isArray(value);
  };
  var runtime_getPathTarget = function(root, path) {
    if (0 === path.length) return;
    let target = root;
    for (const segment of path.slice(0, -1)) {
      const next = target[segment];
      if (null === next || "object" != typeof next) return;
      target = next;
    }
    return { key: path[path.length - 1], target };
  };
  var runtime_resolveQueueTarget = function(root, queue, owner) {
    if ("global" in queue && "string" == typeof queue.global) {
      const queueTarget2 = root[queue.global];
      return Array.isArray(queueTarget2) ? queueTarget2 : void 0;
    }
    if (!owner) return;
    const queueProperty = queue.property;
    const queueTarget = owner[queueProperty];
    return Array.isArray(queueTarget) ? queueTarget : void 0;
  };
  var runtime_executeStep = function(step) {
    var _a;
    const win = window;
    switch (step.type) {
      case "setGlobal": {
        const shouldSet = false !== step.ifUndefined;
        if (shouldSet && void 0 !== win[step.name]) break;
        if (step.keepExistingQueue && Array.isArray(win[step.name])) break;
        win[step.name] = runtime_cloneStepValue(step.value);
        break;
      }
      case "defineQueueFunction": {
        const shouldSet = false !== step.ifUndefined;
        if (shouldSet && void 0 !== win[step.name]) break;
        win[step.name] = function queueFunction() {
          const queueTarget = win[step.queue];
          if (!Array.isArray(queueTarget)) return;
          if ("array" === step.pushStyle) return void queueTarget.push(Array.from(arguments));
          queueTarget.push(arguments);
        };
        break;
      }
      case "defineStubFunction": {
        const shouldSet = false !== step.ifUndefined;
        if (shouldSet && void 0 !== win[step.name]) break;
        const stub = function() {
          const self = win[step.name];
          const dispatcher = self && step.dispatchProperty ? self[step.dispatchProperty] : void 0;
          const runtimeArgs = Array.from(arguments);
          if ("function" == typeof dispatcher) return void dispatcher.apply(self, runtimeArgs);
          const queueTarget = runtime_resolveQueueTarget(win, step.queue, self);
          if (!queueTarget) return;
          if ("array" === step.queueFormat) return void queueTarget.push(runtimeArgs);
          if ("timestampedArguments" === step.queueFormat) return void queueTarget.push([arguments, Date.now()]);
          queueTarget.push(arguments);
        };
        win[step.name] = stub;
        const stubRecord = stub;
        if ("property" in step.queue && "string" == typeof step.queue.property) {
          const queueProperty = step.queue.property;
          if (void 0 === stubRecord[queueProperty]) stubRecord[queueProperty] = [];
        }
        for (const alias of step.aliases ?? []) win[alias] = stub;
        for (const selfReference of step.selfReferences ?? []) stubRecord[selfReference] = stub;
        for (const [key, value] of Object.entries(step.properties ?? {})) stubRecord[key] = runtime_cloneStepValue(value);
        break;
      }
      case "callGlobal": {
        const target = win[step.global];
        if (!target) break;
        const args = step.literalArgs ? JSON.parse(JSON.stringify(step.args ?? [])) : (step.args ?? []).map((arg) => runtime_cloneStepValue(arg));
        if (step.method) {
          const objectTarget = target;
          const method = objectTarget[step.method];
          if ("function" == typeof method) method.apply(objectTarget, args);
        } else if ("function" == typeof target) target(...args);
        break;
      }
      case "pushToQueue": {
        const queueTarget = win[step.queue];
        if (Array.isArray(queueTarget)) queueTarget.push(runtime_cloneStepValue(step.value));
        break;
      }
      case "setGlobalPath": {
        const [rootGlobal] = step.path;
        if (step.ifGlobalIsQueue && (!rootGlobal || !Array.isArray(win[rootGlobal]))) break;
        const pathTarget = runtime_getPathTarget(win, step.path);
        if (!pathTarget) break;
        if (step.ifUndefined && void 0 !== pathTarget.target[pathTarget.key]) break;
        pathTarget.target[pathTarget.key] = runtime_cloneStepValue(step.value);
        break;
      }
      case "defineQueueMethods": {
        const target = win[step.target];
        if (null === target || "object" != typeof target && "function" != typeof target) break;
        if (!step.queue && !Array.isArray(target)) break;
        const targetRecord = target;
        for (const methodName of step.methods) if (!step.preserveExisting || "function" != typeof targetRecord[methodName]) targetRecord[methodName] = (...args) => {
          const queueTarget = runtime_resolveQueueTarget(win, step.queue ?? { global: step.target }, targetRecord);
          if (!queueTarget) return;
          if ("methodCall" === step.queueFormat || "wrappedMethodCall" === step.queueFormat || "voidMethodCall" === step.queueFormat) {
            const promise = new Promise((resolve) => {
              queueTarget.push({ args, name: methodName, resolve });
            });
            if ("wrappedMethodCall" === step.queueFormat) return { promise };
            if ("voidMethodCall" === step.queueFormat) return;
            return promise;
          }
          if ("callback" === step.queueFormat) return void queueTarget.push({ fn: () => {
            const latestTarget = win[step.target];
            if (null === latestTarget || "object" != typeof latestTarget && "function" != typeof latestTarget) return;
            const method = latestTarget[methodName];
            if ("function" == typeof method) method.apply(latestTarget, args);
          }, name: methodName });
          queueTarget.push("nameAndArgs" === step.queueFormat ? [methodName, args] : [methodName, ...args]);
          return step.returnTarget ? targetRecord : void 0;
        };
        break;
      }
      case "defineQueueClass": {
        const target = win[step.target];
        if (null === target || "object" != typeof target && "function" != typeof target) break;
        const queueProperty = step.queueProperty ?? "_q";
        const QueueClass = function() {
          this[queueProperty] = [];
        };
        const prototype = QueueClass.prototype;
        for (const methodName of step.methods) prototype[methodName] = function queuedHelperMethod(...args) {
          const queueTarget = this[queueProperty];
          if (Array.isArray(queueTarget)) queueTarget.push({ args, name: methodName });
          return this;
        };
        target[step.name] = QueueClass;
        break;
      }
      case "defineGlobalMethods": {
        const target = win[step.target];
        if (null === target || "object" != typeof target && "function" != typeof target) break;
        if (step.ifGlobalIsQueue && !Array.isArray(target)) break;
        const targetRecord = target;
        for (const method of step.methods) targetRecord[method.name] = "return" === method.behavior ? () => runtime_cloneStepValue(method.value) : () => {
        };
        break;
      }
      case "setCookie":
        document.cookie = step.cookie;
        break;
      case "defineQueueProxy": {
        if (win[step.name]) break;
        win[_a = step.queue] || (win[_a] = []);
        const queue = () => win[step.queue];
        win[step.name] = new Proxy({}, { get(target, method) {
          if ("string" != typeof method || "then" === method || "toJSON" === method || method in target) return target[method];
          if ("push" === method) return (...items) => queue()?.push(...items);
          return (...args) => {
            const callback = "function" == typeof args.at(-1) ? args.pop() : void 0;
            return new Promise((resolve) => {
              queue()?.push([method, ...args, (result) => {
                callback?.(result);
                resolve(result);
              }]);
            });
          };
        } });
        break;
      }
      case "constructGlobal": {
        const Constructor = win[step.constructor];
        if ("function" != typeof Constructor) break;
        const args = (step.args ?? []).map((arg) => runtime_cloneStepValue(arg));
        if (step.copyAssignedValueToArgProperty) {
          const firstArg = args[0];
          const targetOptions = runtime_isRecord(firstArg) ? firstArg : {};
          targetOptions[step.copyAssignedValueToArgProperty] = win[step.assignTo];
          if (!runtime_isRecord(firstArg)) args.unshift(targetOptions);
        }
        win[step.assignTo] = new Constructor(...args);
        break;
      }
      case "loadScript":
        break;
    }
  };
  var runtime_executePhaseSteps = function(steps, context) {
    if (0 === steps.length) return;
    debug_emitScriptDebugEvent({ action: "phase_start", callback: context.callback, data: { stepCount: steps.length }, elementId: context.elementId, hasConsent: context.hasConsent, message: `Manifest phase ${context.phase} started`, phase: context.phase, scope: "phase", scriptId: context.scriptId, source: "manifest-runtime" });
    for (const [stepIndex, step] of steps.entries()) try {
      runtime_executeStep(step);
      debug_emitScriptDebugEvent({ action: "step_executed", callback: context.callback, elementId: context.elementId, hasConsent: context.hasConsent, message: `Executed ${step.type}`, phase: context.phase, scope: "step", scriptId: context.scriptId, source: "manifest-runtime", stepIndex, stepType: step.type });
    } catch (error) {
      debug_emitScriptDebugEvent({ action: "step_error", callback: context.callback, data: { error: error instanceof Error ? error.message : "string" == typeof error ? error : "Unknown error" }, elementId: context.elementId, hasConsent: context.hasConsent, message: `Failed to execute ${step.type}`, phase: context.phase, scope: "step", scriptId: context.scriptId, source: "manifest-runtime", stepIndex, stepType: step.type });
      throw error;
    }
    debug_emitScriptDebugEvent({ action: "phase_complete", callback: context.callback, data: { stepCount: steps.length }, elementId: context.elementId, hasConsent: context.hasConsent, message: `Manifest phase ${context.phase} completed`, phase: context.phase, scope: "phase", scriptId: context.scriptId, source: "manifest-runtime" });
  };
  var runtime_partitionConsentIds = function(mapping, consents) {
    const allowedConsentIds = [];
    const deniedConsentIds = [];
    for (const [category, consentIds] of Object.entries(mapping)) {
      const isGranted = consents[category];
      for (const consentId of consentIds) (isGranted ? allowedConsentIds : deniedConsentIds).push(consentId);
    }
    return { allowedConsentIds, deniedConsentIds };
  };
  var runtime_getConsentSignalSteps = function(resolvedManifest, mode, info) {
    if (!resolvedManifest.consentMapping || !resolvedManifest.consentSignal) return [];
    const consents = vendor_consent_signalConsents(info);
    const mapState = (mapping) => ({ ...consent_mapping_mapConsentState(mapping, consents), ..."default" === mode && info.vendor?.granted !== false ? resolvedManifest.consentSignalDefaults : void 0 });
    switch (resolvedManifest.consentSignal) {
      case "gtag":
        return [{ args: ["consent", mode, mapState(resolvedManifest.consentMapping)], global: resolvedManifest.consentSignalTarget ?? "gtag", type: "callGlobal" }];
      case "clarity":
        return [{ args: ["consentv2", mapState(resolvedManifest.consentMapping)], global: resolvedManifest.consentSignalTarget ?? "clarity", type: "callGlobal" }];
      case "rudderstack": {
        const partition = runtime_partitionConsentIds(resolvedManifest.consentMapping, consents);
        return [{ args: [{ consentManagement: { allowedConsentIds: partition.allowedConsentIds, deniedConsentIds: partition.deniedConsentIds, enabled: true, provider: "custom" } }], global: resolvedManifest.consentSignalTarget ?? "rudderanalytics", method: "consent", type: "callGlobal" }];
      }
      case "hubspot": {
        const mapped = consent_mapping_mapConsentState(resolvedManifest.consentMapping, consents);
        const state = Object.fromEntries(Object.entries(mapped).map(([purpose, value]) => [purpose, "granted" === value]));
        return [{ args: [["setHubSpotConsent", state]], global: resolvedManifest.consentSignalTarget ?? "_hsp", method: "push", type: "callGlobal" }];
      }
    }
  };
  var runtime_manifestServerStart = function(resolvedManifest, manifestOnBeforeLoad, inlineStepsStart) {
    if (!(resolvedManifest.loadScript && inlineStepsStart)) return;
    return (info, started) => started.onBeforeLoad === manifestOnBeforeLoad ? inlineStepsStart([...resolvedManifest.bootstrapSteps, ...runtime_getConsentSignalSteps(resolvedManifest, "default", info), ...resolvedManifest.setupSteps, ...info.hasConsent ? resolvedManifest.onBeforeLoadGrantedSteps : resolvedManifest.onBeforeLoadDeniedSteps]) : void 0;
  };
  var ownCopies = (resolvedManifest) => {
    const { category, loadScript } = resolvedManifest;
    return { attributes: loadScript?.attributes ? { ...loadScript.attributes } : void 0, category: "object" == typeof category ? structuredClone(category) : category };
  };
  var lastConsentByElement = /* @__PURE__ */ new WeakMap();
  var mappedConsentCategories = (category, consentMapping) => {
    if (!consentMapping) return;
    const declared = category_condition_categoryConditionNames(category);
    if (declared?.some((name) => "necessary" !== name)) return;
    const categories = Object.keys(consentMapping).filter((key) => isCategoryName(key));
    return categories.length > 0 ? categories : void 0;
  };
  var runtime_manifestToScript = function(resolvedManifest, inlineStepsStart) {
    const hasConsentMapping = !!(resolvedManifest.consentMapping && resolvedManifest.consentSignal);
    const hasLoadConsentBranches = !!(resolvedManifest.onLoadGrantedSteps.length > 0 || resolvedManifest.onLoadDeniedSteps.length > 0);
    const hasConsentLifecycle = !!(resolvedManifest.onConsentChangeSteps.length > 0 || resolvedManifest.onConsentGrantedSteps.length > 0 || resolvedManifest.onConsentDeniedSteps.length > 0 || hasConsentMapping);
    let lastHasConsent;
    const readLastConsent = (info) => info.element ? lastConsentByElement.get(info.element) : lastHasConsent;
    const recordLastConsent = (info, value) => {
      if (info.element) lastConsentByElement.set(info.element, value);
      lastHasConsent = value;
    };
    const script = { alwaysLoad: resolvedManifest.alwaysLoad, async: resolvedManifest.loadScript?.async, ...ownCopies(resolvedManifest), callbackOnly: resolvedManifest.loadScript ? void 0 : true, consentCategories: mappedConsentCategories(resolvedManifest.category, resolvedManifest.consentMapping), defer: resolvedManifest.loadScript?.defer, fetchPriority: resolvedManifest.loadScript?.fetchPriority, id: resolvedManifest.vendor, integration: resolvedManifest.vendor, persistAfterConsentRevoked: resolvedManifest.persistAfterConsentRevoked, src: resolvedManifest.loadScript?.src, target: resolvedManifest.target, vendor: resolvedManifest.vendor, vendorDetails: resolvedManifest.vendorDetails };
    if (resolvedManifest.bootstrapSteps.length > 0 || resolvedManifest.setupSteps.length > 0 || resolvedManifest.onBeforeLoadGrantedSteps.length > 0 || resolvedManifest.onBeforeLoadDeniedSteps.length > 0 || hasConsentLifecycle) script.onBeforeLoad = (info) => {
      recordLastConsent(info, info.hasConsent);
      if (info.startedOnServer) return;
      const baseContext = { callback: "onBeforeLoad", elementId: info.elementId, hasConsent: info.hasConsent, scriptId: resolvedManifest.vendor };
      runtime_executePhaseSteps(resolvedManifest.bootstrapSteps, { ...baseContext, phase: "bootstrap" });
      runtime_executePhaseSteps(runtime_getConsentSignalSteps(resolvedManifest, "default", info), { ...baseContext, phase: "consent-default" });
      runtime_executePhaseSteps(resolvedManifest.setupSteps, { ...baseContext, phase: "setup" });
      runtime_executePhaseSteps(info.hasConsent ? resolvedManifest.onBeforeLoadGrantedSteps : resolvedManifest.onBeforeLoadDeniedSteps, { ...baseContext, phase: info.hasConsent ? "onBeforeLoadGranted" : "onBeforeLoadDenied" });
    };
    script.serverStart = runtime_manifestServerStart(resolvedManifest, script.onBeforeLoad, inlineStepsStart);
    if (resolvedManifest.afterLoadSteps.length > 0 || hasLoadConsentBranches) script.onLoad = (info) => {
      const baseContext = { callback: "onLoad", elementId: info.elementId, hasConsent: info.hasConsent, scriptId: resolvedManifest.vendor };
      runtime_executePhaseSteps(resolvedManifest.afterLoadSteps, { ...baseContext, phase: "afterLoad" });
      if (info.hasConsent && resolvedManifest.onLoadGrantedSteps.length > 0) {
        recordLastConsent(info, true);
        runtime_executePhaseSteps(resolvedManifest.onLoadGrantedSteps, { ...baseContext, phase: "onLoadGranted" });
      } else if (!info.hasConsent && resolvedManifest.onLoadDeniedSteps.length > 0) {
        recordLastConsent(info, false);
        runtime_executePhaseSteps(resolvedManifest.onLoadDeniedSteps, { ...baseContext, phase: "onLoadDenied" });
      }
    };
    if (hasConsentLifecycle) script.onConsentChange = (info) => {
      const consentChanged = readLastConsent(info) !== info.hasConsent;
      recordLastConsent(info, info.hasConsent);
      const baseContext = { callback: "onConsentChange", elementId: info.elementId, hasConsent: info.hasConsent, scriptId: resolvedManifest.vendor };
      runtime_executePhaseSteps(runtime_getConsentSignalSteps(resolvedManifest, "update", info), { ...baseContext, phase: "consent-update" });
      if (resolvedManifest.onConsentChangeSteps.length > 0) runtime_executePhaseSteps(resolvedManifest.onConsentChangeSteps, { ...baseContext, phase: "onConsentChange" });
      if (!consentChanged) return;
      if (info.hasConsent && resolvedManifest.onConsentGrantedSteps.length > 0) runtime_executePhaseSteps(resolvedManifest.onConsentGrantedSteps, { ...baseContext, phase: "onConsentGranted" });
      else if (!info.hasConsent && resolvedManifest.onConsentDeniedSteps.length > 0) runtime_executePhaseSteps(resolvedManifest.onConsentDeniedSteps, { ...baseContext, phase: "onConsentDenied" });
    };
    return script;
  };
  var runtime_createManifestScriptFactory = function(inlineStepsStart) {
    return (resolvedManifest) => runtime_manifestToScript(resolvedManifest, inlineStepsStart);
  };
  var resolvedManifestToScript = runtime_createManifestScriptFactory();

  // node_modules/@inth/integrations/dist/engine/inline-start-browser.js
  var inline_start_browser_inlineStepsStart = function(_steps) {
  };

  // node_modules/@inth/integrations/dist/engine/runtime.js
  var resolvedManifestToScript2 = runtime_createManifestScriptFactory(inline_start_browser_inlineStepsStart);

  // node_modules/@inth/integrations/dist/engine/compile-manifest.js
  var EXACT_PLACEHOLDER_PATTERN = /^\{\{(?<capture1>[A-Za-z0-9_]+)\}\}$/u;
  var PLACEHOLDER_PATTERN = /\{\{(?<capture1>[A-Za-z0-9_]+)\}\}/gu;
  var compile_manifest_getConfigValue = function(config, key) {
    if (!(key in config)) throw new Error(`Missing manifest interpolation value for '${key}'.`);
    const value = config[key];
    if ("function" == typeof value) throw new Error(`Manifest interpolation value for '${key}' must be serializable.`);
    return value;
  };
  var compile_manifest_stringifyInterpolatedValue = function(value, key) {
    if (void 0 === value) throw new Error(`Missing manifest interpolation value for '${key}'.`);
    if ("string" == typeof value) return value;
    if (null === value) return "null";
    if ("object" == typeof value) return JSON.stringify(value);
    return String(value);
  };
  var compile_manifest_interpolateString = function(template, config) {
    const exactMatch = template.match(EXACT_PLACEHOLDER_PATTERN);
    if (exactMatch) return compile_manifest_getConfigValue(config, exactMatch[1]);
    return template.replace(PLACEHOLDER_PATTERN, (_match, key) => {
      const value = compile_manifest_getConfigValue(config, key);
      return compile_manifest_stringifyInterpolatedValue(value, key);
    });
  };
  var compile_manifest_interpolateValue = function interpolateValue(value, config) {
    if ("string" == typeof value) return compile_manifest_interpolateString(value, config);
    if (Array.isArray(value)) return value.map((item) => interpolateValue(item, config));
    if (null !== value && "object" == typeof value) {
      const result = {};
      for (const [key, nestedValue] of Object.entries(value)) {
        const interpolated = interpolateValue(nestedValue, config);
        if (void 0 !== interpolated) result[key] = interpolated;
      }
      return result;
    }
    return value;
  };
  var compile_manifest_interpolateSteps = function(steps, config) {
    if (!steps) return [];
    return steps.map((step) => compile_manifest_interpolateValue(step, config));
  };
  var compile_manifest_extractInstallArtifacts = function(install) {
    const loadScriptSteps = install.filter((step) => "loadScript" === step.type);
    if (loadScriptSteps.length > 1) throw new Error("Vendor manifests may only declare a single loadScript step in install.");
    if (1 === loadScriptSteps.length) {
      const loadScript = loadScriptSteps[0];
      if ("string" != typeof loadScript.src || 0 === loadScript.src.trim().length) throw new Error("loadScript steps must include a non-empty src after manifest interpolation.");
      return {
        loadScript,
        setupSteps: install.filter((step) => "loadScript" !== step.type)
      };
    }
    return {
      setupSteps: install
    };
  };
  var compile_manifest_validateManifestContract = function(manifest) {
    if (manifest.kind !== VENDOR_MANIFEST_KIND) throw new Error(`Unsupported manifest kind '${String(manifest.kind)}'. Expected '${VENDOR_MANIFEST_KIND}'.`);
    if (manifest.schemaVersion !== VENDOR_MANIFEST_SCHEMA_VERSION) throw new Error(`Unsupported manifest schema version '${String(manifest.schemaVersion)}'. Expected '${VENDOR_MANIFEST_SCHEMA_VERSION}'.`);
  };
  var compile_manifest_compileManifest = function(manifest, config = {}) {
    compile_manifest_validateManifestContract(manifest);
    const bootstrapSteps = compile_manifest_interpolateSteps(manifest.bootstrap, config);
    const install = compile_manifest_interpolateSteps(manifest.install, config);
    const { loadScript, setupSteps: setupSteps2 } = compile_manifest_extractInstallArtifacts(install);
    return {
      afterLoadSteps: compile_manifest_interpolateSteps(manifest.afterLoad, config),
      alwaysLoad: void 0 === manifest.alwaysLoad ? void 0 : compile_manifest_interpolateValue(manifest.alwaysLoad, config),
      bootstrapSteps,
      category: compile_manifest_interpolateValue(manifest.category, config),
      consentMapping: manifest.consentMapping ? compile_manifest_interpolateValue(manifest.consentMapping, config) : void 0,
      consentSignal: manifest.consentSignal,
      consentSignalDefaults: compile_manifest_interpolateValue(manifest.consentSignalDefaults, config),
      consentSignalTarget: "string" == typeof manifest.consentSignalTarget ? compile_manifest_interpolateValue(manifest.consentSignalTarget, config) : manifest.consentSignalTarget,
      kind: manifest.kind,
      loadScript,
      onBeforeLoadDeniedSteps: compile_manifest_interpolateSteps(manifest.onBeforeLoadDenied, config),
      onBeforeLoadGrantedSteps: compile_manifest_interpolateSteps(manifest.onBeforeLoadGranted, config),
      onConsentChangeSteps: compile_manifest_interpolateSteps(manifest.onConsentChange, config),
      onConsentDeniedSteps: compile_manifest_interpolateSteps(manifest.onConsentDenied, config),
      onConsentGrantedSteps: compile_manifest_interpolateSteps(manifest.onConsentGranted, config),
      onLoadDeniedSteps: compile_manifest_interpolateSteps(manifest.onLoadDenied, config),
      onLoadGrantedSteps: compile_manifest_interpolateSteps(manifest.onLoadGranted, config),
      persistAfterConsentRevoked: void 0 === manifest.persistAfterConsentRevoked ? void 0 : compile_manifest_interpolateValue(manifest.persistAfterConsentRevoked, config),
      schemaVersion: manifest.schemaVersion,
      setupSteps: setupSteps2,
      target: manifest.target,
      vendor: manifest.vendor,
      vendorDetails: manifest.vendorDetails
    };
  };

  // node_modules/@inth/integrations/dist/resolve-manifest.js
  var manifestCache = /* @__PURE__ */ new WeakMap();
  var resolve_manifest_serializeConfigValue = function serializeConfigValue(value) {
    if (void 0 === value) return "undefined";
    if (null === value) return "null";
    if (Array.isArray(value)) return `[${value.map((item) => serializeConfigValue(item)).join(",")}]`;
    if ("object" == typeof value) {
      const entries = Object.entries(value).sort(([left], [right]) => left < right ? -1 : 1);
      return `{${entries.map(([key, nestedValue]) => `${JSON.stringify(key)}:${serializeConfigValue(nestedValue)}`).join(",")}}`;
    }
    return `${typeof value}:${String(value)}`;
  };
  var resolve_manifest_getManifestCacheKey = function(config) {
    return resolve_manifest_serializeConfigValue(config);
  };
  var resolve_manifest_getCompiledManifest = function(manifest, config) {
    const cacheKey = resolve_manifest_getManifestCacheKey(config);
    let configCache = manifestCache.get(manifest);
    if (!configCache) {
      configCache = /* @__PURE__ */ new Map();
      manifestCache.set(manifest, configCache);
    }
    const cached = configCache.get(cacheKey);
    if (cached) return cached;
    const compiled = compile_manifest_compileManifest(manifest, config);
    configCache.set(cacheKey, compiled);
    return compiled;
  };
  var resolve_manifest_resolveManifest = function(manifest, config = {}) {
    return resolvedManifestToScript2(resolve_manifest_getCompiledManifest(manifest, config));
  };

  // node_modules/@inth/integrations/dist/vendors/_shared/required-id.model.js
  var required_id_model_readId = function(value) {
    let normalized = "";
    if ("string" == typeof value) normalized = value.trim();
    else if ("number" == typeof value && Number.isFinite(value)) normalized = String(value);
    return normalized.length > 0 ? normalized : void 0;
  };
  var required_id_model_skipScript = function(problem, { category, manifest }) {
    console.error(`${problem}. The script will not load.`);
    return {
      callbackOnly: true,
      category,
      id: manifest.vendor,
      vendor: manifest.vendor,
      vendorDetails: manifest.vendorDetails
    };
  };
  var required_id_model_skipMissingId = function(helper, option, script) {
    return required_id_model_skipScript(`${helper}: missing or invalid ${option}`, script);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/adobe-analytics.js
  var adobe_analytics_getAdobeAnalyticsScriptUrlProblem = function(scriptUrl) {
    let parsed;
    try {
      parsed = new URL(scriptUrl);
    } catch {
      return "adobeAnalytics: invalid scriptUrl - must be a valid https URL from your Adobe Data Collection embed code";
    }
    if ("https:" !== parsed.protocol) return "adobeAnalytics: invalid scriptUrl - must use https: from your Adobe Data Collection embed code";
  };
  var adobe_analytics_createAdobeAnalyticsManifest = function(options) {
    const install = [];
    if (options.seedAdobeDataLayer) install.push({
      ifUndefined: true,
      name: "adobeDataLayer",
      type: "setGlobal",
      value: []
    });
    if (options.adobeHosted) install.push({
      async: options.async,
      src: "https://assets.adobedtm.com/{{companyId}}/{{propertyId}}/launch-{{environmentId}}.min.js",
      type: "loadScript"
    });
    else install.push({
      async: options.async,
      src: "{{scriptUrl}}",
      type: "loadScript"
    });
    return {
      ...vendorManifestContract,
      category: "analytics",
      install,
      vendor: "adobe-analytics",
      vendorDetails: {
        legalName: "Adobe Inc.",
        name: "Adobe Analytics",
        privacyPolicyUrl: "https://www.adobe.com/privacy/policy.html"
      }
    };
  };
  var adobeAnalyticsManifest = adobe_analytics_createAdobeAnalyticsManifest({
    adobeHosted: true,
    async: true,
    seedAdobeDataLayer: true
  });
  var skippedAdobeAnalyticsScript = {
    category: "analytics",
    manifest: adobeAnalyticsManifest
  };
  var adobe_analytics_resolveAdobeAnalyticsManifest = function({ companyId, propertyId, environmentId, async = true, seedAdobeDataLayer = true }) {
    return resolve_manifest_getCompiledManifest(adobe_analytics_createAdobeAnalyticsManifest({
      adobeHosted: true,
      async,
      seedAdobeDataLayer
    }), {
      companyId,
      environmentId,
      propertyId
    });
  };
  var adobe_analytics_readEmbedIds = function(options) {
    if (!("companyId" in options)) return;
    const companyId = required_id_model_readId(options.companyId);
    const propertyId = required_id_model_readId(options.propertyId);
    const environmentId = required_id_model_readId(options.environmentId);
    return companyId && propertyId && environmentId ? {
      companyId,
      environmentId,
      propertyId
    } : void 0;
  };
  var adobe_analytics_adobeAnalytics = function(options) {
    const async = options.async ?? true;
    const seedAdobeDataLayer = options.seedAdobeDataLayer ?? true;
    const scriptUrl = "scriptUrl" in options ? required_id_model_readId(options.scriptUrl) : void 0;
    if (void 0 === scriptUrl) {
      const ids = adobe_analytics_readEmbedIds(options);
      if (void 0 === ids) return required_id_model_skipMissingId("adobeAnalytics", "scriptUrl", skippedAdobeAnalyticsScript);
      return resolvedManifestToScript2(adobe_analytics_resolveAdobeAnalyticsManifest({
        ...ids,
        async,
        seedAdobeDataLayer
      }));
    }
    const problem = adobe_analytics_getAdobeAnalyticsScriptUrlProblem(scriptUrl);
    if (void 0 !== problem) return required_id_model_skipScript(problem, skippedAdobeAnalyticsScript);
    return resolvedManifestToScript2(resolve_manifest_getCompiledManifest(adobe_analytics_createAdobeAnalyticsManifest({
      adobeHosted: false,
      async,
      seedAdobeDataLayer
    }), {
      scriptUrl
    }));
  };

  // node_modules/@inth/integrations/dist/vendors/_shared/script-url.model.js
  var script_url_model_trimToUndefined = function(value) {
    if (void 0 === value) return;
    const trimmed = value.trim();
    if (0 === trimmed.length) return;
    return trimmed;
  };
  var script_url_model_isHttpsUrl = function(value) {
    try {
      return "https:" === new URL(value).protocol;
    } catch {
      return false;
    }
  };
  var script_url_model_httpsScriptUrl = function(vendor, value) {
    const scriptUrl = script_url_model_trimToUndefined(value);
    if (void 0 !== scriptUrl && !script_url_model_isHttpsUrl(scriptUrl)) throw new Error(`${vendor}: scriptUrl must be a valid https URL`);
    return scriptUrl;
  };
  var script_url_model_resolveScriptUrl = function(override, fallback) {
    return script_url_model_trimToUndefined(override) ?? fallback;
  };
  var script_url_model_withScriptUrl = function(script, override) {
    const src = script_url_model_trimToUndefined(override);
    return void 0 === src ? script : {
      ...script,
      src
    };
  };
  var script_url_model_stripLeadingSlashes = function(value) {
    let index = 0;
    while (index < value.length && 47 === value.charCodeAt(index)) index += 1;
    return 0 === index ? value : value.slice(index);
  };
  var script_url_model_stripTrailingSlashes = function(value) {
    let end = value.length;
    while (end > 0 && 47 === value.charCodeAt(end - 1)) end -= 1;
    return end === value.length ? value : value.slice(0, end);
  };
  var script_url_model_joinUrlPath = function(base, path) {
    const trimmedBase = base.trim();
    const trimmedPath = path.trim();
    if (0 === trimmedBase.length) throw new TypeError(`joinUrlPath requires a non-empty base URL. Received base=${JSON.stringify(base)}, path=${JSON.stringify(path)}.`);
    if (0 === trimmedPath.length) throw new TypeError(`joinUrlPath requires a non-empty path. Received base=${JSON.stringify(base)}, path=${JSON.stringify(path)}.`);
    return `${script_url_model_stripTrailingSlashes(trimmedBase)}/${script_url_model_stripLeadingSlashes(trimmedPath)}`;
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/ahrefs-analytics.js
  var ahrefsAnalyticsManifest = {
    ...vendorManifestContract,
    category: "analytics",
    install: [
      {
        async: true,
        attributes: {
          "data-key": "{{key}}"
        },
        src: "https://analytics.ahrefs.com/analytics.js",
        type: "loadScript"
      }
    ],
    vendor: "ahrefs-analytics",
    vendorDetails: {
      homepageUrl: "https://ahrefs.com/web-analytics",
      legalName: "Ahrefs Pte. Ltd.",
      name: "Ahrefs Web Analytics",
      privacyPolicyUrl: "https://ahrefs.com/legal/privacy-policy"
    }
  };
  var ahrefs_analytics_resolveAhrefsAnalyticsManifest = function({ key }) {
    return resolve_manifest_getCompiledManifest(ahrefsAnalyticsManifest, {
      key
    });
  };
  var ahrefs_analytics_ahrefsAnalytics = function(options) {
    const key = required_id_model_readId(options.key);
    if (void 0 === key) return required_id_model_skipMissingId("ahrefsAnalytics", "key", {
      category: "analytics",
      manifest: ahrefsAnalyticsManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(ahrefs_analytics_resolveAhrefsAnalyticsManifest({
      key
    })), options.scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/amplitude.js
  var DEFAULT_AMPLITUDE_BROWSER_SDK_VERSION = "2.44.4";
  var DEFAULT_AMPLITUDE_SCRIPT_URL = `https://cdn.amplitude.com/libs/analytics-browser-${DEFAULT_AMPLITUDE_BROWSER_SDK_VERSION}-min.js.gz`;
  var AMPLITUDE_PROMISE_QUEUE_METHODS = [
    "init",
    "track",
    "identify",
    "flush"
  ];
  var AMPLITUDE_SYNC_QUEUE_METHODS = [
    "setUserId",
    "setOptOut"
  ];
  var AMPLITUDE_QUEUE_METHODS = [
    ...AMPLITUDE_PROMISE_QUEUE_METHODS,
    ...AMPLITUDE_SYNC_QUEUE_METHODS
  ];
  var AMPLITUDE_IDENTIFY_METHODS = [
    "set",
    "setOnce",
    "add",
    "append",
    "prepend",
    "preInsert",
    "postInsert",
    "remove",
    "unset",
    "clearAll",
    "getUserProperties"
  ];
  var amplitudeManifest = {
    ...vendorManifestContract,
    category: "analytics",
    install: [
      {
        ifUndefined: true,
        name: "amplitude",
        type: "setGlobal",
        value: {
          _iq: {},
          _q: [],
          invoked: true
        }
      },
      {
        methods: [
          ...AMPLITUDE_IDENTIFY_METHODS
        ],
        name: "Identify",
        queueProperty: "_q",
        target: "amplitude",
        type: "defineQueueClass"
      },
      {
        methods: [
          ...AMPLITUDE_PROMISE_QUEUE_METHODS
        ],
        queue: {
          property: "_q"
        },
        queueFormat: "wrappedMethodCall",
        target: "amplitude",
        type: "defineQueueMethods"
      },
      {
        type: "defineQueueMethods",
        target: "amplitude",
        queue: {
          property: "_q"
        },
        queueFormat: "voidMethodCall",
        methods: [
          ...AMPLITUDE_SYNC_QUEUE_METHODS
        ]
      },
      {
        args: [
          "{{apiKey}}",
          "{{initOptions}}"
        ],
        global: "amplitude",
        method: "init",
        type: "callGlobal"
      },
      {
        async: true,
        src: DEFAULT_AMPLITUDE_SCRIPT_URL,
        type: "loadScript"
      }
    ],
    onBeforeLoadGranted: [
      {
        args: [
          false
        ],
        global: "amplitude",
        method: "setOptOut",
        type: "callGlobal"
      }
    ],
    onConsentDenied: [
      {
        args: [
          true
        ],
        global: "amplitude",
        method: "setOptOut",
        type: "callGlobal"
      }
    ],
    onConsentGranted: [
      {
        args: [
          false
        ],
        global: "amplitude",
        method: "setOptOut",
        type: "callGlobal"
      }
    ],
    onLoadDenied: [
      {
        args: [
          true
        ],
        global: "amplitude",
        method: "setOptOut",
        type: "callGlobal"
      }
    ],
    persistAfterConsentRevoked: true,
    vendor: "amplitude",
    vendorDetails: {
      homepageUrl: "https://amplitude.com/",
      legalName: "Amplitude, Inc.",
      name: "Amplitude",
      privacyPolicyUrl: "https://amplitude.com/privacy"
    }
  };
  var amplitude_resolveAmplitudeManifest = function({ apiKey, initOptions = {} }) {
    return resolve_manifest_getCompiledManifest(amplitudeManifest, {
      apiKey,
      initOptions
    });
  };
  var amplitude_amplitude = function({ apiKey, initOptions = {}, scriptUrl }) {
    const normalizedApiKey = required_id_model_readId(apiKey);
    if (void 0 === normalizedApiKey) return required_id_model_skipMissingId("amplitude", "apiKey", {
      category: "analytics",
      manifest: amplitudeManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(amplitude_resolveAmplitudeManifest({
      apiKey: normalizedApiKey,
      initOptions
    })), scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/cloudflare-web-analytics.js
  var cloudflareWebAnalyticsManifest = {
    ...vendorManifestContract,
    category: "analytics",
    install: [
      {
        attributes: {
          "data-cf-beacon": "{{beaconConfig}}"
        },
        defer: true,
        src: "https://static.cloudflareinsights.com/beacon.min.js",
        type: "loadScript"
      }
    ],
    vendor: "cloudflare-web-analytics",
    vendorDetails: {
      homepageUrl: "https://www.cloudflare.com/web-analytics/",
      legalName: "Cloudflare, Inc.",
      name: "Cloudflare Web Analytics",
      privacyPolicyUrl: "https://www.cloudflare.com/privacypolicy/"
    }
  };
  var cloudflare_web_analytics_resolveCloudflareWebAnalyticsManifest = function({ token, spa = true }) {
    return resolve_manifest_getCompiledManifest(cloudflareWebAnalyticsManifest, {
      beaconConfig: JSON.stringify({
        spa,
        token
      })
    });
  };
  var cloudflare_web_analytics_cloudflareWebAnalytics = function(options) {
    const token = required_id_model_readId(options.token);
    if (void 0 === token) return required_id_model_skipMissingId("cloudflareWebAnalytics", "token", {
      category: "analytics",
      manifest: cloudflareWebAnalyticsManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(cloudflare_web_analytics_resolveCloudflareWebAnalyticsManifest({
      spa: options.spa,
      token
    })), options.scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/_shared/data-attribute.model.js
  var data_attribute_model_booleanDataAttribute = function(value, vendorDefault) {
    if (void 0 === value || value === vendorDefault) return;
    if (value) return "true";
    return "false";
  };
  var data_attribute_model_listDataAttribute = function(value) {
    if (void 0 === value) return;
    if (Array.isArray(value)) {
      const items = value.map((item) => item.trim()).filter((item) => item.length > 0);
      if (0 === items.length) return;
      return items.join(",");
    }
    return script_url_model_trimToUndefined(value);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/databuddy.js
  var cdnBaseUrl = "https://cdn.databuddy.cc";
  var defaultApiUrl = "https://basket.databuddy.cc";
  var releaseIntegrity = {
    "2026-10-30.1": {
      databuddy: "sha384-xXKfqQUu53gQi7i1OUzZ1t/rlpkyILPqMsDxO4MQH70gAX/yiDVUj1JogQaW0M2s",
      replay: "sha384-naub2msIlvDqEZRXGKjjR1CEOa9ZNszRcSgfitF8vO2qgKGlygxmOkxzH/puniCl"
    }
  };
  var databuddy_resolveCdnFile = function(file, version) {
    const name = void 0 === version ? `${file}.js` : `${file}.${version}.js`;
    return {
      integrity: void 0 !== version && Object.hasOwn(releaseIntegrity, version) ? releaseIntegrity[version]?.[file] : void 0,
      name,
      src: `${cdnBaseUrl}/${name}`
    };
  };
  var disableTracker = {
    path: [
      "databuddy",
      "options",
      "disabled"
    ],
    type: "setGlobalPath",
    value: true
  };
  var enableTracker = {
    ...disableTracker,
    value: false
  };
  var disableConfig = {
    path: [
      "databuddyConfig",
      "disabled"
    ],
    type: "setGlobalPath",
    value: true
  };
  var enableConfig = {
    ...disableConfig,
    value: false
  };
  var databuddyManifest = {
    ...vendorManifestContract,
    category: "analytics",
    install: [
      {
        async: true,
        attributes: {
          crossorigin: "anonymous",
          "data-api-url": "{{apiUrl}}",
          "data-client-id": "{{clientId}}",
          "data-track-errors": "{{trackErrors}}",
          "data-track-interactions": "{{trackInteractions}}",
          "data-track-outgoing-links": "{{trackOutgoingLinks}}",
          "data-track-web-vitals": "{{trackWebVitals}}",
          integrity: "{{integrity}}"
        },
        src: "https://cdn.databuddy.cc/{{scriptFile}}",
        type: "loadScript"
      }
    ],
    onBeforeLoadGranted: [
      {
        ifUndefined: true,
        name: "databuddyConfig",
        type: "setGlobal",
        value: "{{configWhenGranted}}"
      },
      enableConfig
    ],
    onConsentDenied: [
      disableConfig,
      disableTracker
    ],
    onConsentGranted: [
      {
        ifUndefined: false,
        name: "databuddyConfig",
        type: "setGlobal",
        value: "{{configWhenGranted}}"
      },
      enableConfig,
      enableTracker
    ],
    onLoadDenied: [
      disableTracker
    ],
    onLoadGranted: [
      enableTracker
    ],
    vendor: "databuddy",
    vendorDetails: {
      homepageUrl: "https://www.databuddy.cc/",
      legalName: "Databuddy Analytics, Inc.",
      name: "Databuddy",
      privacyPolicyUrl: "https://www.databuddy.cc/privacy"
    }
  };
  var databuddyAlwaysLoadManifest = {
    ...databuddyManifest,
    alwaysLoad: true,
    onBeforeLoadDenied: [
      {
        ifUndefined: true,
        name: "databuddyConfig",
        type: "setGlobal",
        value: "{{configWhenDenied}}"
      },
      disableConfig
    ],
    onConsentDenied: [
      {
        ifUndefined: false,
        name: "databuddyConfig",
        type: "setGlobal",
        value: "{{configWhenDenied}}"
      },
      disableConfig,
      disableTracker
    ]
  };
  var databuddy_resolveDatabuddyManifest = function({ apiUrl = defaultApiUrl, clientId, configWhenDenied, configWhenGranted, features = {}, loadMode = "after-consent", version }) {
    const trimmedVersion = script_url_model_trimToUndefined(version);
    const file = databuddy_resolveCdnFile("databuddy", trimmedVersion);
    const manifest = "always" === loadMode ? databuddyAlwaysLoadManifest : databuddyManifest;
    return resolve_manifest_getCompiledManifest(manifest, {
      apiUrl,
      clientId,
      configWhenDenied: configWhenDenied ?? {
        apiUrl,
        clientId,
        disabled: true
      },
      configWhenGranted: configWhenGranted ?? {
        apiUrl,
        clientId,
        disabled: false
      },
      integrity: file.integrity,
      scriptFile: file.name,
      trackErrors: data_attribute_model_booleanDataAttribute(features.errors),
      trackInteractions: data_attribute_model_booleanDataAttribute(features.interactions),
      trackOutgoingLinks: data_attribute_model_booleanDataAttribute(features.outgoingLinks),
      trackWebVitals: data_attribute_model_booleanDataAttribute(features.webVitals)
    });
  };
  var databuddy_createReplayLoader = function(settings) {
    let element;
    return {
      start(info) {
        if (window.databuddyReplay || element?.isConnected) return;
        element = document.createElement("script");
        element.async = true;
        element.src = settings.scriptUrl;
        element.setAttribute("crossorigin", "anonymous");
        if (settings.integrity) element.setAttribute("integrity", settings.integrity);
        element.setAttribute("data-api-url", settings.apiUrl);
        element.setAttribute("data-client-id", settings.clientId);
        const maskText = data_attribute_model_booleanDataAttribute(settings.maskText);
        if (void 0 !== maskText) element.setAttribute("data-mask-text", maskText);
        const recordIframes = data_attribute_model_booleanDataAttribute(settings.recordIframes);
        if (void 0 !== recordIframes) element.setAttribute("data-record-iframes", recordIframes);
        if (info.element?.nonce) element.nonce = info.element.nonce;
        document.head.appendChild(element);
      },
      stop() {
        element?.remove();
        element = void 0;
        if ("u" > typeof window) window.databuddyReplay?.stop();
      }
    };
  };
  var databuddy_createDatabuddyScript = function(options) {
    const apiUrl = options.apiUrl ?? defaultApiUrl;
    const version = script_url_model_trimToUndefined(options.version);
    const customSrc = script_url_model_trimToUndefined(options.scriptUrl);
    const base = resolvedManifestToScript2(databuddy_resolveDatabuddyManifest({
      apiUrl,
      clientId: options.clientId,
      configWhenDenied: options.configWhenDenied,
      configWhenGranted: options.configWhenGranted,
      features: options.features,
      loadMode: options.loadMode,
      version
    }));
    let script = script_url_model_withScriptUrl(base, customSrc);
    if (customSrc && script.attributes?.integrity) {
      const { integrity: _removed, ...restAttributes } = script.attributes;
      script = {
        ...script,
        attributes: restAttributes
      };
    }
    if (!options.replay) return script;
    const replayOptions = true === options.replay ? {} : options.replay;
    const replayOverride = script_url_model_trimToUndefined(replayOptions.scriptUrl);
    const replayFile = databuddy_resolveCdnFile("replay", version);
    const replay = databuddy_createReplayLoader({
      apiUrl,
      clientId: options.clientId,
      integrity: replayOverride ? void 0 : replayFile.integrity,
      maskText: replayOptions.maskText,
      recordIframes: replayOptions.recordIframes,
      scriptUrl: replayOverride ?? replayFile.src
    });
    return {
      ...script,
      onConsentChange(info) {
        script.onConsentChange?.(info);
        if (info.hasConsent) replay.start(info);
        else replay.stop();
      },
      onDispose(info) {
        script.onDispose?.(info);
        replay.stop();
      },
      onLoad(info) {
        script.onLoad?.(info);
        if (info.hasConsent) replay.start(info);
      }
    };
  };
  var reuseDatabuddyReplay = createScriptReuse();
  var databuddy_databuddy = function(options) {
    const clientId = required_id_model_readId(options.clientId);
    if (void 0 === clientId) return required_id_model_skipMissingId("databuddy", "clientId", {
      category: "analytics",
      manifest: databuddyManifest
    });
    const configured = {
      ...options,
      clientId
    };
    return options.replay ? reuseDatabuddyReplay(configured, databuddy_createDatabuddyScript) : databuddy_createDatabuddyScript(configured);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/fathom-analytics.js
  var fathomAnalyticsManifest = {
    ...vendorManifestContract,
    category: "analytics",
    install: [
      {
        attributes: {
          "data-auto": "{{autoAttribute}}",
          "data-canonical": "{{canonicalAttribute}}",
          "data-honor-dnt": "{{honorDntAttribute}}",
          "data-site": "{{site}}",
          "data-spa": "{{spa}}"
        },
        defer: true,
        src: "https://cdn.usefathom.com/script.js",
        type: "loadScript"
      }
    ],
    vendor: "fathom-analytics",
    vendorDetails: {
      homepageUrl: "https://usefathom.com/",
      legalName: "Conva Ventures Inc.",
      name: "Fathom Analytics",
      privacyPolicyUrl: "https://usefathom.com/legal/privacy"
    }
  };
  var fathom_analytics_resolveFathomAnalyticsManifest = function({ site, spa, auto, canonical, honorDnt }) {
    return resolve_manifest_getCompiledManifest(fathomAnalyticsManifest, {
      autoAttribute: data_attribute_model_booleanDataAttribute(auto, true),
      canonicalAttribute: data_attribute_model_booleanDataAttribute(canonical, true),
      honorDntAttribute: data_attribute_model_booleanDataAttribute(honorDnt, false),
      site,
      spa: "off" === spa ? void 0 : spa
    });
  };
  var fathom_analytics_fathomAnalytics = function(options) {
    const site = required_id_model_readId(options.site);
    if (void 0 === site) return required_id_model_skipMissingId("fathomAnalytics", "site", {
      category: "analytics",
      manifest: fathomAnalyticsManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(fathom_analytics_resolveFathomAnalyticsManifest({
      ...options,
      site
    })), options.scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/fullstory.js
  var fullStoryBootstrapSteps = [
    {
      ifUndefined: false,
      name: "_fs_debug",
      type: "setGlobal",
      value: false
    },
    {
      ifUndefined: false,
      name: "_fs_host",
      type: "setGlobal",
      value: "{{host}}"
    },
    {
      ifUndefined: false,
      name: "_fs_script",
      type: "setGlobal",
      value: "{{script}}"
    },
    {
      ifUndefined: false,
      name: "_fs_org",
      type: "setGlobal",
      value: "{{orgId}}"
    },
    {
      ifUndefined: false,
      name: "_fs_namespace",
      type: "setGlobal",
      value: "FS"
    },
    {
      dispatchProperty: "_api",
      ifUndefined: true,
      name: "FS",
      properties: {
        _v: "2.1.0"
      },
      queue: {
        property: "q"
      },
      queueFormat: "array",
      type: "defineStubFunction"
    }
  ];
  var fullStoryBaseManifest = {
    ...vendorManifestContract,
    category: "{{category}}",
    persistAfterConsentRevoked: true,
    vendor: "fullstory",
    vendorDetails: {
      homepageUrl: "https://www.fullstory.com/",
      legalName: "FullStory, Inc.",
      name: "FullStory",
      privacyPolicyUrl: "https://www.fullstory.com/legal/privacy-policy/"
    }
  };
  var fullStoryManifest = {
    ...fullStoryBaseManifest,
    install: [
      ...fullStoryBootstrapSteps,
      {
        async: true,
        attributes: {
          crossorigin: "anonymous",
          "data-fs-namespace": "FS"
        },
        src: "https://edge.fullstory.com/s/fs.js?org={{encodedOrgId}}",
        type: "loadScript"
      }
    ]
  };
  var fullStoryEuManifest = {
    ...fullStoryBaseManifest,
    install: [
      ...fullStoryBootstrapSteps,
      {
        async: true,
        attributes: {
          crossorigin: "anonymous",
          "data-fs-namespace": "FS"
        },
        src: "https://edge.eu1.fullstory.com/s/fs.js?org={{encodedOrgId}}",
        type: "loadScript"
      }
    ]
  };
  var isEuOrg = (orgId) => {
    const sections = orgId.split("-");
    return sections.length >= 3 && (sections[0]?.length ?? 0) <= 1 && "eu1" === sections.at(-1);
  };
  var fullstory_resolveFullStoryManifest = function({ category = "analytics", host, orgId, script }) {
    const eu = isEuOrg(orgId);
    const resolvedHost = script_url_model_trimToUndefined(host) ?? (eu ? "eu1.fullstory.com" : "fullstory.com");
    const resolvedScript = script_url_model_trimToUndefined(script) ?? (eu ? "edge.eu1.fullstory.com/s/fs.js" : "edge.fullstory.com/s/fs.js");
    return resolve_manifest_getCompiledManifest(eu ? fullStoryEuManifest : fullStoryManifest, {
      category,
      encodedOrgId: encodeURIComponent(orgId),
      host: resolvedHost,
      orgId,
      script: resolvedScript
    });
  };
  var fullstory_fullStory = function(options) {
    const category = options?.category ?? "analytics";
    const orgId = required_id_model_readId(options?.orgId);
    if (!orgId) return required_id_model_skipMissingId("fullStory", "orgId", {
      category,
      manifest: fullStoryManifest
    });
    const manifest = fullstory_resolveFullStoryManifest({
      category,
      host: options.host,
      orgId,
      script: options.script
    });
    const customScript = script_url_model_trimToUndefined(options.script);
    const customUrl = script_url_model_trimToUndefined(options.scriptUrl) ?? (customScript ? `https://${customScript}` : void 0);
    return script_url_model_withScriptUrl(resolvedManifestToScript2(manifest), customUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/gainsight-px.js
  var gainsightPxManifest = {
    ...vendorManifestContract,
    category: "{{category}}",
    install: [
      {
        ifUndefined: true,
        name: "aptrinsic",
        properties: {
          c: "{{config}}",
          p: "{{productKey}}"
        },
        queue: {
          property: "q"
        },
        queueFormat: "arguments",
        type: "defineStubFunction"
      },
      {
        async: true,
        src: "https://web-sdk.aptrinsic.com/api/aptrinsic.js?a={{encodedProductKey}}",
        type: "loadScript"
      }
    ],
    onBeforeLoadDenied: [
      {
        args: [
          "config",
          "enableTag",
          false
        ],
        global: "aptrinsic",
        type: "callGlobal"
      },
      {
        args: [
          "reset"
        ],
        global: "aptrinsic",
        type: "callGlobal"
      }
    ],
    onBeforeLoadGranted: [
      {
        args: [
          "config",
          "enableTag",
          true
        ],
        global: "aptrinsic",
        type: "callGlobal"
      }
    ],
    onConsentDenied: [
      {
        args: [
          "config",
          "enableTag",
          false
        ],
        global: "aptrinsic",
        type: "callGlobal"
      },
      {
        args: [
          "reset"
        ],
        global: "aptrinsic",
        type: "callGlobal"
      }
    ],
    onConsentGranted: [
      {
        args: [
          "config",
          "enableTag",
          true
        ],
        global: "aptrinsic",
        type: "callGlobal"
      }
    ],
    persistAfterConsentRevoked: "loaded",
    vendor: "gainsight-px",
    vendorDetails: {
      homepageUrl: "https://www.gainsight.com/product-experience/",
      legalName: "Gainsight, Inc.",
      name: "Gainsight PX",
      privacyPolicyUrl: "https://www.gainsight.com/policy/privacy/"
    }
  };
  var gainsight_px_resolveGainsightPxManifest = function({ category = "analytics", config, productKey, user, account }) {
    const base = resolve_manifest_getCompiledManifest(gainsightPxManifest, {
      category,
      config: {
        ...config,
        enableTag: true
      },
      encodedProductKey: encodeURIComponent(productKey),
      productKey
    });
    if (!user) return base;
    const identifyArgs = account ? [
      "identify",
      user,
      account
    ] : [
      "identify",
      user
    ];
    const identifyStep = {
      args: identifyArgs,
      global: "aptrinsic",
      type: "callGlobal"
    };
    return {
      ...base,
      onBeforeLoadGrantedSteps: [
        ...base.onBeforeLoadGrantedSteps,
        identifyStep
      ],
      onConsentGrantedSteps: [
        ...base.onConsentGrantedSteps,
        identifyStep
      ]
    };
  };
  var gainsight_px_gainsightPx = function(options) {
    const category = options?.category ?? "analytics";
    const productKey = required_id_model_readId(options?.productKey);
    if (!productKey) return required_id_model_skipMissingId("gainsightPx", "productKey", {
      category,
      manifest: gainsightPxManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(gainsight_px_resolveGainsightPxManifest({
      account: options.account,
      category,
      config: options.config,
      productKey,
      user: options.user
    })), options.scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/_shared/google-consent.js
  var GTAG_BOOTSTRAP = [
    {
      ifUndefined: true,
      name: "{{dataLayer}}",
      type: "setGlobal",
      value: []
    },
    {
      ifUndefined: true,
      name: "{{gtag}}",
      queue: "{{dataLayer}}",
      type: "defineQueueFunction"
    }
  ];
  var GOOGLE_CONSENT_MODE_V2_DEFAULT_MAPPING = {
    analytics: [
      "analytics_storage"
    ],
    experience: [
      "personalization_storage"
    ],
    functionality: [
      "functionality_storage"
    ],
    marketing: [
      "ad_storage",
      "ad_user_data",
      "ad_personalization"
    ],
    necessary: [
      "security_storage"
    ]
  };
  var google_consent_withOptionalConsentMapping = function(manifest, consentMapping) {
    if (void 0 === consentMapping) return manifest;
    return {
      ...manifest,
      consentMapping
    };
  };
  var google_consent_withOptionalConsentSignalDefaults = function(manifest, consentSignalDefaults) {
    if (void 0 === consentSignalDefaults) return manifest;
    return {
      ...manifest,
      consentSignalDefaults: {
        ...consentSignalDefaults
      }
    };
  };

  // node_modules/@inth/integrations/dist/vendors/_shared/remote-options.js
  var CONSENT_CATEGORY_SET = /* @__PURE__ */ new Set([
    "necessary",
    "functionality",
    "experience",
    "analytics",
    "marketing"
  ]);
  var isConsentCategory = (key) => CONSENT_CATEGORY_SET.has(key);
  var remote_options_withExplicitConsentCategories = function(script, consentMapping) {
    if (!consentMapping) return script;
    const categories = Object.keys(consentMapping).filter(isConsentCategory);
    return categories.length > 0 ? {
      ...script,
      consentCategories: categories
    } : script;
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/google-tag.js
  var gtagManifest = {
    ...vendorManifestContract,
    alwaysLoad: true,
    bootstrap: GTAG_BOOTSTRAP,
    category: "{{category}}",
    consentMapping: GOOGLE_CONSENT_MODE_V2_DEFAULT_MAPPING,
    consentSignal: "gtag",
    install: [
      {
        args: [
          "js",
          runtimeDateValue
        ],
        global: "gtag",
        type: "callGlobal"
      },
      {
        args: [
          "config",
          "{{id}}"
        ],
        global: "gtag",
        type: "callGlobal"
      },
      {
        async: true,
        src: "https://www.googletagmanager.com/gtag/js?id={{id}}",
        type: "loadScript"
      }
    ],
    persistAfterConsentRevoked: true,
    vendor: "gtag",
    vendorDetails: {
      homepageUrl: "https://developers.google.com/tag-platform/gtagjs",
      legalName: "Google LLC",
      name: "Google Tag",
      privacyPolicyUrl: "https://policies.google.com/privacy"
    }
  };
  var gtagAfterConsentManifest = {
    ...gtagManifest,
    alwaysLoad: void 0
  };
  var google_tag_resolveGtagManifest = function({ id, config, category, consentMapping, consentSignalDefaults, loadMode = "always" }) {
    const loadModeManifest = "after-consent" === loadMode ? gtagAfterConsentManifest : gtagManifest;
    const base = void 0 === config ? loadModeManifest : {
      ...loadModeManifest,
      install: loadModeManifest.install.map((step) => "callGlobal" === step.type && "config" === step.args[0] ? {
        ...step,
        args: [
          "config",
          "{{id}}",
          "{{config}}"
        ]
      } : step)
    };
    return resolve_manifest_getCompiledManifest(google_consent_withOptionalConsentSignalDefaults(google_consent_withOptionalConsentMapping(base, consentMapping), consentSignalDefaults), {
      category,
      config,
      dataLayer: "dataLayer",
      gtag: "gtag",
      id
    });
  };
  var google_tag_gtag = function(options) {
    const normalizedId = required_id_model_readId(options.id);
    if (void 0 === normalizedId) return required_id_model_skipMissingId("gtag", "id", {
      category: options.category,
      manifest: gtagManifest
    });
    return remote_options_withExplicitConsentCategories(resolvedManifestToScript2(google_tag_resolveGtagManifest({
      ...options,
      id: normalizedId
    })), options.consentMapping);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/heap.js
  var HEAP_QUEUE_METHODS = [
    "init",
    "startTracking",
    "stopTracking",
    "track",
    "resetIdentity",
    "identify",
    "identifyHashed",
    "getSessionId",
    "getUserId",
    "getIdentity",
    "addUserProperties",
    "addEventProperties",
    "removeEventProperty",
    "clearEventProperties",
    "addAccountProperties",
    "addAdapter",
    "addTransformer",
    "addTransformerFn",
    "onReady",
    "addPageviewProperties",
    "removePageviewProperty",
    "clearPageviewProperties",
    "trackPageview"
  ];
  var heapManifest = {
    ...vendorManifestContract,
    category: "analytics",
    install: [
      {
        ifUndefined: true,
        name: "heapReadyCb",
        type: "setGlobal",
        value: []
      },
      {
        ifUndefined: true,
        name: "heap",
        type: "setGlobal",
        value: []
      },
      {
        path: [
          "heap",
          "envId"
        ],
        type: "setGlobalPath",
        value: "{{envId}}"
      },
      {
        path: [
          "heap",
          "appid"
        ],
        type: "setGlobalPath",
        value: "{{envId}}"
      },
      {
        path: [
          "heap",
          "clientConfig"
        ],
        type: "setGlobalPath",
        value: "{{clientConfig}}"
      },
      {
        methods: [
          ...HEAP_QUEUE_METHODS
        ],
        preserveExisting: true,
        queue: {
          global: "heapReadyCb"
        },
        queueFormat: "callback",
        target: "heap",
        type: "defineQueueMethods"
      },
      {
        async: true,
        src: "https://cdn.us.heap-api.com/config/{{envId}}/heap_config.js",
        type: "loadScript"
      }
    ],
    vendor: "heap",
    vendorDetails: {
      homepageUrl: "https://www.heap.io/",
      name: "Heap",
      privacyPolicyUrl: "https://contentsquare.com/privacy-policy/"
    }
  };
  var heap_isPlainRecord = function(value) {
    if (null === value || "object" != typeof value || Array.isArray(value)) return false;
    const prototype = Object.getPrototypeOf(value);
    return prototype === Object.prototype || null === prototype;
  };
  var heap_toJsonValue = function toJsonValue(value, path) {
    if (null === value) return null;
    if ("string" == typeof value || "boolean" == typeof value) return value;
    if ("number" == typeof value) {
      if (Number.isFinite(value)) return value;
      throw new TypeError(`heap: clientConfig${path ? `.${path}` : ""} must be a finite number`);
    }
    if (Array.isArray(value)) return value.map((item, index) => toJsonValue(item, `${path}[${index}]`));
    if (heap_isPlainRecord(value)) {
      const result = {};
      for (const [key, nestedValue] of Object.entries(value)) result[key] = toJsonValue(nestedValue, path ? `${path}.${key}` : key);
      return result;
    }
    throw new TypeError(`heap: clientConfig${path ? `.${path}` : ""} must be JSON-serializable`);
  };
  var heap_normalizeClientConfig = function(clientConfig) {
    const config = clientConfig ?? {};
    const normalized = heap_toJsonValue(config, "");
    if (!heap_isPlainRecord(normalized)) throw new TypeError("heap: clientConfig must be a plain object");
    return {
      ...normalized,
      shouldFetchServerConfig: false
    };
  };
  var heap_resolveHeapManifest = function({ envId, clientConfig }) {
    return resolve_manifest_getCompiledManifest(heapManifest, {
      clientConfig: heap_normalizeClientConfig(clientConfig),
      envId
    });
  };
  var heap_heap = function({ envId, clientConfig, scriptUrl }) {
    const normalizedEnvId = required_id_model_readId(envId);
    if (void 0 === normalizedEnvId) return required_id_model_skipMissingId("heap", "envId", {
      category: "analytics",
      manifest: heapManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(heap_resolveHeapManifest({
      clientConfig,
      envId: normalizedEnvId
    })), scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/hotjar.js
  var hotjarManifest = {
    ...vendorManifestContract,
    category: "analytics",
    install: [
      {
        ifUndefined: true,
        name: "_hjSettings",
        type: "setGlobal",
        value: {
          hjid: "{{siteId}}",
          hjsv: "{{version}}"
        }
      },
      {
        ifUndefined: true,
        name: "hj",
        queue: {
          property: "q"
        },
        queueFormat: "array",
        type: "defineStubFunction"
      },
      {
        async: true,
        src: "https://static.hotjar.com/c/hotjar-{{siteId}}.js?sv={{version}}",
        type: "loadScript"
      }
    ],
    vendor: "hotjar",
    vendorDetails: {
      homepageUrl: "https://contentsquare.com/hotjar/",
      name: "Hotjar",
      privacyPolicyUrl: "https://contentsquare.com/privacy-policy/"
    }
  };
  var hotjar_resolveHotjarManifest = function({ siteId, version = 6 }) {
    return resolve_manifest_getCompiledManifest(hotjarManifest, {
      siteId: String(siteId),
      version
    });
  };
  var hotjar_hotjar = function({ siteId, version = 6, scriptUrl }) {
    const normalizedSiteId = required_id_model_readId(siteId);
    if (void 0 === normalizedSiteId || "0" === normalizedSiteId) return required_id_model_skipMissingId("hotjar", "siteId", {
      category: "analytics",
      manifest: hotjarManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(hotjar_resolveHotjarManifest({
      siteId: normalizedSiteId,
      version
    })), scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/logrocket.js
  var logrocket_isLogRocketAppId = function(appId) {
    const segments = appId.split("/");
    return 2 === segments.length && segments.every((segment) => segment.length > 0);
  };
  var logRocketManifest = {
    ...vendorManifestContract,
    afterLoad: [
      {
        args: [
          "{{appId}}",
          "{{initOptions}}"
        ],
        global: "LogRocket",
        method: "init",
        type: "callGlobal"
      }
    ],
    category: "analytics",
    install: [
      {
        attributes: {
          crossorigin: "anonymous"
        },
        src: "https://cdn.logrocket.io/LogRocket.min.js",
        type: "loadScript"
      }
    ],
    vendor: "logrocket",
    vendorDetails: {
      homepageUrl: "https://logrocket.com/",
      legalName: "LogRocket, Inc.",
      name: "LogRocket",
      privacyPolicyUrl: "https://logrocket.com/privacy"
    }
  };
  var skippedLogRocketScript = {
    category: "analytics",
    manifest: logRocketManifest
  };
  var logrocket_resolveLogRocketManifest = function({ appId, initOptions = {}, asyncScriptUrl }) {
    const asyncUrl = script_url_model_trimToUndefined(asyncScriptUrl);
    let manifest = logRocketManifest;
    if (asyncUrl) manifest = {
      ...logRocketManifest,
      bootstrap: [
        {
          ifUndefined: false,
          name: "_lrAsyncScript",
          type: "setGlobal",
          value: "{{asyncScriptUrl}}"
        }
      ]
    };
    return resolve_manifest_getCompiledManifest(manifest, {
      appId,
      asyncScriptUrl: asyncUrl,
      initOptions
    });
  };
  var logrocket_logRocket = function(options) {
    const appId = required_id_model_readId(options?.appId);
    if (void 0 === appId) return required_id_model_skipMissingId("logRocket", "appId", skippedLogRocketScript);
    if (!logrocket_isLogRocketAppId(appId)) return required_id_model_skipScript("logRocket: invalid appId - must be in 'org/app' format", skippedLogRocketScript);
    const asyncScriptUrl = script_url_model_trimToUndefined(options.asyncScriptUrl);
    const initOptions = {
      ...options.initOptions
    };
    const script = script_url_model_withScriptUrl(resolvedManifestToScript2(logrocket_resolveLogRocketManifest({
      appId,
      asyncScriptUrl,
      initOptions
    })), options.scriptUrl);
    script.integrationOptions = {
      ...options,
      asyncScriptUrl,
      initOptions
    };
    return script;
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/lucky-orange.js
  var luckyOrangeManifest = {
    ...vendorManifestContract,
    category: "{{category}}",
    install: [
      {
        async: true,
        defer: true,
        src: "https://tools.luckyorange.com/core/lo.js?site-id={{siteId}}",
        type: "loadScript"
      }
    ],
    persistAfterConsentRevoked: true,
    vendor: "lucky-orange",
    vendorDetails: {
      homepageUrl: "https://www.luckyorange.com/",
      legalName: "Lucky Orange LLC",
      name: "Lucky Orange",
      privacyPolicyUrl: "https://www.luckyorange.com/legal/privacy-policy"
    }
  };
  var lucky_orange_resolveLuckyOrangeManifest = function({ category = "analytics", siteId }) {
    return resolve_manifest_getCompiledManifest(luckyOrangeManifest, {
      category,
      siteId: encodeURIComponent(siteId)
    });
  };
  var lucky_orange_luckyOrange = function(options) {
    const category = options?.category ?? "analytics";
    const siteId = required_id_model_readId(options?.siteId);
    if (!siteId) return required_id_model_skipMissingId("luckyOrange", "siteId", {
      category,
      manifest: luckyOrangeManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(lucky_orange_resolveLuckyOrangeManifest({
      category,
      siteId
    })), options.scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/matomo-analytics.js
  var matomo_analytics_stripProtocol = function(value) {
    if (value.startsWith("https://")) return value.slice(8);
    if (value.startsWith("http://")) return value.slice(7);
    return value;
  };
  var matomo_analytics_resolveMatomoOrigin = function(options) {
    if (options.matomoUrl) return script_url_model_stripTrailingSlashes(options.matomoUrl);
    if (options.cloudId) {
      const cleanedCloudId = script_url_model_stripTrailingSlashes(matomo_analytics_stripProtocol(options.cloudId));
      if (cleanedCloudId.endsWith(".matomo.cloud")) return `https://${cleanedCloudId}`;
      return `https://cdn.matomo.cloud/${cleanedCloudId}`;
    }
  };
  var matomo_analytics_buildInstallSteps = function(options) {
    const install = [
      {
        ifUndefined: true,
        name: "_paq",
        type: "setGlobal",
        value: []
      },
      {
        queue: "_paq",
        type: "pushToQueue",
        value: [
          "setTrackerUrl",
          "{{trackerUrl}}"
        ]
      },
      {
        queue: "_paq",
        type: "pushToQueue",
        value: [
          "setSiteId",
          "{{siteId}}"
        ]
      }
    ];
    if (options.enableLinkTracking) install.push({
      queue: "_paq",
      type: "pushToQueue",
      value: [
        "enableLinkTracking"
      ]
    });
    if (options.disableCookies) install.push({
      queue: "_paq",
      type: "pushToQueue",
      value: [
        "disableCookies"
      ]
    });
    if (options.enableConsentMode && !options.consentInitiallyGiven) install.push({
      queue: "_paq",
      type: "pushToQueue",
      value: [
        "requireConsent"
      ]
    });
    if (options.trackPageView && !options.enableConsentMode) install.push({
      queue: "_paq",
      type: "pushToQueue",
      value: [
        "trackPageView"
      ]
    });
    if (options.cloud) install.push({
      async: true,
      src: "https://cdn.matomo.cloud/{{cloudId}}/matomo.js",
      type: "loadScript"
    });
    else install.push({
      async: true,
      src: "{{scriptUrl}}",
      type: "loadScript"
    });
    return install;
  };
  var matomo_analytics_buildGrantedHooks = function(options) {
    const onBeforeLoadGranted = [];
    const onBeforeLoadDenied = [];
    if (options.enableConsentMode) onBeforeLoadGranted.push({
      queue: "_paq",
      type: "pushToQueue",
      value: [
        "setConsentGiven"
      ]
    });
    if (options.trackPageView && options.enableConsentMode) onBeforeLoadGranted.push({
      queue: "_paq",
      type: "pushToQueue",
      value: [
        "trackPageView"
      ]
    });
    if (options.enableConsentMode && options.consentInitiallyGiven) onBeforeLoadDenied.push({
      queue: "_paq",
      type: "pushToQueue",
      value: [
        "requireConsent"
      ]
    });
    const onConsentGranted = [];
    if (options.enableConsentMode) {
      onConsentGranted.push({
        queue: "_paq",
        type: "pushToQueue",
        value: [
          "setConsentGiven"
        ]
      });
      if (options.trackPageView) onConsentGranted.push({
        queue: "_paq",
        type: "pushToQueue",
        value: [
          "trackPageView"
        ]
      });
    }
    return {
      onBeforeLoadDenied,
      onBeforeLoadGranted,
      onConsentGranted
    };
  };
  var matomo_analytics_buildDeniedHooks = function(options) {
    const onConsentDenied = [];
    if (options.enableConsentMode) onConsentDenied.push({
      queue: "_paq",
      type: "pushToQueue",
      value: [
        "forgetConsentGiven"
      ]
    });
    return onConsentDenied;
  };
  var matomo_analytics_createMatomoAnalyticsManifest = function(options) {
    const { onBeforeLoadDenied, onBeforeLoadGranted, onConsentGranted } = matomo_analytics_buildGrantedHooks(options);
    let alwaysLoad;
    let persistAfterConsentRevoked;
    if (options.enableConsentMode) {
      alwaysLoad = true;
      persistAfterConsentRevoked = true;
    }
    return {
      ...vendorManifestContract,
      alwaysLoad,
      category: "analytics",
      install: matomo_analytics_buildInstallSteps(options),
      onBeforeLoadDenied,
      onBeforeLoadGranted,
      onConsentDenied: matomo_analytics_buildDeniedHooks(options),
      onConsentGranted,
      persistAfterConsentRevoked,
      vendor: "matomo-analytics",
      vendorDetails: {
        homepageUrl: "https://matomo.org/",
        legalName: "InnoCraft Limited",
        name: "Matomo",
        privacyPolicyUrl: "https://matomo.org/privacy-policy/"
      }
    };
  };
  var matomoAnalyticsManifest = matomo_analytics_createMatomoAnalyticsManifest({
    cloud: true,
    consentInitiallyGiven: false,
    disableCookies: false,
    enableConsentMode: false,
    enableLinkTracking: false,
    trackPageView: true
  });
  var matomo_analytics_readMatomoCloudHost = function(options) {
    if (options.matomoUrl || !options.cloudId) return;
    const host = script_url_model_stripTrailingSlashes(matomo_analytics_stripProtocol(options.cloudId.trim()));
    return host.endsWith(".matomo.cloud") ? host : void 0;
  };
  var matomo_analytics_matomoManifestOptions = function(options, cloud) {
    return {
      cloud,
      consentInitiallyGiven: "given" === options.defaultConsent,
      disableCookies: options.disableCookies ?? false,
      enableConsentMode: "required" === options.defaultConsent || "given" === options.defaultConsent,
      enableLinkTracking: options.enableLinkTracking ?? false,
      trackPageView: options.trackPageView ?? true
    };
  };
  var matomo_analytics_resolveMatomoAnalyticsManifest = function({ cloudId, siteId, trackerUrl, ...options }) {
    return resolve_manifest_getCompiledManifest(matomo_analytics_createMatomoAnalyticsManifest(matomo_analytics_matomoManifestOptions(options, true)), {
      cloudId,
      siteId: String(siteId ?? 1),
      trackerUrl: trackerUrl ?? `https://${cloudId}/matomo.php`
    });
  };
  var matomo_analytics_matomoAnalytics = function(options = {}) {
    const cloudHost = matomo_analytics_readMatomoCloudHost(options);
    if (void 0 !== cloudHost) return script_url_model_withScriptUrl(resolvedManifestToScript2(matomo_analytics_resolveMatomoAnalyticsManifest({
      ...options,
      cloudId: cloudHost,
      trackerUrl: script_url_model_trimToUndefined(options.trackerUrl)
    })), options.scriptUrl);
    const origin = matomo_analytics_resolveMatomoOrigin(options);
    let trackerUrl = script_url_model_trimToUndefined(options.trackerUrl);
    if (!trackerUrl && origin) trackerUrl = script_url_model_joinUrlPath(origin, "matomo.php");
    let scriptUrl = script_url_model_trimToUndefined(options.scriptUrl);
    if (!scriptUrl && origin) scriptUrl = script_url_model_joinUrlPath(origin, "matomo.js");
    if (!trackerUrl || !scriptUrl) return required_id_model_skipScript("matomoAnalytics: missing matomoUrl, cloudId, or explicit trackerUrl and scriptUrl", {
      category: "analytics",
      manifest: matomoAnalyticsManifest
    });
    return resolvedManifestToScript2(resolve_manifest_getCompiledManifest(matomo_analytics_createMatomoAnalyticsManifest(matomo_analytics_matomoManifestOptions(options, false)), {
      scriptUrl,
      siteId: String(options.siteId ?? 1),
      trackerUrl
    }));
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/microsoft-clarity.js
  var microsoft_clarity_toClarityConsentState = function(value) {
    if (true === value) return "granted";
    if (false === value) return "denied";
    if ("string" != typeof value) return;
    const normalized = value.toLowerCase();
    if ("granted" === normalized || "true" === normalized) return "granted";
    if ("denied" === normalized || "false" === normalized) return "denied";
  };
  var microsoft_clarity_getConsentValue = function(value, keys) {
    for (const key of keys) {
      const consent = microsoft_clarity_toClarityConsentState(value[key]);
      if (consent) return consent;
    }
  };
  var microsoft_clarity_getClarityConsentDefaults = function(defaultConsent) {
    if (void 0 === defaultConsent) return;
    const booleanConsent = microsoft_clarity_toClarityConsentState(defaultConsent);
    if (booleanConsent) return {
      ad_Storage: booleanConsent,
      analytics_Storage: booleanConsent
    };
    if (null === defaultConsent || "object" != typeof defaultConsent) return;
    const adStorage = microsoft_clarity_getConsentValue(defaultConsent, [
      "ad_Storage",
      "ad_storage",
      "marketing"
    ]);
    const analyticsStorage = microsoft_clarity_getConsentValue(defaultConsent, [
      "analytics_Storage",
      "analytics_storage",
      "analytics",
      "analytics"
    ]);
    return {
      ...adStorage && {
        ad_Storage: adStorage
      },
      ...analyticsStorage && {
        analytics_Storage: analyticsStorage
      }
    };
  };
  var clarityManifest = {
    ...vendorManifestContract,
    bootstrap: [
      {
        ifUndefined: true,
        name: "clarity",
        queue: {
          property: "q"
        },
        queueFormat: "array",
        type: "defineStubFunction"
      }
    ],
    category: "analytics",
    consentMapping: {
      analytics: [
        "analytics_Storage"
      ],
      marketing: [
        "ad_Storage"
      ]
    },
    consentSignal: "clarity",
    consentSignalDefaults: "{{consentDefaults}}",
    install: [
      {
        async: true,
        src: "{{scriptUrl}}",
        type: "loadScript"
      }
    ],
    persistAfterConsentRevoked: true,
    vendor: "microsoft-clarity",
    vendorDetails: {
      homepageUrl: "https://clarity.microsoft.com/",
      legalName: "Microsoft Corporation",
      name: "Microsoft Clarity",
      privacyPolicyUrl: "https://www.microsoft.com/privacy/privacystatement"
    }
  };
  var microsoft_clarity_resolveClarityManifest = function({ id, defaultConsent, scriptUrl }) {
    return resolve_manifest_getCompiledManifest(clarityManifest, {
      consentDefaults: microsoft_clarity_getClarityConsentDefaults(defaultConsent),
      scriptUrl: script_url_model_resolveScriptUrl(scriptUrl, `https://www.clarity.ms/tag/${id}`)
    });
  };
  var microsoft_clarity_clarity = function(options) {
    const scriptUrl = script_url_model_trimToUndefined(options.scriptUrl);
    const normalizedId = required_id_model_readId(options.id);
    if (void 0 === scriptUrl && void 0 === normalizedId) return required_id_model_skipMissingId("clarity", "id", {
      category: "analytics",
      manifest: clarityManifest
    });
    return resolvedManifestToScript2(microsoft_clarity_resolveClarityManifest({
      ...options,
      id: normalizedId ?? "",
      scriptUrl
    }));
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/mixpanel-analytics.js
  var mixpanelAnalyticsManifest = {
    ...vendorManifestContract,
    alwaysLoad: true,
    category: "analytics",
    install: [
      {
        ifUndefined: true,
        name: "mixpanel",
        type: "setGlobal",
        value: []
      },
      {
        path: [
          "mixpanel",
          "__SV"
        ],
        type: "setGlobalPath",
        value: 1.2
      },
      {
        path: [
          "mixpanel",
          "_i"
        ],
        type: "setGlobalPath",
        value: [
          [
            "{{token}}",
            "{{initOptions}}",
            "mixpanel"
          ]
        ]
      },
      {
        methods: [
          "track",
          "identify",
          "reset",
          "register",
          "opt_in_tracking",
          "opt_out_tracking"
        ],
        target: "mixpanel",
        type: "defineQueueMethods"
      },
      {
        async: true,
        src: "https://cdn.mxpnl.com/libs/mixpanel-2-latest.min.js",
        type: "loadScript"
      }
    ],
    onBeforeLoadDenied: [
      {
        global: "mixpanel",
        method: "opt_out_tracking",
        type: "callGlobal"
      }
    ],
    onBeforeLoadGranted: [
      {
        global: "mixpanel",
        method: "opt_in_tracking",
        type: "callGlobal"
      }
    ],
    onConsentDenied: [
      {
        global: "mixpanel",
        method: "opt_out_tracking",
        type: "callGlobal"
      }
    ],
    onConsentGranted: [
      {
        global: "mixpanel",
        method: "opt_in_tracking",
        type: "callGlobal"
      }
    ],
    vendor: "mixpanel-analytics",
    vendorDetails: {
      homepageUrl: "https://mixpanel.com/",
      legalName: "Mixpanel, Inc.",
      name: "Mixpanel",
      privacyPolicyUrl: "https://mixpanel.com/legal/privacy-policy/"
    }
  };
  var mixpanel_analytics_resolveMixpanelAnalyticsManifest = function({ token, initOptions }) {
    return resolve_manifest_getCompiledManifest(mixpanelAnalyticsManifest, {
      initOptions: {
        ...initOptions,
        opt_out_persistence_by_default: initOptions?.opt_out_persistence_by_default ?? true,
        opt_out_tracking_by_default: initOptions?.opt_out_tracking_by_default ?? true
      },
      token
    });
  };
  var mixpanel_analytics_mixpanelAnalytics = function({ token, initOptions, scriptUrl }) {
    const skipped = {
      category: "analytics",
      manifest: mixpanelAnalyticsManifest
    };
    const normalizedToken = required_id_model_readId(token);
    if (void 0 === normalizedToken) return required_id_model_skipMissingId("mixpanelAnalytics", "token", skipped);
    if (!/^[a-f0-9]{32}$/iu.test(normalizedToken)) return required_id_model_skipScript("mixpanelAnalytics: token must be a 32-character hexadecimal string", skipped);
    return script_url_model_withScriptUrl(resolvedManifestToScript2(mixpanel_analytics_resolveMixpanelAnalyticsManifest({
      initOptions,
      token: normalizedToken
    })), scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/one-dollar-stats.js
  var ONE_DOLLAR_STATS_SCRIPT_SRC = "https://assets.onedollarstats.com/stonks.js";
  var oneDollarStatsManifest = {
    ...vendorManifestContract,
    category: "analytics",
    install: [
      {
        defer: true,
        src: ONE_DOLLAR_STATS_SCRIPT_SRC,
        type: "loadScript"
      }
    ],
    vendor: "one-dollar-stats",
    vendorDetails: {
      homepageUrl: "https://onedollarstats.com/",
      name: "OneDollarStats",
      privacyPolicyUrl: "https://onedollarstats.com/privacy"
    }
  };
  var SETTING_NAME = /^[a-z][a-z0-9-]*$/u;
  var one_dollar_stats_resolveOneDollarStatsManifest = function(options = {}) {
    if (void 0 !== options.hostname && ("string" != typeof options.hostname || !/^[\p{L}\p{N}-]+(?:\.[\p{L}\p{N}-]+)*(?::\d+)?$/u.test(options.hostname))) throw new Error("oneDollarStats: hostname must be a bare host name like docs.example.com, without a scheme, path, query, or fragment");
    const attributes = {};
    const config = {};
    for (const [setting, value] of Object.entries(options)) {
      if (void 0 === value) continue;
      if (!SETTING_NAME.test(setting)) throw new Error(`oneDollarStats: ${setting} is not a valid setting name; use lowercase letters, digits and hyphens`);
      if ("string" != typeof value) throw new Error(`oneDollarStats: ${setting} must be a string`);
      if ("hash-routing" === setting && "false" === value) continue;
      const key = `setting${Object.keys(config).length}`;
      attributes[`data-${setting}`] = `{{${key}}}`;
      config[key] = value;
    }
    return resolve_manifest_getCompiledManifest({
      ...oneDollarStatsManifest,
      install: [
        {
          attributes,
          defer: true,
          src: ONE_DOLLAR_STATS_SCRIPT_SRC,
          type: "loadScript"
        }
      ]
    }, config);
  };
  var one_dollar_stats_oneDollarStats = function(options = {}) {
    return resolvedManifestToScript2(one_dollar_stats_resolveOneDollarStatsManifest(options));
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/pendo.js
  var pendoManifest = {
    ...vendorManifestContract,
    category: "{{category}}",
    install: [
      {
        async: true,
        src: "https://cdn.pendo.io/agent/static/{{apiKeyPath}}/pendo.js",
        type: "loadScript"
      }
    ],
    onConsentDenied: [
      {
        global: "pendo",
        method: "stopSendingEvents",
        type: "callGlobal"
      }
    ],
    onConsentGranted: [
      {
        global: "pendo",
        method: "startSendingEvents",
        type: "callGlobal"
      }
    ],
    onLoadGranted: [
      {
        args: [
          "{{initializeOptions}}"
        ],
        global: "pendo",
        method: "initialize",
        type: "callGlobal"
      }
    ],
    persistAfterConsentRevoked: true,
    vendor: "pendo",
    vendorDetails: {
      homepageUrl: "https://www.pendo.io/",
      legalName: "Pendo.io, Inc.",
      name: "Pendo",
      privacyPolicyUrl: "https://www.pendo.io/legal/privacy-policy/"
    }
  };
  var pendo_resolvePendoManifest = function({ account, apiKey, category = "analytics", initializeOptions, visitor }) {
    const options = {
      ...initializeOptions
    };
    if (visitor) options.visitor = visitor;
    if (account) options.account = account;
    return resolve_manifest_getCompiledManifest(pendoManifest, {
      apiKeyPath: encodeURIComponent(apiKey),
      category,
      initializeOptions: options
    });
  };
  var pendo_pendo = function(options) {
    const apiKey = required_id_model_readId(options?.apiKey);
    if (!apiKey) return required_id_model_skipMissingId("pendo", "apiKey", {
      category: options?.category ?? "analytics",
      manifest: pendoManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(pendo_resolvePendoManifest({
      account: options.account,
      apiKey,
      category: options.category,
      initializeOptions: options.initializeOptions,
      visitor: options.visitor
    })), options.scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/pirsch.js
  var pirschManifest = {
    ...vendorManifestContract,
    afterLoad: [
      {
        global: "pirschInit",
        type: "callGlobal"
      }
    ],
    category: "analytics",
    install: [
      {
        attributes: {
          "data-code": "{{identificationCode}}",
          "data-dev": "{{dev}}",
          "data-disable-page-views": "{{disablePageViews}}",
          "data-domain": "{{domain}}",
          "data-event-endpoint": "{{eventEndpoint}}",
          "data-hit-endpoint": "{{hitEndpoint}}",
          id: "{{scriptElementId}}"
        },
        defer: true,
        src: "https://api.pirsch.io/{{scriptFile}}",
        type: "loadScript"
      }
    ],
    vendor: "pirsch",
    vendorDetails: {
      homepageUrl: "https://pirsch.io/",
      legalName: "Emvi Software GmbH",
      name: "Pirsch Analytics",
      privacyPolicyUrl: "https://pirsch.io/privacy"
    }
  };
  var pirsch_presenceDataAttribute = function(value) {
    return true === value ? "" : void 0;
  };
  var pirsch_resolvePirschManifest = function(options) {
    const extended = true === options.extended;
    return resolve_manifest_getCompiledManifest(pirschManifest, {
      dev: script_url_model_trimToUndefined(options.dev),
      disablePageViews: pirsch_presenceDataAttribute(options.disablePageViews),
      domain: data_attribute_model_listDataAttribute(options.domain),
      eventEndpoint: script_url_model_trimToUndefined(options.eventEndpoint),
      hitEndpoint: script_url_model_trimToUndefined(options.hitEndpoint),
      identificationCode: options.identificationCode,
      scriptElementId: extended ? "pirschextendedjs" : "pianjs",
      scriptFile: extended ? "pirsch-extended.js" : "pa.js"
    });
  };
  var pirsch_pirsch = function(options) {
    const identificationCode = required_id_model_readId(options.identificationCode);
    if (void 0 === identificationCode) return required_id_model_skipMissingId("pirsch", "identificationCode", {
      category: "analytics",
      manifest: pirschManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(pirsch_resolvePirschManifest({
      ...options,
      identificationCode
    })), options.scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/plausible-analytics.js
  var plausible_analytics_buildPlausibleScriptFile = function(options) {
    if (options.scriptId) return `pa-${options.scriptId.replace(/^pa-(?=.)/u, "")}`;
    if (options.extension) {
      let extensions;
      extensions = Array.isArray(options.extension) ? options.extension.join(".") : options.extension;
      return `script.${extensions}`;
    }
    return "script";
  };
  var plausible_analytics_buildPlausibleInitOptions = function(options) {
    const initOptions = {};
    if (options.customProperties) initOptions.customProperties = options.customProperties;
    if (options.endpoint) initOptions.endpoint = options.endpoint;
    if (options.fileDownloads) initOptions.fileDownloads = options.fileDownloads;
    if (true === options.hashBasedRouting) initOptions.hashBasedRouting = true;
    if (false === options.autoCapturePageviews) initOptions.autoCapturePageviews = false;
    if (void 0 !== options.captureOnLocalhost) initOptions.captureOnLocalhost = options.captureOnLocalhost;
    return initOptions;
  };
  var plausibleAnalyticsManifest = {
    ...vendorManifestContract,
    bootstrap: [
      {
        ifUndefined: true,
        name: "plausible",
        properties: {
          o: "{{initOptions}}"
        },
        queue: {
          property: "q"
        },
        queueFormat: "array",
        type: "defineStubFunction"
      }
    ],
    category: "analytics",
    install: [
      {
        attributes: {
          "data-api": "{{apiAttribute}}",
          "data-domain": "{{domain}}"
        },
        defer: true,
        src: "https://plausible.io/js/{{scriptFile}}.js",
        type: "loadScript"
      }
    ],
    vendor: "plausible-analytics",
    vendorDetails: {
      homepageUrl: "https://plausible.io/",
      legalName: "Plausible Insights O\xDC",
      name: "Plausible Analytics",
      privacyPolicyUrl: "https://plausible.io/privacy"
    }
  };
  var plausible_analytics_resolvePlausibleAnalyticsManifest = function(options) {
    const { scriptId: scriptId2 } = options;
    return resolve_manifest_getCompiledManifest(plausibleAnalyticsManifest, {
      apiAttribute: scriptId2 ? void 0 : options.endpoint,
      domain: scriptId2 ? void 0 : options.domain,
      initOptions: plausible_analytics_buildPlausibleInitOptions(options),
      scriptFile: plausible_analytics_buildPlausibleScriptFile(options)
    });
  };
  var plausible_analytics_plausibleAnalytics = function({ scriptUrl, ...options }) {
    const scriptId2 = required_id_model_readId(options.scriptId);
    const domain = required_id_model_readId(options.domain);
    if (!scriptId2 && !domain) return required_id_model_skipScript("plausibleAnalytics: missing scriptId or domain", {
      category: "analytics",
      manifest: plausibleAnalyticsManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(plausible_analytics_resolvePlausibleAnalyticsManifest({
      ...options,
      domain,
      scriptId: scriptId2
    })), scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/posthog.js
  var DEFAULT_API_HOST = "https://eu.i.posthog.com";
  var DEFAULT_SCRIPT_URL = "https://eu-assets.i.posthog.com/static/array.js";
  var DEFAULT_UI_HOST = "https://eu.posthog.com";
  var DEFAULTS_DATE = "2026-01-30";
  var REGION_HOSTS = {
    eu: {
      apiHost: DEFAULT_API_HOST,
      scriptUrl: DEFAULT_SCRIPT_URL,
      uiHost: DEFAULT_UI_HOST
    },
    us: {
      apiHost: "https://us.i.posthog.com",
      scriptUrl: "https://us-assets.i.posthog.com/static/array.js",
      uiHost: "https://us.posthog.com"
    }
  };
  var posthog_normalizeHost = function(host) {
    return script_url_model_stripTrailingSlashes(host);
  };
  var posthog_regionFromHost = function(host) {
    const normalized = posthog_normalizeHost(host);
    if (/^https:\/\/(?<capture1>app|us|us-assets)(?<capture2>\.i)?\.posthog\.com$/iu.test(normalized)) return "us";
    if (/^https:\/\/(?<capture1>eu|eu-assets)(?<capture2>\.i)?\.posthog\.com$/iu.test(normalized)) return "eu";
  };
  var posthog_deriveScriptUrlFromApiHost = function(apiHost) {
    const normalized = posthog_normalizeHost(apiHost);
    const region = posthog_regionFromHost(normalized);
    if (region) return REGION_HOSTS[region].scriptUrl;
    return `${normalized}/static/array.js`;
  };
  var posthog_resolvePosthogHosts = function(options) {
    const regionDefaults = REGION_HOSTS[options.region ?? "eu"];
    const apiHost = posthog_normalizeHost(options.apiHost ?? regionDefaults.apiHost);
    const inferredRegion = posthog_regionFromHost(apiHost);
    let uiHost;
    uiHost = void 0 !== options.uiHost ? options.uiHost : inferredRegion ? REGION_HOSTS[inferredRegion].uiHost : void 0 === options.region ? apiHost : REGION_HOSTS[options.region].uiHost;
    let scriptUrl;
    const scriptUrlOverride = script_url_model_trimToUndefined(options.scriptUrl);
    scriptUrl = void 0 !== scriptUrlOverride ? scriptUrlOverride : void 0 === options.apiHost ? regionDefaults.scriptUrl : posthog_deriveScriptUrlFromApiHost(apiHost);
    return {
      apiHost,
      scriptUrl,
      uiHost: posthog_normalizeHost(uiHost)
    };
  };
  var posthogManifest = {
    ...vendorManifestContract,
    alwaysLoad: true,
    bootstrap: [
      {
        ifUndefined: true,
        name: "posthog",
        type: "setGlobal",
        value: []
      },
      {
        ifGlobalIsQueue: true,
        path: [
          "posthog",
          "_i"
        ],
        type: "setGlobalPath",
        value: [
          [
            "{{id}}",
            "{{initOptions}}",
            "posthog"
          ]
        ]
      },
      {
        ifGlobalIsQueue: true,
        path: [
          "posthog",
          "people"
        ],
        type: "setGlobalPath",
        value: []
      },
      {
        methods: [
          "capture",
          "opt_in_capturing",
          "opt_out_capturing"
        ],
        target: "posthog",
        type: "defineQueueMethods"
      },
      {
        ifGlobalIsQueue: true,
        methods: [
          {
            behavior: "noop",
            name: "init"
          },
          {
            behavior: "return",
            name: "get_explicit_consent_status",
            value: "pending"
          }
        ],
        target: "posthog",
        type: "defineGlobalMethods"
      }
    ],
    category: "analytics",
    install: [
      {
        async: true,
        attributes: {
          crossorigin: "anonymous",
          "data-api-host": "{{apiHost}}",
          "data-ui-host": "{{uiHost}}"
        },
        src: "{{scriptUrl}}",
        type: "loadScript"
      }
    ],
    onBeforeLoadDenied: [
      {
        queue: "posthog",
        type: "pushToQueue",
        value: [
          "opt_out_capturing"
        ]
      }
    ],
    onBeforeLoadGranted: [
      {
        queue: "posthog",
        type: "pushToQueue",
        value: [
          "opt_in_capturing",
          {
            captureEventName: null
          }
        ]
      }
    ],
    onConsentDenied: [
      {
        global: "posthog",
        method: "opt_out_capturing",
        type: "callGlobal"
      }
    ],
    onConsentGranted: [
      {
        global: "posthog",
        method: "opt_in_capturing",
        type: "callGlobal"
      }
    ],
    onLoadDenied: [
      {
        global: "posthog",
        method: "opt_out_capturing",
        type: "callGlobal"
      }
    ],
    onLoadGranted: [
      {
        args: [
          {
            captureEventName: null
          }
        ],
        global: "posthog",
        method: "opt_in_capturing",
        type: "callGlobal"
      }
    ],
    vendor: "posthog",
    vendorDetails: {
      homepageUrl: "https://posthog.com/",
      legalName: "PostHog Inc.",
      name: "PostHog",
      privacyPolicyUrl: "https://posthog.com/privacy"
    }
  };
  var posthogAfterConsentManifest = {
    ...posthogManifest,
    alwaysLoad: void 0,
    onConsentDenied: [
      {
        ifGlobalIsQueue: true,
        path: [
          "posthog",
          "_i"
        ],
        type: "setGlobalPath",
        value: []
      },
      ...posthogManifest.onConsentDenied
    ]
  };
  var posthog_resolveFeatureInitOptions = function(features = {}) {
    const initOptions = {};
    if (void 0 !== features.surveys) initOptions.disable_surveys = !features.surveys;
    if (void 0 !== features.heatmaps) initOptions.capture_heatmaps = features.heatmaps;
    if (void 0 !== features.deadClicks) initOptions.capture_dead_clicks = features.deadClicks;
    if (void 0 !== features.webVitals) initOptions.capture_performance = {
      web_vitals: features.webVitals
    };
    if (void 0 !== features.featureFlags) initOptions.advanced_disable_feature_flags = !features.featureFlags;
    return initOptions;
  };
  var posthog_resolvePosthogManifest = function(options) {
    const { apiHost, uiHost, scriptUrl } = posthog_resolvePosthogHosts(options);
    const manifest = "after-consent" === options.loadMode ? posthogAfterConsentManifest : posthogManifest;
    return resolve_manifest_getCompiledManifest(manifest, {
      apiHost,
      id: options.id,
      initOptions: {
        cookieless_mode: "on_reject",
        defaults: DEFAULTS_DATE,
        ...posthog_resolveFeatureInitOptions(options.features),
        ...options.initOptions,
        api_host: apiHost,
        ui_host: uiHost
      },
      scriptUrl,
      uiHost
    });
  };
  var posthog_posthog = function(options) {
    if ("disabled" === options.loadMode) return {
      callbackOnly: true,
      category: "analytics",
      id: "posthog"
    };
    const id = required_id_model_readId(options.id);
    if (void 0 === id) return required_id_model_skipMissingId("posthog", "id", {
      category: "analytics",
      manifest: posthogManifest
    });
    return resolvedManifestToScript2(posthog_resolvePosthogManifest({
      ...options,
      id,
      loadMode: options.loadMode
    }));
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/promptwatch.js
  var promptwatchManifest = {
    ...vendorManifestContract,
    category: "analytics",
    install: [
      {
        async: true,
        attributes: {
          "data-project-id": "{{projectId}}"
        },
        src: "https://ingest.promptwatch.com/js/client.min.js",
        type: "loadScript"
      }
    ],
    vendor: "promptwatch",
    vendorDetails: {
      homepageUrl: "https://promptwatch.com/",
      legalName: "Promptwatch B.V.",
      name: "Promptwatch",
      privacyPolicyUrl: "https://promptwatch.com/privacy-policy"
    }
  };
  var promptwatch_resolvePromptwatchManifest = function({ projectId }) {
    return resolve_manifest_getCompiledManifest(promptwatchManifest, {
      projectId
    });
  };
  var promptwatch_promptwatch = function({ projectId, scriptUrl }) {
    const normalizedProjectId = required_id_model_readId(projectId);
    if (void 0 === normalizedProjectId) return required_id_model_skipMissingId("promptwatch", "projectId", {
      category: "analytics",
      manifest: promptwatchManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(promptwatch_resolvePromptwatchManifest({
      projectId: normalizedProjectId
    })), scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/revnu.js
  var grantRevnu = {
    args: [
      "granted"
    ],
    global: "revnu",
    method: "consent",
    type: "callGlobal"
  };
  var denyRevnu = {
    ...grantRevnu,
    args: [
      "denied"
    ]
  };
  var revnuManifest = {
    ...vendorManifestContract,
    category: "analytics",
    install: [
      {
        async: true,
        attributes: {
          "data-consent": "pending",
          "data-site": "{{siteKey}}"
        },
        src: "https://revnu.com/v1.js",
        type: "loadScript"
      }
    ],
    onConsentDenied: [
      denyRevnu
    ],
    onConsentGranted: [
      grantRevnu
    ],
    onLoadDenied: [
      denyRevnu
    ],
    onLoadGranted: [
      grantRevnu
    ],
    persistAfterConsentRevoked: true,
    vendor: "revnu",
    vendorDetails: {
      homepageUrl: "https://revnu.com/",
      legalName: "IT5 Inc.",
      name: "Revnu",
      privacyPolicyUrl: "https://revnu.com/privacy"
    }
  };
  var revnu_resolveRevnuManifest = function({ siteKey }) {
    return resolve_manifest_getCompiledManifest(revnuManifest, {
      siteKey
    });
  };
  var revnu_revnu = function({ siteKey, scriptUrl }) {
    const normalizedSiteKey = required_id_model_readId(siteKey);
    if (void 0 === normalizedSiteKey) return required_id_model_skipMissingId("revnu", "siteKey", {
      category: "analytics",
      manifest: revnuManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(revnu_resolveRevnuManifest({
      siteKey: normalizedSiteKey
    })), scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/rybbit-analytics.js
  var rybbitAnalyticsManifest = {
    ...vendorManifestContract,
    category: "analytics",
    install: [
      {
        attributes: {
          "data-api-key": "{{apiKey}}",
          "data-auto-track-pageview": "{{autoTrackPageview}}",
          "data-debounce": "{{debounce}}",
          "data-mask-patterns": "{{maskPatterns}}",
          "data-session-replay": "{{sessionReplay}}",
          "data-site-id": "{{siteId}}",
          "data-skip-patterns": "{{skipPatterns}}",
          "data-track-errors": "{{trackErrors}}",
          "data-track-outbound": "{{trackOutbound}}",
          "data-track-query": "{{trackQuery}}",
          "data-track-spa": "{{trackSpa}}",
          "data-web-vitals": "{{webVitals}}"
        },
        defer: true,
        src: "https://app.rybbit.io/api/script.js",
        type: "loadScript"
      }
    ],
    vendor: "rybbit-analytics",
    vendorDetails: {
      homepageUrl: "https://rybbit.com/",
      name: "Rybbit",
      privacyPolicyUrl: "https://rybbit.com/privacy"
    }
  };
  var rybbit_analytics_resolveRybbitAnalyticsManifest = function({ siteId, autoTrackPageview, trackSpa, trackQuery, trackOutbound, trackErrors, sessionReplay, webVitals, skipPatterns, maskPatterns, debounce, apiKey }) {
    return resolve_manifest_getCompiledManifest(rybbitAnalyticsManifest, {
      apiKey,
      autoTrackPageview: data_attribute_model_booleanDataAttribute(autoTrackPageview),
      debounce: void 0 === debounce ? void 0 : String(debounce),
      maskPatterns: maskPatterns ? JSON.stringify(maskPatterns) : void 0,
      sessionReplay: data_attribute_model_booleanDataAttribute(sessionReplay),
      siteId: String(siteId),
      skipPatterns: skipPatterns ? JSON.stringify(skipPatterns) : void 0,
      trackErrors: data_attribute_model_booleanDataAttribute(trackErrors),
      trackOutbound: data_attribute_model_booleanDataAttribute(trackOutbound),
      trackQuery: data_attribute_model_booleanDataAttribute(trackQuery),
      trackSpa: data_attribute_model_booleanDataAttribute(trackSpa),
      webVitals: data_attribute_model_booleanDataAttribute(webVitals)
    });
  };
  var rybbit_analytics_rybbitAnalytics = function({ scriptUrl, analyticsHost, ...options }) {
    const siteId = required_id_model_readId(options.siteId);
    if (void 0 === siteId) return required_id_model_skipMissingId("rybbitAnalytics", "siteId", {
      category: "analytics",
      manifest: rybbitAnalyticsManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(rybbit_analytics_resolveRybbitAnalyticsManifest({
      ...options,
      siteId
    })), script_url_model_trimToUndefined(scriptUrl) ?? (analyticsHost ? script_url_model_joinUrlPath(analyticsHost, "script.js") : void 0));
  };

  // node_modules/@inth/sdk/lib/core/dist/index.js
  init_dist();
  init_types();

  // node_modules/@inth/integrations/dist/engine/is-record.model.js
  var is_record_model_isRecord = function(value) {
    return null !== value && "object" == typeof value && !Array.isArray(value);
  };

  // node_modules/@inth/integrations/dist/vendors/_shared/permitted.js
  var permitted_permitted = function(info, condition) {
    if (info.vendor?.granted === false) return false;
    return void 0 === condition ? info.hasConsent : has_has(condition, info.consents);
  };

  // node_modules/@inth/integrations/dist/vendors/_shared/replay-scheduler.js
  var replay_scheduler_waitForStage = function(signal, subscribe, timeout) {
    return new Promise((resolve) => {
      if (signal.aborted) return void resolve(false);
      let cleanup = () => {
      };
      let timer;
      const finish = () => {
        cleanup();
        clearTimeout(timer);
        signal.removeEventListener("abort", finish);
        resolve(!signal.aborted);
      };
      signal.addEventListener("abort", finish, {
        once: true
      });
      cleanup = subscribe(finish);
      if (void 0 !== timeout) timer = setTimeout(finish, timeout);
    });
  };
  var replay_scheduler_waitForReplayPaint = function(signal) {
    if ("function" == typeof performance.getEntriesByName && performance.getEntriesByName("first-contentful-paint").length > 0) return Promise.resolve(!signal.aborted);
    return replay_scheduler_waitForStage(signal, (ready) => {
      if ("u" < typeof PerformanceObserver) return () => {
      };
      const observer = new PerformanceObserver((entries) => {
        if (entries.getEntriesByName("first-contentful-paint").length > 0) ready();
      });
      try {
        observer.observe({
          buffered: true,
          type: "paint"
        });
      } catch {
        observer.disconnect();
      }
      return () => observer.disconnect();
    }, 2e3);
  };
  var replay_scheduler_waitForReplayLoad = function(signal) {
    if ("complete" === document.readyState) return Promise.resolve(!signal.aborted);
    return replay_scheduler_waitForStage(signal, (ready) => {
      window.addEventListener("load", ready, {
        once: true
      });
      return () => window.removeEventListener("load", ready);
    });
  };
  var replay_scheduler_waitForReplayIdle = function(signal) {
    return replay_scheduler_waitForStage(signal, (ready) => {
      if ("function" == typeof window.requestIdleCallback) {
        const handle2 = window.requestIdleCallback(ready, {
          timeout: 1e3
        });
        return () => window.cancelIdleCallback(handle2);
      }
      const handle = setTimeout(ready, 0);
      return () => clearTimeout(handle);
    });
  };

  // node_modules/@inth/integrations/dist/vendors/_shared/sentry-replay-session.store.js
  var replaySessionKey = "sentryReplaySession";
  var forgetReplaySession = () => {
    try {
      globalThis.sessionStorage?.removeItem(replaySessionKey);
    } catch {
    }
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/sentry.js
  var scriptId = "sentry";
  var replayName = "Replay";
  var tracingName = "BrowserTracing";
  var defaultCategory = "analytics";
  var errorsCategory = "analytics";
  var clientRetryMs = 100;
  var errorTags = {
    "inth.integration": "sentry"
  };
  var urlDetailsPattern = /[?#]/u;
  var cdnBaseUrl2 = "https://browser.sentry-cdn.com";
  var defaultVersion = "11.4.0";
  var errorsBundle = "bundle.min.js";
  var tracingBundle = "bundle.tracing.min.js";
  var replayBundle = "replay.min.js";
  var defaultIntegrity = {
    [errorsBundle]: "sha384-yR8WDlaM5tdf6UYPdUkCyZhW0OUuGNnKT8haW281Se9cj9eZP3z+iKwFvivogWnz",
    [replayBundle]: "sha384-mwyc35qA4ycC37dBKk3A7bdqEVGlz8Tk4XkoS0DE4B/No3NgDuhHiofBKNu9PPQh",
    [tracingBundle]: "sha384-leCZtyH0v+/d38CQgHkDf/buaYk8uIH2vrAwzlLXVLKTcrvUWEUGan36c9ooM12N"
  };
  var clientStates = /* @__PURE__ */ new WeakMap();
  var replayStates = /* @__PURE__ */ new WeakMap();
  var activeGates = /* @__PURE__ */ new Set();
  var starts = /* @__PURE__ */ new WeakMap();
  var isProduction = () => globalThis.process?.env?.NODE_ENV === "production";
  var warn = (message) => {
    if (!isProduction()) console.warn(`[inth] ${message}`);
  };
  var getSentryGlobal = () => globalThis.Sentry;
  var isReplay = (value) => "object" == typeof value && null !== value && "stop" in value && "function" == typeof value.stop && "start" in value && "function" == typeof value.start && "startBuffering" in value && "function" == typeof value.startBuffering && "getRecordingMode" in value && "function" == typeof value.getRecordingMode;
  var findReplay = (client) => {
    const integration2 = client.getIntegrationByName(replayName);
    return isReplay(integration2) ? integration2 : void 0;
  };
  var deniedDataCollection = () => ({
    cookies: false,
    databaseQueryData: false,
    frameContextLines: 0,
    genAI: {
      inputs: false,
      outputs: false
    },
    graphQL: {
      document: false,
      variables: false
    },
    httpBodies: [],
    httpHeaders: {
      request: false,
      response: false
    },
    queryParams: false,
    queues: false,
    stackFrameVariables: false,
    urlQueryParams: false,
    userInfo: false
  });
  var applyPii = (client, state) => {
    const dataCollection = client.getDataCollectionOptions?.();
    if (dataCollection && state.collection) {
      const denied = deniedDataCollection();
      for (const field of Object.keys(denied)) if (Object.hasOwn(state.collection, field)) dataCollection[field] = state.piiAllowed ? state.collection[field] : denied[field];
    }
    const settings = client.getSdkMetadata?.()?.sdk?.settings;
    if (settings && void 0 !== state.inferIp && "never" !== state.inferIp) settings.infer_ip = state.piiAllowed ? state.inferIp : "never";
  };
  var loadScriptElement = (src, integrity, nonce) => new Promise((resolve, reject) => {
    const element = document.createElement("script");
    element.src = src;
    element.async = true;
    element.setAttribute("crossorigin", "anonymous");
    if (nonce) element.nonce = nonce;
    if (integrity) element.setAttribute("integrity", integrity);
    element.addEventListener("load", () => {
      resolve();
    });
    element.addEventListener("error", () => {
      reject(new Error(`Could not load ${src}`));
    });
    document.head.append(element);
  });
  var stripUrlDetails = (url) => {
    const details = url.search(urlDetailsPattern);
    return -1 === details ? url : url.slice(0, details);
  };
  var redactCollectedAttributes = (payload) => {
    if (!is_record_model_isRecord(payload)) return;
    for (const field of [
      "attributes",
      "data"
    ]) {
      const attributes = payload[field];
      if (is_record_model_isRecord(attributes)) {
        for (const key of Object.keys(attributes)) if (key.startsWith("user.") || key.startsWith("sentry.user.") || key.startsWith("http.request.header.") || key.startsWith("http.response.header.") || "url.query" === key || "url.fragment" === key) Reflect.deleteProperty(attributes, key);
        else if ("url.full" === key || "http.url" === key) {
          const value = attributes[key];
          if ("string" == typeof value) attributes[key] = stripUrlDetails(value);
          else if (is_record_model_isRecord(value) && "string" == typeof value.value) value.value = stripUrlDetails(value.value);
        }
      }
    }
  };
  var withReplayHooks = (replay, setup) => {
    const binding = replayStates.get(replay);
    if (!binding) return setup();
    const { client } = binding;
    const { on } = client;
    const register = on;
    client.on = (name, listener) => {
      const unsubscribe = register.call(client, name, listener);
      binding.hooks.push({
        callback: listener,
        name,
        unsubscribe
      });
      return unsubscribe;
    };
    try {
      return setup();
    } finally {
      client.on = on;
    }
  };
  var guardReplay = (client, replay, state) => {
    const binding = replayStates.get(replay);
    if (binding) {
      if (binding.client !== client) {
        const register = client.on;
        for (const hook of binding.hooks) {
          if ("function" == typeof hook.unsubscribe) hook.unsubscribe();
          hook.unsubscribe = register.call(client, hook.name, hook.callback);
        }
      }
      binding.client = client;
      binding.state = state;
      return;
    }
    replayStates.set(replay, {
      client,
      hooks: [],
      state
    });
    const allowed = () => {
      const current = replayStates.get(replay)?.state;
      return Boolean(current?.replayAllowed && !current.stopping && !current.stopFailed);
    };
    const { flush } = replay;
    if (flush) replay.flush = (options) => allowed() ? withReplayHooks(replay, () => flush.call(replay, options)) : Promise.resolve();
    for (const method of [
      "start",
      "startBuffering"
    ]) {
      const start2 = replay[method];
      replay[method] = () => {
        if (allowed()) withReplayHooks(replay, () => start2.call(replay));
      };
    }
  };
  var redactFeedback = (contexts) => {
    if (is_record_model_isRecord(contexts.feedback)) {
      delete contexts.feedback.contact_email;
      delete contexts.feedback.name;
    }
  };
  var redactRequest = (request) => {
    if (!is_record_model_isRecord(request)) return;
    for (const field of [
      "headers",
      "cookies",
      "data",
      "body",
      "query_string"
    ]) Reflect.deleteProperty(request, field);
    if ("string" == typeof request.url) request.url = stripUrlDetails(request.url);
  };
  var redactBreadcrumbs = (breadcrumbs) => {
    if (!Array.isArray(breadcrumbs)) return;
    for (const breadcrumb of breadcrumbs) {
      if (!is_record_model_isRecord(breadcrumb) || !is_record_model_isRecord(breadcrumb.data)) continue;
      let fields = [];
      if ("navigation" === breadcrumb.category) fields = [
        "from",
        "to"
      ];
      else if ("http" === breadcrumb.type || "fetch" === breadcrumb.category || "xhr" === breadcrumb.category) fields = [
        "url"
      ];
      for (const field of fields) {
        const url = breadcrumb.data[field];
        if ("string" == typeof url) breadcrumb.data[field] = stripUrlDetails(url);
      }
    }
  };
  var redactEnvelope = (envelope) => {
    for (const [header, payload] of envelope[1]) if (is_record_model_isRecord(payload)) switch (header.type) {
      case "event":
      case "transaction":
      case "replay_event":
      case "feedback":
        delete payload.user;
        redactRequest(payload.request);
        redactBreadcrumbs(payload.breadcrumbs);
        if (is_record_model_isRecord(payload.contexts)) {
          redactCollectedAttributes(payload.contexts.trace);
          if ("feedback" === header.type) redactFeedback(payload.contexts);
        }
        if (Array.isArray(payload.spans)) for (const span of payload.spans) redactCollectedAttributes(span);
        break;
      case "user_report":
        delete payload.email;
        delete payload.name;
        break;
      case "session":
        delete payload.did;
        if (is_record_model_isRecord(payload.attrs)) delete payload.attrs.ip_address;
        break;
      case "log":
      case "trace_metric":
      case "span":
        redactCollectedAttributes(payload);
        if (Array.isArray(payload.items)) for (const item of payload.items) redactCollectedAttributes(item);
        if (is_record_model_isRecord(payload.ingest_settings)) payload.ingest_settings.infer_ip = "never";
        break;
      default:
        break;
    }
  };
  var stopReplay = (client, state, report) => {
    const replay = findReplay(client);
    if (replay && replayStates.has(replay) && replayStates.get(replay)?.state !== state) return;
    try {
      if (replay && !state.stopping) {
        const pending = replay.stop({
          flush: false
        });
        state.stopping = (async () => {
          try {
            await pending;
            state.stopFailed = false;
          } catch (error) {
            state.stopFailed = true;
            report(error);
          } finally {
            state.stopping = void 0;
          }
        })();
      }
    } catch (error) {
      state.stopFailed = true;
      report(error);
    } finally {
      forgetReplaySession();
    }
  };
  var applyClientPermissions = (client, state, report) => {
    const gates = [
      ...state.gates
    ];
    const clientOptions = client.getOptions();
    const enabled = false !== clientOptions.enabled;
    if (enabled !== state.lastEnabled) state.enabled = enabled;
    if (gates.length > 0) state.errorsAllowed = gates.every((gate) => gate.permissions.errors);
    clientOptions.enabled = state.enabled && state.errorsAllowed;
    state.lastEnabled = false !== clientOptions.enabled;
    state.piiAllowed = gates.length > 0 && gates.every((gate) => gate.permissions.pii);
    state.replayAllowed = gates.length > 0 && gates.every((gate) => gate.permissions.replay) && state.piiAllowed && false !== clientOptions.enabled && Boolean(client.getDsn());
    applyPii(client, state);
    if (!state.replayAllowed) stopReplay(client, state, report);
    for (const gate of gates) gate.onChange(client, state);
  };
  var detachGate = (gate) => {
    const { client } = gate;
    if (!client) return;
    const state = clientStates.get(client);
    state?.gates.delete(gate);
    if (state?.gates.size === 0) state.errorsAllowed = !gate.errorsGated;
    gate.client = void 0;
    gate.onChange();
    return client;
  };
  var syncClientGates = (released, releasedReport) => {
    const clients = /* @__PURE__ */ new Map();
    if (released && releasedReport) clients.set(released, releasedReport);
    for (const gate of activeGates) try {
      const client = gate.getClient();
      if (client !== gate.client) {
        const previous = detachGate(gate);
        if (previous) clients.set(previous, gate.report);
        if (client) {
          gate.getState(client).gates.add(gate);
          gate.client = client;
        }
      }
      if (gate.client) clients.set(gate.client, gate.report);
    } catch (error) {
      gate.report(error);
      if (gate.client) clients.set(gate.client, gate.report);
    }
    for (const [client, report] of clients) {
      const state = clientStates.get(client);
      if (state) applyClientPermissions(client, state, report);
    }
  };
  var createGate = (options) => {
    let latest;
    let disposed = false;
    let revision = 0;
    let replayWanted;
    let piiWanted;
    let clientTimer;
    let pendingReplay;
    const report = (error) => {
      try {
        if (options.onError) options.onError(error);
        else options.getClient()?.captureException(error, {
          captureContext: {
            tags: errorTags
          }
        });
      } catch {
      }
    };
    const settle = async (pending) => {
      try {
        await pending;
      } catch (error) {
        report(error);
      }
    };
    const getState = (client) => {
      const known = clientStates.get(client);
      if (known) return known;
      const collection = client.getDataCollectionOptions?.();
      const state = {
        collection: collection ? {
          ...collection
        } : void 0,
        enabled: false !== client.getOptions().enabled,
        errorsAllowed: true,
        gates: /* @__PURE__ */ new Set(),
        inferIp: client.getSdkMetadata?.()?.sdk?.settings?.infer_ip,
        lastEnabled: false !== client.getOptions().enabled,
        piiAllowed: false,
        replayAllowed: false
      };
      clientStates.set(client, state);
      client.addEventProcessor((event) => {
        if (!state.piiAllowed) delete event.user;
        return event;
      });
      const filterEnvelope = (envelope) => {
        if (!state.replayAllowed || state.stopping) for (let index = envelope[1].length - 1; index >= 0; index -= 1) {
          const type = envelope[1][index]?.[0].type;
          if ("replay_event" === type || "replay_recording" === type) envelope[1].splice(index, 1);
        }
        if (!state.piiAllowed) redactEnvelope(envelope);
      };
      client.on("beforeEnvelope", filterEnvelope);
      const transport = client.getTransport?.();
      if (transport) {
        const { send } = transport;
        transport.send = (envelope) => {
          filterEnvelope(envelope);
          return send.call(transport, envelope);
        };
      }
      client.on("beforeSendSession", (session) => {
        if (state.piiAllowed) return;
        session.did = void 0;
        session.ipAddress = void 0;
        if (session.attrs) session.attrs.ip_address = void 0;
      });
      const { close } = client;
      if (close) client.close = (timeout) => {
        state.enabled = false;
        return close.call(client, timeout);
      };
      if (!options.startsSentry && state.collection?.userInfo === true && !has_has(options.piiCategory, ALL_DENIED)) warn("Sentry.init ran before Inth, so its first session can infer the visitor IP address before consent. Pass init to sentry(), or disable SDK collection and filter startup events as described in the Sentry integration guide.");
      const existing = findReplay(client);
      if (existing) {
        guardReplay(client, existing, state);
        state.mode = existing.getRecordingMode() ?? null;
        warn("Sentry Replay was added in Sentry.init, so it loads and may record before consent. Remove replayIntegration() from Sentry.init and let sentry() load Replay instead.");
      }
      return state;
    };
    const isClientEnabled = (client, state) => state.enabled && false !== client.getOptions().enabled && Boolean(client.getDsn());
    const gate = {
      errorsGated: options.errorsGated,
      getClient: options.getClient,
      getState,
      onChange: (client, state) => {
        const replayAllowed = state?.replayAllowed ?? false;
        if (replayAllowed !== replayWanted) {
          replayWanted = replayAllowed;
          revision += 1;
          pendingReplay?.abort();
          pendingReplay = void 0;
        }
        queueReplay();
        if (!client || !state) {
          piiWanted = void 0;
          return;
        }
        if (options.setUser && state.piiAllowed !== piiWanted) {
          piiWanted = state.piiAllowed;
          try {
            const user = state.piiAllowed ? options.user?.() : null;
            if (void 0 !== user) options.setUser(user);
          } catch (error) {
            report(error);
          }
        }
      },
      permissions: {
        errors: false,
        pii: false,
        replay: false
      },
      report
    };
    const sync = () => {
      if (disposed || !latest) return;
      syncClientGates();
      return gate.client;
    };
    const loadReplay = async (state) => {
      const { loadReplay: loadIntegration } = options;
      if (!loadIntegration) return;
      state.loading ?? (state.loading = (async () => await loadIntegration())());
      try {
        const replay = await state.loading;
        if (!isReplay(replay)) throw new Error("replay.load() did not return a Sentry Replay integration. Sentry CDN bundles without Replay return a placeholder; load replay.min.js first.");
        return replay;
      } catch (error) {
        state.loading = void 0;
        throw error;
      }
    };
    const resumeReplay = async (replay, state, signal, allowed) => {
      if (replayStates.get(replay)?.state !== state) return;
      if (void 0 !== replay.getRecordingMode()) return;
      if (!await replay_scheduler_waitForReplayIdle(signal) || !allowed()) return;
      if ("session" === state.mode) replay.start();
      else if ("buffer" === state.mode) replay.startBuffering();
    };
    const attachReplay = async (client, state, replay, signal, allowed) => {
      const previousState = replayStates.get(replay)?.state;
      if (previousState && previousState !== state) {
        await previousState.stopping;
        if (previousState.stopFailed) return;
      }
      if (!allowed()) return;
      if (!await replay_scheduler_waitForReplayIdle(signal) || !allowed() || findReplay(client)) return;
      guardReplay(client, replay, state);
      withReplayHooks(replay, () => client.addIntegration(replay));
      state.mode = previousState ? previousState.mode ?? null : replay.getRecordingMode() ?? null;
      if (allowed()) await resumeReplay(replay, state, signal, allowed);
      else stopReplay(client, state, report);
    };
    const startReplay = async (startRevision, signal) => {
      const isCurrent = () => !signal.aborted && !disposed && true === replayWanted && startRevision === revision;
      if (!await replay_scheduler_waitForReplayPaint(signal) || !isCurrent()) return;
      if (!await replay_scheduler_waitForReplayLoad(signal) || !isCurrent()) return;
      const client = sync();
      if (!client || !isCurrent()) return;
      const state = getState(client);
      const allowed = () => isCurrent() && state.gates.has(gate) && state.replayAllowed && options.getClient() === client && isClientEnabled(client, state);
      if (!allowed()) return;
      await state.stopping;
      if (!allowed() || state.stopFailed) return;
      const existing = findReplay(client);
      if (existing) return void await resumeReplay(existing, state, signal, allowed);
      if (options.canLoadReplay?.(client) === false) return;
      const replay = await loadReplay(state);
      if (!replay) return;
      await attachReplay(client, state, replay, signal, allowed);
    };
    const queueReplay = () => {
      if (pendingReplay || disposed || !replayWanted) return;
      const controller = new AbortController();
      pendingReplay = controller;
      (async () => {
        try {
          await startReplay(revision, controller.signal);
        } catch (error) {
          report(error);
        } finally {
          if (pendingReplay === controller) pendingReplay = void 0;
        }
      })();
    };
    const retrySync = () => {
      if (void 0 !== clientTimer || disposed || !latest?.errors) return;
      clientTimer = setTimeout(() => {
        clientTimer = void 0;
        try {
          if (sync()) queueReplay();
          else retrySync();
        } catch (error) {
          report(error);
        }
      }, clientRetryMs);
    };
    const denyClient = (released) => {
      try {
        syncClientGates(released, report);
        const client = options.getClient();
        if (!client) return;
        const existing = clientStates.get(client);
        if (existing && existing.gates.size > 0) return;
        const state = existing ?? getState(client);
        state.errorsAllowed = !options.errorsGated;
        applyClientPermissions(client, state, report);
        options.setUser?.(null);
      } catch (error) {
        report(error);
      }
    };
    const start2 = async () => {
      if (!options.start) return;
      let pending = starts.get(options.getClient);
      if (!pending) {
        pending = options.start();
        starts.set(options.getClient, pending);
      }
      try {
        await pending;
      } catch (error) {
        starts.delete(options.getClient);
        throw error;
      }
      if (disposed) denyClient();
      else if (sync()) queueReplay();
    };
    const update = (info) => {
      if (disposed) return;
      const registrations2 = getScriptRegistrations(info);
      const every = (category) => registrations2.every((state) => permitted_permitted(state, category));
      const errors = !options.errorsGated || every(errorsCategory);
      latest = {
        errors,
        pii: every(options.piiCategory),
        replay: errors && every(options.replayCategory)
      };
      if (!errors) {
        clearTimeout(clientTimer);
        clientTimer = void 0;
      }
      if ("u" < typeof document) return;
      gate.permissions = latest;
      activeGates.add(gate);
      if (errors && options.start) settle(start2());
      try {
        if (!sync()) retrySync();
        queueReplay();
      } catch (error) {
        report(error);
      }
    };
    const dispose = () => {
      if (disposed) return;
      disposed = true;
      revision += 1;
      pendingReplay?.abort();
      pendingReplay = void 0;
      clearTimeout(clientTimer);
      clientTimer = void 0;
      latest = void 0;
      activeGates.delete(gate);
      denyClient(detachGate(gate));
    };
    const initialize = () => {
      if (disposed) denyClient();
      else sync();
    };
    return {
      dispose,
      initialize,
      report,
      sync,
      update
    };
  };
  var sentryManifest = {
    ...vendorManifestContract,
    alwaysLoad: true,
    category: "necessary",
    install: [
      {
        async: true,
        attributes: {
          crossorigin: "anonymous",
          integrity: "{{integrity}}"
        },
        src: "{{scriptUrl}}",
        type: "loadScript"
      }
    ],
    vendor: "sentry",
    vendorDetails: {
      homepageUrl: "https://sentry.io/",
      legalName: "Functional Software, Inc.",
      name: "Sentry",
      privacyPolicyUrl: "https://sentry.io/privacy/"
    }
  };
  var hasPositiveRate = (value) => "number" == typeof value && value > 0;
  var hasReplayLoader = (options) => {
    if (void 0 === options.dsn) return void 0 !== options.replay;
    return false !== options.replay && (hasPositiveRate(options.initOptions?.replaysSessionSampleRate) || hasPositiveRate(options.initOptions?.replaysOnErrorSampleRate));
  };
  var isNamed = (value, name) => "object" == typeof value && null !== value && "name" in value && value.name === name;
  var withConsentInitOptions = (initOptions, beforeCapture) => {
    const integrations = initOptions.integrations;
    return {
      ...initOptions,
      integrations: (defaults) => {
        const list = "function" == typeof integrations ? integrations(defaults) : [
          ...defaults,
          ...integrations ?? []
        ];
        return [
          {
            beforeSetup: beforeCapture,
            name: "InthConsent",
            setup: beforeCapture
          },
          ...list.filter((integration2) => "InthConsent" !== integration2.name)
        ];
      }
    };
  };
  var createInitOptions = (sentryGlobal, dsn, initOptions, tracing, beforeCapture) => {
    const integrations = initOptions.integrations;
    return withConsentInitOptions({
      ...initOptions,
      dsn,
      integrations: (defaults) => {
        let list;
        list = "function" == typeof integrations ? integrations(defaults) : [
          ...defaults,
          ...integrations ?? []
        ];
        if (tracing && sentryGlobal.browserTracingIntegration && !list.some((integration2) => isNamed(integration2, tracingName))) list.push(sentryGlobal.browserTracingIntegration());
        return list;
      }
    }, beforeCapture);
  };
  var getCategory = (options, replayCategory, piiCategory) => {
    const afterConsent = "after-consent" === options.loadMode;
    const features = {
      or: [
        .../* @__PURE__ */ new Set([
          "necessary",
          ...afterConsent ? [
            errorsCategory
          ] : [],
          ...replayCategory ? [
            replayCategory
          ] : [],
          piiCategory
        ])
      ]
    };
    if (afterConsent && void 0 !== options.dsn) return {
      and: [
        errorsCategory,
        features
      ]
    };
    return features;
  };
  var cdnClients = /* @__PURE__ */ new WeakMap();
  var activeCdnConfigurations = /* @__PURE__ */ new WeakSet();
  var loadedCdnBundles = /* @__PURE__ */ new WeakSet();
  var createCdnScript = (options, category, gateOptions) => {
    const dsn = required_id_model_readId(options.dsn) ?? "";
    const version = script_url_model_trimToUndefined(options.version) ?? defaultVersion;
    const initOptions = options.initOptions ?? {};
    const tracing = options.tracing ?? (void 0 !== initOptions.tracesSampleRate || void 0 !== initOptions.tracesSampler);
    const bundle = tracing ? tracingBundle : errorsBundle;
    const integrityFor = (file) => version === defaultVersion ? defaultIntegrity[file] : void 0;
    const replayAllowed = hasReplayLoader(options);
    const replayOptions = false === options.replay ? void 0 : options.replay?.options;
    let nonce;
    const gate = createGate({
      ...gateOptions,
      canLoadReplay: (client) => {
        const owner = cdnClients.get(client);
        return owner === options || void 0 !== owner && !activeCdnConfigurations.has(owner);
      },
      getClient: () => getSentryGlobal()?.getClient(),
      loadReplay: replayAllowed ? async () => {
        await loadScriptElement(`${cdnBaseUrl2}/${version}/${replayBundle}`, integrityFor(replayBundle), nonce);
        return getSentryGlobal()?.replayIntegration?.(replayOptions);
      } : void 0,
      setUser: (user) => {
        getSentryGlobal()?.setUser(user);
      },
      startsSentry: true
    });
    const update = (info) => {
      activeCdnConfigurations.add(options);
      if (info.element) nonce = info.element.nonce || void 0;
      gate.update(info);
    };
    const resolved = resolve_manifest_resolveManifest(sentryManifest, {
      integrity: integrityFor(bundle),
      scriptUrl: `${cdnBaseUrl2}/${version}/${bundle}`
    });
    let initialized = false;
    const initialize = (info) => {
      update(info);
      if (initialized || "after-consent" === options.loadMode && !info.hasConsent) return;
      const sentryGlobal = getSentryGlobal();
      try {
        const previous = sentryGlobal?.getClient();
        if (sentryGlobal && (!previous || cdnClients.get(previous) !== options)) {
          const previousState = previous && clientStates.get(previous);
          const previousReplay = previous && findReplay(previous);
          sentryGlobal.init(createInitOptions(sentryGlobal, dsn, initOptions, tracing, () => {
            gate.initialize();
          }));
          const client = sentryGlobal.getClient();
          if (client) {
            const state = clientStates.get(client);
            if (client !== previous && state) state.loading = previousState?.loading ?? (previousReplay ? Promise.resolve(previousReplay) : void 0);
            cdnClients.set(client, options);
            initialized = true;
          }
        } else if (previous) initialized = true;
      } catch (error) {
        gate.report(error);
      }
      update(info);
    };
    return {
      ...resolved,
      alwaysLoad: "after-consent" === options.loadMode ? void 0 : true,
      category,
      observeConsentBeforeLoad: true,
      onBeforeLoad: update,
      onConsentChange: (info) => {
        if (info.element && loadedCdnBundles.has(info.element)) initialize(info);
        else update(info);
      },
      onDispose: () => {
        activeCdnConfigurations.delete(options);
        gate.dispose();
      },
      onError: (info) => gate.report(info.error),
      onLoad: (info) => {
        if (info.element) loadedCdnBundles.add(info.element);
        initialize(info);
      },
      resourceKey: `${scriptId}-${version}-${bundle}`
    };
  };
  var getScriptCategory = (options) => getCategory(options, hasReplayLoader(options) ? (options.replay ? options.replay.category : void 0) ?? defaultCategory : void 0, options.pii?.category ?? defaultCategory);
  var createSentryScript = (options) => {
    const replayCategory = (options.replay ? options.replay.category : void 0) ?? defaultCategory;
    const piiCategory = options.pii?.category ?? defaultCategory;
    const category = getScriptCategory(options);
    const errorsGated = "after-consent" === options.loadMode;
    const gateOptions = {
      errorsGated,
      onError: options.onError,
      piiCategory,
      replayCategory,
      user: options.pii?.user
    };
    if (void 0 !== options.dsn) return createCdnScript(options, category, gateOptions);
    if (options.pii?.user && !options.setUser) throw new Error("sentry: pass setUser with pii.user");
    if (errorsGated && !options.init) throw new Error("sentry: pass init with loadMode 'after-consent', so Inth can start Sentry after consent");
    const { init } = options;
    const gate = createGate({
      ...gateOptions,
      getClient: options.getClient,
      loadReplay: options.replay?.load,
      setUser: options.setUser,
      start: init ? async () => {
        if (!options.getClient()) await init(withConsentInitOptions(options.initOptions ?? {}, () => {
          gate.initialize();
        }));
      } : void 0,
      startsSentry: void 0 !== init
    });
    return {
      alwaysLoad: true,
      callbackOnly: true,
      category,
      id: scriptId,
      onBeforeLoad: gate.update,
      onConsentChange: gate.update,
      onDispose: gate.dispose,
      onLoad: gate.update,
      vendor: scriptId,
      vendorDetails: sentryManifest.vendorDetails
    };
  };
  var reuseSentryScript = createScriptReuse();
  var sentry = (options) => {
    const missingDsn = void 0 === options.dsn ? "function" != typeof options.getClient : void 0 === required_id_model_readId(options.dsn);
    if (missingDsn) return required_id_model_skipMissingId("sentry", "dsn", {
      category: getScriptCategory(options),
      manifest: sentryManifest
    });
    return reuseSentryScript(options, createSentryScript);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/statable-analytics.js
  var statableAnalyticsManifest = {
    ...vendorManifestContract,
    category: "analytics",
    install: [
      {
        attributes: {
          "data-id": "{{siteId}}",
          "data-tracking-api": "{{trackingApi}}"
        },
        defer: true,
        src: "https://statable.com/js/{{siteId}}/s.js",
        type: "loadScript"
      }
    ],
    vendor: "statable-analytics",
    vendorDetails: {
      homepageUrl: "https://statable.com/",
      legalName: "Key Arg B.V.",
      name: "Statable",
      privacyPolicyUrl: "https://statable.com/privacy"
    }
  };
  var statable_analytics_resolveStatableAnalyticsManifest = function({ siteId, trackingApi }) {
    return resolve_manifest_getCompiledManifest(statableAnalyticsManifest, {
      siteId: String(siteId),
      trackingApi: script_url_model_trimToUndefined(trackingApi)
    });
  };
  var statable_analytics_statableAnalytics = function(options) {
    const siteId = required_id_model_readId(options?.siteId);
    if (void 0 === siteId || !/^[1-9]\d*$/u.test(siteId) || !Number.isSafeInteger(Number(siteId))) return required_id_model_skipMissingId("statableAnalytics", "siteId", {
      category: "analytics",
      manifest: statableAnalyticsManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(statable_analytics_resolveStatableAnalyticsManifest({
      siteId,
      trackingApi: options.trackingApi
    })), script_url_model_trimToUndefined(options.scriptUrl)?.replaceAll("{siteId}", siteId));
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/umami-analytics.js
  var umamiAnalyticsManifest = {
    ...vendorManifestContract,
    category: "analytics",
    install: [
      {
        attributes: {
          "data-auto-track": "{{autoTrackAttribute}}",
          "data-before-send": "{{beforeSend}}",
          "data-domains": "{{domains}}",
          "data-host-url": "{{hostUrl}}",
          "data-tag": "{{tag}}",
          "data-website-id": "{{websiteId}}"
        },
        defer: true,
        src: "https://cloud.umami.is/script.js",
        type: "loadScript"
      }
    ],
    vendor: "umami-analytics",
    vendorDetails: {
      homepageUrl: "https://umami.is/",
      legalName: "Umami Software, Inc.",
      name: "Umami",
      privacyPolicyUrl: "https://umami.is/privacy"
    }
  };
  var umami_analytics_resolveUmamiAnalyticsManifest = function({ websiteId, hostUrl, autoTrack, domains, tag, beforeSend }) {
    return resolve_manifest_getCompiledManifest(umamiAnalyticsManifest, {
      autoTrackAttribute: data_attribute_model_booleanDataAttribute(autoTrack, true),
      beforeSend,
      domains: data_attribute_model_listDataAttribute(domains),
      hostUrl,
      tag,
      websiteId
    });
  };
  var umami_analytics_umamiAnalytics = function({ scriptUrl, ...options }) {
    const websiteId = required_id_model_readId(options.websiteId);
    if (void 0 === websiteId) return required_id_model_skipMissingId("umamiAnalytics", "websiteId", {
      category: "analytics",
      manifest: umamiAnalyticsManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(umami_analytics_resolveUmamiAnalyticsManifest({
      ...options,
      websiteId
    })), scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/vercel-analytics.js
  var vercelAnalyticsManifest = {
    ...vendorManifestContract,
    bootstrap: [
      {
        ifUndefined: true,
        name: "vaq",
        type: "setGlobal",
        value: []
      },
      {
        ifUndefined: true,
        name: "va",
        queue: {
          global: "vaq"
        },
        queueFormat: "array",
        type: "defineStubFunction"
      }
    ],
    category: "analytics",
    install: [
      {
        attributes: {
          "data-disable-auto-track": "{{disableAutoTrackAttribute}}",
          "data-dsn": "{{dsn}}",
          "data-endpoint": "{{endpoint}}",
          "data-sdkn": "inth"
        },
        defer: true,
        src: "https://va.vercel-scripts.com/v1/{{scriptFile}}",
        type: "loadScript"
      }
    ],
    vendor: "vercel-analytics",
    vendorDetails: {
      homepageUrl: "https://vercel.com/products/web-analytics",
      legalName: "Vercel Inc.",
      name: "Vercel Web Analytics",
      privacyPolicyUrl: "https://vercel.com/legal/privacy-notice"
    }
  };
  var vercel_analytics_resolveVercelAnalyticsManifest = function({ dsn, disableAutoTrack, mode, debug, endpoint }) {
    let disableAutoTrackAttribute;
    if (disableAutoTrack) disableAutoTrackAttribute = "1";
    return resolve_manifest_getCompiledManifest(vercelAnalyticsManifest, {
      disableAutoTrackAttribute,
      dsn,
      endpoint,
      scriptFile: "development" === mode || debug ? "script.debug.js" : "script.js"
    });
  };
  var vercel_analytics_vercelAnalytics = function({ scriptUrl, ...options } = {}) {
    return script_url_model_withScriptUrl(resolvedManifestToScript2(vercel_analytics_resolveVercelAnalyticsManifest(options)), scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/vercel-speed-insights.js
  var vercelSpeedInsightsManifest = {
    ...vendorManifestContract,
    bootstrap: [
      {
        ifUndefined: true,
        name: "siq",
        type: "setGlobal",
        value: []
      },
      {
        ifUndefined: true,
        name: "si",
        queue: {
          global: "siq"
        },
        queueFormat: "array",
        type: "defineStubFunction"
      }
    ],
    category: "analytics",
    install: [
      {
        attributes: {
          "data-dsn": "{{dsn}}",
          "data-endpoint": "{{endpoint}}",
          "data-sample-rate": "{{sampleRate}}",
          "data-sdkn": "inth"
        },
        defer: true,
        src: "https://va.vercel-scripts.com/v1/speed-insights/{{scriptFile}}",
        type: "loadScript"
      }
    ],
    vendor: "vercel-speed-insights",
    vendorDetails: {
      homepageUrl: "https://vercel.com/products/speed-insights",
      legalName: "Vercel Inc.",
      name: "Vercel Speed Insights",
      privacyPolicyUrl: "https://vercel.com/legal/privacy-notice"
    }
  };
  var vercel_speed_insights_getSampleRateAttribute = function(sampleRate) {
    if (void 0 === sampleRate) return;
    if (!Number.isFinite(sampleRate) || sampleRate < 0 || sampleRate > 1) throw new TypeError("vercelSpeedInsights: sampleRate must be a number from 0 to 1");
    return String(sampleRate);
  };
  var vercel_speed_insights_resolveVercelSpeedInsightsManifest = function({ debug, dsn, endpoint, mode, sampleRate }) {
    return resolve_manifest_getCompiledManifest(vercelSpeedInsightsManifest, {
      dsn: script_url_model_trimToUndefined(dsn),
      endpoint: script_url_model_trimToUndefined(endpoint),
      sampleRate: vercel_speed_insights_getSampleRateAttribute(sampleRate),
      scriptFile: "development" === mode || debug ? "script.debug.js" : "script.js"
    });
  };
  var vercel_speed_insights_withBeforeSend = function(script, beforeSend) {
    let hasConsent = false;
    const gate = (event) => hasConsent ? beforeSend(event) : null;
    const applyConsent = ({ hasConsent: allowed }) => {
      hasConsent = allowed;
      window.si?.("beforeSend", gate);
    };
    const { onBeforeLoad, onConsentChange } = script;
    return {
      ...script,
      onBeforeLoad(info) {
        onBeforeLoad?.(info);
        applyConsent(info);
      },
      onConsentChange(info) {
        onConsentChange?.(info);
        applyConsent(info);
      },
      onDispose() {
        hasConsent = false;
      },
      serverStart: void 0
    };
  };
  var vercel_speed_insights_vercelSpeedInsights = function({ beforeSend, scriptUrl, ...options } = {}) {
    const script = script_url_model_withScriptUrl(resolvedManifestToScript2(vercel_speed_insights_resolveVercelSpeedInsightsManifest(options)), scriptUrl);
    return beforeSend ? vercel_speed_insights_withBeforeSend(script, beforeSend) : script;
  };

  // catalogue/analytics.ts
  var analyticsFactories = {
    adobeAnalytics: (values) => adobe_analytics_adobeAnalytics({ scriptUrl: String(values.scriptUrl) }),
    ahrefsAnalytics: (values) => ahrefs_analytics_ahrefsAnalytics({ key: String(values.key) }),
    amplitude: (values) => amplitude_amplitude({ apiKey: String(values.apiKey) }),
    cloudflareWebAnalytics: (values) => cloudflare_web_analytics_cloudflareWebAnalytics({
      token: String(values.token),
      spa: values.spa === true
    }),
    databuddy: (values) => databuddy_databuddy({ clientId: String(values.clientId), loadMode: "after-consent" }),
    fathomAnalytics: (values) => fathom_analytics_fathomAnalytics({ site: String(values.site) }),
    fullStory: (values) => fullstory_fullStory({ orgId: String(values.orgId) }),
    gainsightPx: (values) => gainsight_px_gainsightPx({ productKey: String(values.productKey) }),
    gtag: (values) => {
      const id = String(values.id);
      return google_tag_gtag({
        id,
        category: id.startsWith("G-") ? "analytics" : "marketing",
        loadMode: "after-consent"
      });
    },
    heap: (values) => heap_heap({ envId: String(values.envId) }),
    hotjar: (values) => hotjar_hotjar({ siteId: String(values.siteId) }),
    logRocket: (values) => logrocket_logRocket({ appId: String(values.appId) }),
    luckyOrange: (values) => lucky_orange_luckyOrange({ siteId: String(values.siteId) }),
    matomoAnalytics: (values) => matomo_analytics_matomoAnalytics({
      matomoUrl: String(values.matomoUrl),
      siteId: String(values.siteId)
    }),
    "microsoft-clarity": (values) => microsoft_clarity_clarity({ id: String(values.id) }),
    mixpanelAnalytics: (values) => mixpanel_analytics_mixpanelAnalytics({ token: String(values.token) }),
    oneDollarStats: () => one_dollar_stats_oneDollarStats(),
    pendo: (values) => pendo_pendo({ apiKey: String(values.apiKey) }),
    pirsch: (values) => pirsch_pirsch({ identificationCode: String(values.identificationCode) }),
    plausibleAnalytics: (values) => plausible_analytics_plausibleAnalytics({ scriptId: String(values.scriptId) }),
    posthog: (values) => posthog_posthog({
      id: String(values.id),
      region: values.region === "us" ? "us" : "eu",
      loadMode: "after-consent",
      initOptions: { cookieless_mode: "never" }
    }),
    promptwatch: (values) => promptwatch_promptwatch({ projectId: String(values.projectId) }),
    revnu: (values) => revnu_revnu({ siteKey: String(values.siteKey) }),
    rybbitAnalytics: (values) => rybbit_analytics_rybbitAnalytics({
      siteId: String(values.siteId),
      analyticsHost: String(values.analyticsHost ?? "") || void 0
    }),
    sentry: (values) => sentry({
      dsn: String(values.dsn),
      loadMode: "after-consent",
      replay: false,
      tracing: false,
      initOptions: { sendDefaultPii: false }
    }),
    statableAnalytics: (values) => statable_analytics_statableAnalytics({ siteId: String(values.siteId) }),
    umamiAnalytics: (values) => umami_analytics_umamiAnalytics({
      websiteId: String(values.websiteId),
      scriptUrl: String(values.scriptUrl ?? "") || void 0
    }),
    vercelAnalytics: (values) => vercel_analytics_vercelAnalytics({
      dsn: String(values.dsn),
      endpoint: String(values.endpoint ?? "") || void 0
    }),
    vercelSpeedInsights: (values) => vercel_speed_insights_vercelSpeedInsights({
      dsn: String(values.dsn),
      endpoint: String(values.endpoint ?? "") || void 0
    })
  };

  // catalogue/functional.json
  var functional_default = [
    {
      key: "ada",
      label: "Ada",
      hint: "Customer support through Ada Messaging",
      category: "functionality",
      fields: [
        {
          kind: "text",
          name: "handle",
          label: "Agent handle",
          help: "Copy the public AI Agent handle supplied by Ada.",
          placeholder: "wordpress-qa",
          pattern: "/^[A-Za-z0-9_.:-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_.:\\-]{1,200}",
          emptyError: "Enter an agent handle.",
          formatError: "Check the agent handle from your installation settings.",
          identifies: true,
          required: true,
          maxLength: 200,
          defaultValue: ""
        },
        {
          kind: "text",
          name: "cluster",
          label: "Cluster",
          help: "Optional. Use the regional cluster or domain supplied by Ada.",
          placeholder: "eu",
          pattern: "/^[A-Za-z0-9_.:-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_.:\\-]{1,200}",
          emptyError: "Enter a cluster.",
          formatError: "Check the cluster from your installation settings.",
          identifies: true,
          required: false,
          maxLength: 200,
          defaultValue: ""
        },
        {
          kind: "text",
          name: "domain",
          label: "Domain",
          help: "Optional. Use the base-domain segment supplied by Ada.",
          placeholder: "ada.support",
          pattern: "/^[A-Za-z0-9_.:-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_.:\\-]{1,200}",
          emptyError: "Enter a domain.",
          formatError: "Check the domain from your installation settings.",
          identifies: true,
          required: false,
          maxLength: 200,
          defaultValue: ""
        }
      ],
      sampleValues: {
        handle: "wordpress-qa",
        cluster: "",
        domain: ""
      },
      cleanup: {
        localStorage: [
          "ada-embed*",
          "ada-functional-storage",
          "ada-messaging-sdk-rollout:*"
        ],
        sessionStorage: ["ada-embed*", "ada-functional-storage"]
      },
      loadNote: "Ada loads after an explicit Functionality opt-in. Withdrawal stops the widget and reloads the page. Conversation history on Ada is retained."
    },
    {
      key: "gorgiasChat",
      label: "Gorgias Chat",
      hint: "Customer support through Gorgias Chat",
      category: {
        and: ["functionality", "analytics"]
      },
      fields: [
        {
          kind: "text",
          name: "appKey",
          label: "App key",
          help: "Copy the public app key from the Gorgias Chat installation snippet.",
          placeholder: "wordpress-qa",
          pattern: "/^[A-Za-z0-9_.:-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_.:\\-]{1,200}",
          emptyError: "Enter an app key.",
          formatError: "Check the app key from your installation settings.",
          identifies: true,
          required: true,
          maxLength: 200,
          defaultValue: ""
        },
        {
          kind: "choice",
          name: "version",
          label: "Snippet version",
          help: "Use the version of your Gorgias Chat installation snippet.",
          defaultValue: "3",
          identifies: true,
          options: [
            {
              value: "3",
              label: "Version 3",
              help: "The current bundle-loader installation."
            },
            {
              value: "2",
              label: "Version 2",
              help: "For an existing applicationId installation."
            }
          ]
        }
      ],
      sampleValues: {
        appKey: "wordpress-qa",
        version: "3"
      },
      cleanup: {
        localStorage: ["gorgias.*"]
      },
      loadNote: "Gorgias Chat loads after explicit Functionality and Analytics opt-ins. Its analytics switch runs only after the widget is ready, so both choices are required. Withdrawal reloads the page."
    },
    {
      key: "zendeskWidget",
      label: "Zendesk Messaging",
      hint: "Customer support through Zendesk Messaging",
      category: "functionality",
      fields: [
        {
          kind: "text",
          name: "key",
          label: "Widget key",
          help: "In Zendesk Admin Center, open your Messaging widget and copy its installation key.",
          placeholder: "00000000-1111-4222-8333-444444444444",
          pattern: "/^[A-Za-z0-9_.:-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_.:\\-]{1,200}",
          emptyError: "Enter a widget key.",
          formatError: "Check the widget key from your installation settings.",
          identifies: true,
          required: true,
          maxLength: 200,
          defaultValue: ""
        }
      ],
      sampleValues: {
        key: "00000000-1111-4222-8333-444444444444"
      },
      cleanup: {
        localStorage: ["ZD-*"],
        sessionStorage: ["ZD-*"]
      },
      loadNote: "Zendesk loads after an explicit Functionality opt-in. Analytics storage also requires Analytics consent. Withdrawal requests storage cleanup and reloads the page."
    },
    {
      key: "optimizelyWeb",
      label: "Optimizely Web Experimentation",
      hint: "Website experiments and personalization",
      category: "experience",
      fields: [
        {
          kind: "text",
          name: "projectId",
          label: "Project number",
          help: "Copy the project number before .js in your Optimizely snippet.",
          placeholder: "12345678",
          pattern: "/^[0-9]{1,30}$/D",
          htmlPattern: "[0-9]{1,30}",
          emptyError: "Enter a project ID.",
          formatError: "Check the project ID from your installation settings.",
          identifies: true,
          required: true,
          maxLength: 200,
          defaultValue: ""
        }
      ],
      sampleValues: {
        projectId: "12345678"
      },
      cleanup: {
        cookies: [
          "optimizelyEndUserId",
          "optimizelySession",
          "optimizelyRedirectData",
          "optimizelyDomainTestCookie"
        ],
        localStorage: ["optimizely_data$$*"]
      },
      loadNote: "Optimizely loads after an explicit Experience opt-in. Experiments may change the page after consent. Withdrawal reloads the page to stop the running SDK."
    },
    {
      key: "dynamicYield",
      label: "Dynamic Yield",
      hint: "On-site personalization and recommendations",
      category: "experience",
      fields: [
        {
          kind: "text",
          name: "sectionId",
          label: "Section ID",
          help: "Copy the public section ID from the Dynamic Yield installation snippet.",
          placeholder: "1234567",
          pattern: "/^[A-Za-z0-9_.:-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_.:\\-]{1,200}",
          emptyError: "Enter a section ID.",
          formatError: "Check the section ID from your installation settings.",
          identifies: true,
          required: true,
          maxLength: 200,
          defaultValue: ""
        },
        {
          kind: "choice",
          name: "region",
          label: "Data region",
          help: "Use the region where your account was created.",
          defaultValue: "us",
          identifies: true,
          options: [
            {
              value: "us",
              label: "US",
              help: "United States"
            },
            {
              value: "eu",
              label: "EU",
              help: "European Union"
            }
          ]
        }
      ],
      sampleValues: {
        sectionId: "1234567",
        region: "us"
      },
      cleanup: {
        cookies: ["_dy*", "dy_fs_page"],
        localStorage: ["_dy*"],
        sessionStorage: ["_dyaud_sess", "_dy_cs_session_items"]
      },
      loadNote: "Dynamic Yield loads after an explicit Experience opt-in. Enable Active Cookie Consent in your Dynamic Yield account. Withdrawal updates consent and reloads the page."
    },
    {
      key: "adobeTarget",
      label: "Adobe Target",
      hint: "Website experiments and personalized offers",
      category: "experience",
      fields: [
        {
          kind: "text",
          name: "scriptUrl",
          label: "at.js URL",
          help: "Enter the HTTPS URL where you host your Adobe Target at.js download.",
          placeholder: "https://scripts.example.test/at.js",
          pattern: "~^https://\\S{1,500}$~D",
          htmlPattern: "https://\\S+",
          emptyError: "Enter an HTTPS at.js URL.",
          formatError: "Check the at.js url from your installation settings.",
          identifies: true,
          required: true,
          maxLength: 512,
          defaultValue: "",
          format: "url"
        }
      ],
      sampleValues: {
        scriptUrl: "https://scripts.example.test/at.js"
      },
      cleanup: {
        cookies: ["mbox", "mboxEdgeCluster", "at_check"]
      },
      loadNote: "Adobe Target at.js loads after an explicit Experience opt-in with Adobe opt-in support enabled. Withdrawal reloads the page. Remove other Adobe Target installations first."
    },
    {
      key: "appcues",
      label: "Appcues",
      hint: "Onboarding flows, checklists and announcements",
      category: "experience",
      fields: [
        {
          kind: "text",
          name: "accountId",
          label: "Account ID",
          help: "Copy the account ID from your Appcues installation snippet.",
          placeholder: "123456",
          pattern: "/^[A-Za-z0-9_.:-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_.:\\-]{1,200}",
          emptyError: "Enter an account ID.",
          formatError: "Check the account ID from your installation settings.",
          identifies: true,
          required: true,
          maxLength: 200,
          defaultValue: ""
        },
        {
          kind: "choice",
          name: "region",
          label: "Data region",
          help: "Use the region where your account was created.",
          defaultValue: "us",
          identifies: true,
          options: [
            {
              value: "us",
              label: "US",
              help: "United States"
            },
            {
              value: "eu",
              label: "EU",
              help: "European Union"
            }
          ]
        }
      ],
      sampleValues: {
        accountId: "123456",
        region: "us"
      },
      cleanup: {
        localStorage: [
          "apc_ann_errors",
          "apc_local_id",
          "apc_user_id",
          "apc_next_content_id"
        ],
        sessionStorage: [
          "apc_user",
          "apc_debug_enabled",
          "apc_debug_url",
          "apc_curr_flow",
          "apc_curr_checklist",
          "apc_cl:*",
          "apc_followed_test_link"
        ]
      },
      loadNote: "Appcues loads after an explicit Experience opt-in. User identification and flow targeting require your own Appcues setup. Withdrawal resets its user state and reloads the page."
    },
    {
      key: "wisepops",
      label: "Wisepops",
      hint: "Onsite popups, campaigns and signup forms",
      category: "marketing",
      fields: [
        {
          kind: "text",
          name: "siteId",
          label: "Site ID",
          help: "In Wisepops, open Install Wisepops and copy the loader URL's h value.",
          placeholder: "wordpressQa",
          pattern: "/^[A-Za-z0-9_.:-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_.:\\-]{1,200}",
          emptyError: "Enter a site ID.",
          formatError: "Check the site ID from your installation settings.",
          identifies: true,
          required: true,
          maxLength: 200,
          defaultValue: ""
        },
        {
          kind: "toggle",
          name: "browserStorage",
          label: "Use local storage",
          help: "Store Wisepops visitor data in local storage instead of cookies.",
          defaultValue: false
        }
      ],
      sampleValues: {
        siteId: "wordpressQa",
        browserStorage: false
      },
      cleanup: {
        cookies: ["wisepops*"],
        localStorage: ["wisepops*"]
      },
      loadNote: "Wisepops loads after an explicit Marketing opt-in. Withdrawal reloads the page to stop campaigns and the running SDK."
    },
    {
      key: "crisp",
      label: "Crisp",
      hint: "Live chat widget",
      category: "functionality",
      fields: [
        {
          kind: "text",
          name: "websiteId",
          label: "Website ID",
          help: "Copy CRISP_WEBSITE_ID from your Crisp installation snippet.",
          placeholder: "00000000-1111-4222-8333-444444444444",
          pattern: "/^[A-Za-z0-9_.:-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_.:\\-]{1,200}",
          emptyError: "Enter a website ID.",
          formatError: "Check the website ID from your installation settings.",
          identifies: true,
          required: true,
          maxLength: 200,
          defaultValue: ""
        },
        {
          kind: "text",
          name: "locale",
          label: "Widget language",
          help: "Optional. Enter a Crisp locale such as en or fr.",
          placeholder: "en",
          pattern: "/^[A-Za-z0-9_.:-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_.:\\-]{1,200}",
          emptyError: "Enter a locale.",
          formatError: "Check the locale from your installation settings.",
          identifies: false,
          required: false,
          maxLength: 200,
          defaultValue: ""
        }
      ],
      sampleValues: {
        websiteId: "00000000-1111-4222-8333-444444444444",
        locale: ""
      },
      cleanup: {},
      loadNote: "Crisp loads after an explicit Functionality opt-in. Withdrawal reloads the page to stop the widget. Keep another support contact available for visitors who decline."
    },
    {
      key: "frontChat",
      label: "Front Chat",
      hint: "Live chat widget",
      category: "functionality",
      fields: [
        {
          kind: "text",
          name: "chatId",
          label: "Chat ID",
          help: "Copy chatId from your Front Chat channel's Installation tab.",
          placeholder: "wordpress-qa",
          pattern: "/^[A-Za-z0-9_.:-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_.:\\-]{1,200}",
          emptyError: "Enter a chat ID.",
          formatError: "Check the chat ID from your installation settings.",
          identifies: true,
          required: true,
          maxLength: 200,
          defaultValue: ""
        },
        {
          kind: "toggle",
          name: "useDefaultLauncher",
          label: "Show the default chat launcher",
          help: "Turn this off only when your site provides its own Front Chat launcher.",
          defaultValue: true
        }
      ],
      sampleValues: {
        chatId: "wordpress-qa",
        useDefaultLauncher: true
      },
      cleanup: {},
      loadNote: "Front Chat loads after an explicit Functionality opt-in. Withdrawal reloads the page to stop the widget. Front conversation history is retained."
    },
    {
      key: "intercom",
      label: "Intercom",
      hint: "Messenger and live chat widget",
      category: "functionality",
      fields: [
        {
          kind: "text",
          name: "appId",
          label: "App ID",
          help: "Copy app_id from your Intercom installation snippet.",
          placeholder: "wordpressqa",
          pattern: "/^[A-Za-z0-9_.:-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_.:\\-]{1,200}",
          emptyError: "Enter an app ID.",
          formatError: "Check the app ID from your installation settings.",
          identifies: true,
          required: true,
          maxLength: 200,
          defaultValue: ""
        },
        {
          kind: "choice",
          name: "region",
          label: "Data region",
          help: "Use the region where your Intercom workspace was created.",
          defaultValue: "us",
          identifies: true,
          options: [
            {
              value: "us",
              label: "US",
              help: "api-iam.intercom.io"
            },
            {
              value: "eu",
              label: "EU",
              help: "api-iam.eu.intercom.io"
            },
            {
              value: "au",
              label: "Australia",
              help: "api-iam.au.intercom.io"
            }
          ]
        }
      ],
      sampleValues: {
        appId: "wordpressqa",
        region: "us"
      },
      cleanup: {},
      loadNote: "Intercom loads after an explicit Functionality opt-in. Withdrawal reloads the page to stop the Messenger. No WordPress user identity is sent by this plugin."
    }
  ];

  // node_modules/@inth/integrations/dist/vendors/functional/ada.js
  var ADA_MESSAGING_SDK_URL = "https://messaging-assets.ada.support/sdk.js";
  var adaManifest = {
    ...vendorManifestContract,
    category: "functionality",
    install: [],
    vendor: "ada",
    vendorDetails: {
      homepageUrl: "https://www.ada.cx/",
      legalName: "Ada Support Inc.",
      name: "Ada",
      privacyPolicyUrl: "https://www.ada.cx/legal/privacy-policy/"
    }
  };
  var instance;
  var attempt;
  var operations = Promise.resolve();
  var active;
  var registrations = /* @__PURE__ */ new Set();
  var stop = (current) => {
    if (!current.started || !instance) return Promise.resolve();
    if (!current.stop) {
      const client = instance;
      current.stop = (async () => {
        try {
          await client.stop();
        } catch (error) {
          console.error("ada: failed to stop Messaging.", error);
        }
      })();
    }
    return current.stop;
  };
  var sameSettings = (left, right) => left.handle === right.handle && left.cluster === right.cluster && left.domain === right.domain;
  var deactivate = () => {
    active = void 0;
    if (!attempt || attempt.cancelled) return;
    attempt.cancelled = true;
    const pending = [
      operations,
      stop(attempt)
    ];
    operations = (async () => {
      await Promise.all(pending);
    })();
  };
  var startMessaging = (settings) => {
    if (active) return;
    active = settings;
    const current = {
      cancelled: false,
      started: false
    };
    attempt = current;
    const pending = operations;
    operations = (async () => {
      try {
        await pending;
        if (current.cancelled) return;
        const sdk = await import(
          /* @vite-ignore */
          ADA_MESSAGING_SDK_URL
        );
        if (current.cancelled) return;
        if ("function" != typeof sdk.createAdaEmbedInterface) throw new Error("Ada Messaging did not export createAdaEmbedInterface.");
        instance ?? (instance = sdk.createAdaEmbedInterface());
        current.started = true;
        await instance.start(settings);
      } catch (error) {
        if (!current.cancelled) {
          active = void 0;
          registrations.clear();
          console.error("ada: failed to start Messaging.", error);
        }
      }
    })();
  };
  var ada_ada = function(options) {
    const handle = required_id_model_readId(options?.handle);
    if (void 0 === handle) return required_id_model_skipMissingId("ada", "handle", {
      category: "functionality",
      manifest: adaManifest
    });
    const settings = {
      handle
    };
    const cluster = script_url_model_trimToUndefined(options.cluster);
    const domain = script_url_model_trimToUndefined(options.domain);
    if (cluster) settings.cluster = cluster;
    if (domain) settings.domain = domain;
    const registration = /* @__PURE__ */ Symbol("ada");
    let ignored = false;
    const dispose = (info) => {
      if (ignored) return;
      registrations.delete(info.registration ?? registration);
      if (0 === registrations.size) deactivate();
    };
    const update = (info) => {
      if (!info.hasConsent) return void dispose(info);
      if (ignored || "u" < typeof window) return;
      if (active && !sameSettings(active, settings)) {
        ignored = true;
        registrations.delete(info.registration ?? registration);
        console.warn("ada: Ada supports one configuration per page. These settings are ignored until the page reloads.");
        return;
      }
      registrations.add(info.registration ?? registration);
      startMessaging(settings);
    };
    return {
      ...resolve_manifest_resolveManifest(adaManifest),
      observeConsentBeforeLoad: true,
      onBeforeLoad: update,
      onConsentChange: update,
      onDispose: dispose,
      onLoad: update
    };
  };

  // node_modules/@inth/integrations/dist/vendors/functional/adobe-target.js
  var adobeTargetManifest = {
    ...vendorManifestContract,
    category: "{{category}}",
    install: [
      {
        ifUndefined: false,
        name: "targetGlobalSettings",
        type: "setGlobal",
        value: "{{targetGlobalSettings}}"
      },
      {
        async: true,
        src: "{{scriptUrl}}",
        type: "loadScript"
      }
    ],
    persistAfterConsentRevoked: true,
    vendor: "adobe-target",
    vendorDetails: {
      homepageUrl: "https://business.adobe.com/products/target/adobe-target.html",
      legalName: "Adobe Inc.",
      name: "Adobe Target",
      privacyPolicyUrl: "https://www.adobe.com/privacy/policy.html"
    }
  };
  var adobeTargetWebSdkManifest = {
    ...adobeTargetManifest,
    install: [
      {
        async: true,
        src: "{{scriptUrl}}",
        type: "loadScript"
      }
    ]
  };
  var adobe_target_signalAtJsConsent = function(granted) {
    const { adobe } = window;
    const optIn = adobe?.optIn;
    const category = adobe?.OptInCategories?.TARGET ?? optIn?.Categories?.TARGET;
    if (optIn && category) if (granted) optIn.approve(category);
    else optIn.deny(category);
  };
  var adobe_target_createAtJsScript = function(options) {
    const script = resolve_manifest_resolveManifest(adobeTargetManifest, {
      category: options.category ?? "experience",
      scriptUrl: options.scriptUrl,
      targetGlobalSettings: {
        ...options.targetGlobalSettings,
        optinEnabled: true
      }
    });
    let granted = false;
    return {
      ...script,
      nonce: script_url_model_trimToUndefined(options.nonce),
      observeConsentBeforeLoad: true,
      onBeforeLoad(info) {
        if (!getScriptRegistrations(info).some((state) => state.hasConsent)) return;
        script.onBeforeLoad?.(info);
        granted = info.hasConsent;
        adobe_target_signalAtJsConsent(granted);
      },
      onConsentChange(info) {
        if (granted !== info.hasConsent) {
          granted = info.hasConsent;
          adobe_target_signalAtJsConsent(granted);
        }
      },
      onDispose() {
        if (granted) {
          granted = false;
          adobe_target_signalAtJsConsent(false);
        }
      }
    };
  };
  var adobe_target_installAlloyStub = function() {
    const win = window;
    if (win.alloy) return win.alloy;
    win.__alloyNS ?? (win.__alloyNS = []);
    if (!win.__alloyNS.includes("alloy")) win.__alloyNS.push("alloy");
    const alloy = Object.assign((...args) => new Promise((resolve, reject) => {
      window.setTimeout(() => {
        alloy.q.push([
          resolve,
          reject,
          args
        ]);
      }, 0);
    }), {
      q: []
    });
    win.alloy = alloy;
    return alloy;
  };
  var reportAlloyError = (command, error) => {
    console.error(`adobeTarget: Web SDK ${command} failed`, error);
  };
  var adobe_target_createWebSdkScript = function(options) {
    const script = resolve_manifest_resolveManifest(adobeTargetWebSdkManifest, {
      category: options.category ?? "experience",
      scriptUrl: `https://cdn1.adoberesources.net/alloy/${encodeURIComponent(options.version)}/alloy.min.js`
    });
    let loaded = false;
    let alloy;
    let configureAttempted = false;
    let configured = false;
    let currentConsent = false;
    let acknowledgedConsent;
    let sendingConsent = false;
    const sendConsent = async () => {
      if (!configured || !alloy || sendingConsent || acknowledgedConsent === currentConsent) return;
      const requestedConsent = currentConsent;
      sendingConsent = true;
      try {
        await alloy("setConsent", {
          consent: [
            {
              standard: "Adobe",
              value: {
                general: requestedConsent ? "in" : "out"
              },
              version: "1.0"
            }
          ]
        });
        acknowledgedConsent = requestedConsent;
      } catch (error) {
        acknowledgedConsent = void 0;
        reportAlloyError("setConsent", error);
      }
      sendingConsent = false;
      if (requestedConsent !== currentConsent) sendConsent();
    };
    const configure = async (runtime) => {
      configureAttempted = true;
      try {
        await runtime("configure", {
          datastreamId: options.datastreamId,
          defaultConsent: "pending",
          orgId: options.orgId
        });
      } catch (error) {
        reportAlloyError("configure", error);
        return;
      }
      configured = true;
      sendConsent();
    };
    const signal = (granted) => {
      currentConsent = granted;
      if (!loaded || !alloy) return;
      if (configured) sendConsent();
      else if (!configureAttempted && granted) configure(alloy);
    };
    return {
      ...script,
      nonce: script_url_model_trimToUndefined(options.nonce),
      observeConsentBeforeLoad: true,
      onBeforeLoad(info) {
        if (getScriptRegistrations(info).some((state) => state.hasConsent)) alloy = adobe_target_installAlloyStub();
      },
      onConsentChange(info) {
        signal(info.hasConsent);
      },
      onDispose() {
        signal(false);
      },
      onLoad(info) {
        loaded = true;
        signal(info.hasConsent);
      }
    };
  };
  var reuseAtJsScript = createScriptReuse();
  var reuseWebSdkScript = createScriptReuse();
  var isSupportedWebSdkVersion = (version) => {
    if (!/^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)$/u.test(version)) return false;
    const [major = 0, minor = 0] = version.split(".").map(Number);
    return major > 2 || 2 === major && minor >= 21;
  };
  var adobe_target_adobeTarget = function(options) {
    const category = options?.category ?? "experience";
    if (options?.mode === "websdk") {
      const datastreamId = required_id_model_readId(options.datastreamId);
      const orgId = required_id_model_readId(options.orgId);
      const version = required_id_model_readId(options.version);
      if (void 0 === datastreamId) return required_id_model_skipMissingId("adobeTarget", "datastreamId", {
        category,
        manifest: adobeTargetWebSdkManifest
      });
      if (void 0 === orgId) return required_id_model_skipMissingId("adobeTarget", "orgId", {
        category,
        manifest: adobeTargetWebSdkManifest
      });
      if (void 0 === version || !isSupportedWebSdkVersion(version)) return required_id_model_skipMissingId("adobeTarget", "version", {
        category,
        manifest: adobeTargetWebSdkManifest
      });
      return reuseWebSdkScript({
        ...options,
        datastreamId,
        orgId,
        version
      }, adobe_target_createWebSdkScript);
    }
    const scriptUrl = required_id_model_readId(options?.scriptUrl);
    if (void 0 === scriptUrl) return required_id_model_skipMissingId("adobeTarget", "scriptUrl", {
      category,
      manifest: adobeTargetManifest
    });
    return reuseAtJsScript({
      ...options,
      mode: "atjs",
      scriptUrl
    }, adobe_target_createAtJsScript);
  };

  // node_modules/@inth/integrations/dist/vendors/functional/appcues.js
  var appcuesManifest = {
    ...vendorManifestContract,
    category: "experience",
    install: [
      {
        ifUndefined: false,
        name: "AppcuesSettings",
        type: "setGlobal",
        value: "{{settings}}"
      },
      {
        async: true,
        src: "https://fast.appcues.com/{{accountPath}}.js",
        type: "loadScript"
      }
    ],
    onConsentDenied: [
      {
        global: "Appcues",
        method: "reset",
        type: "callGlobal"
      }
    ],
    vendor: "appcues",
    vendorDetails: {
      homepageUrl: "https://www.appcues.com/",
      legalName: "Appcues, Inc.",
      name: "Appcues",
      privacyPolicyUrl: "https://www.appcues.com/privacy"
    }
  };
  var appcuesEuManifest = {
    ...appcuesManifest,
    install: [
      appcuesManifest.install[0],
      {
        async: true,
        src: "https://fast.eu.appcues.com/{{accountPath}}.js",
        type: "loadScript"
      }
    ]
  };
  var appcues_resolveAppcuesManifest = function({ accountId, region = "us", settings }) {
    return resolve_manifest_getCompiledManifest("eu" === region ? appcuesEuManifest : appcuesManifest, {
      accountPath: encodeURIComponent(accountId),
      settings: {
        enableURLDetection: true,
        ...settings
      }
    });
  };
  var appcues_appcues = function(options) {
    const accountId = required_id_model_readId(options?.accountId);
    if (void 0 === accountId) return required_id_model_skipMissingId("appcues", "accountId", {
      category: "experience",
      manifest: appcuesManifest
    });
    const script = script_url_model_withScriptUrl(resolvedManifestToScript2(appcues_resolveAppcuesManifest({
      accountId,
      region: options.region,
      settings: options.settings
    })), options.scriptUrl);
    const { onReady } = options;
    if (onReady) {
      const { onLoad } = script;
      script.onLoad = (info) => {
        onLoad?.(info);
        if (info.hasConsent && window.Appcues) onReady();
      };
    }
    return script;
  };

  // node_modules/@inth/integrations/dist/vendors/functional/crisp.js
  var crispManifest = {
    ...vendorManifestContract,
    category: "functionality",
    install: [
      {
        ifUndefined: false,
        keepExistingQueue: true,
        name: "$crisp",
        type: "setGlobal",
        value: []
      },
      {
        ifUndefined: false,
        name: "CRISP_WEBSITE_ID",
        type: "setGlobal",
        value: "{{websiteId}}"
      },
      {
        async: true,
        src: "https://client.crisp.chat/l.js",
        type: "loadScript"
      }
    ],
    vendor: "crisp",
    vendorDetails: {
      homepageUrl: "https://crisp.chat/",
      legalName: "Crisp IM SAS",
      name: "Crisp",
      privacyPolicyUrl: "https://crisp.chat/privacy/"
    }
  };
  var crisp_createCrispManifest = function(options) {
    const install = [
      {
        ifUndefined: false,
        keepExistingQueue: true,
        name: "$crisp",
        type: "setGlobal",
        value: []
      },
      {
        ifUndefined: false,
        name: "CRISP_WEBSITE_ID",
        type: "setGlobal",
        value: "{{websiteId}}"
      }
    ];
    if (void 0 !== options.locale || void 0 !== options.sessionMerge) {
      const value = {};
      if (void 0 !== options.locale) value.locale = "{{locale}}";
      if (void 0 !== options.sessionMerge) value.session_merge = "{{sessionMerge}}";
      install.push({
        ifUndefined: false,
        name: "CRISP_RUNTIME_CONFIG",
        type: "setGlobal",
        value
      });
    }
    if (options.cookieDomain) install.push({
      ifUndefined: false,
      name: "CRISP_COOKIE_DOMAIN",
      type: "setGlobal",
      value: "{{cookieDomain}}"
    });
    if (void 0 !== options.cookieExpiry) install.push({
      ifUndefined: false,
      name: "CRISP_COOKIE_EXPIRE",
      type: "setGlobal",
      value: "{{cookieExpiry}}"
    });
    if (options.tokenId) install.push({
      ifUndefined: false,
      name: "CRISP_TOKEN_ID",
      type: "setGlobal",
      value: "{{tokenId}}"
    });
    if (options.safeMode) install.push({
      queue: "$crisp",
      type: "pushToQueue",
      value: [
        "safe",
        true
      ]
    });
    install.push({
      async: true,
      src: "https://client.crisp.chat/l.js",
      type: "loadScript"
    });
    return {
      ...crispManifest,
      install
    };
  };
  var crisp_resolveCrispManifest = function(options) {
    return resolve_manifest_getCompiledManifest(crisp_createCrispManifest(options), {
      cookieDomain: options.cookieDomain,
      cookieExpiry: options.cookieExpiry,
      locale: options.locale,
      sessionMerge: options.sessionMerge,
      tokenId: options.tokenId,
      websiteId: options.websiteId
    });
  };
  var crisp_crisp = function(options) {
    const websiteId = required_id_model_readId(options.websiteId);
    if (void 0 === websiteId) return required_id_model_skipMissingId("crisp", "websiteId", {
      category: "functionality",
      manifest: crispManifest
    });
    const { scriptSrc, ...manifestOptions } = options;
    return script_url_model_withScriptUrl(resolvedManifestToScript2(crisp_resolveCrispManifest({
      ...manifestOptions,
      websiteId
    })), scriptSrc);
  };

  // node_modules/@inth/integrations/dist/vendors/functional/dynamic-yield.js
  var consentOwners = /* @__PURE__ */ new WeakMap();
  var staticLoaders = /* @__PURE__ */ new WeakMap();
  var dynamicYieldManifest = {
    ...vendorManifestContract,
    category: "experience",
    install: [
      {
        name: "DY",
        type: "setGlobal",
        value: {}
      },
      {
        path: [
          "DY",
          "userActiveConsent"
        ],
        type: "setGlobalPath",
        value: {
          accepted: true
        }
      },
      {
        async: false,
        src: "{{scriptSrc}}",
        type: "loadScript"
      }
    ],
    onConsentDenied: [
      {
        path: [
          "DY",
          "userActiveConsent"
        ],
        type: "setGlobalPath",
        value: {
          accepted: false
        }
      }
    ],
    onConsentGranted: [
      {
        path: [
          "DY",
          "userActiveConsent"
        ],
        type: "setGlobalPath",
        value: {
          accepted: true
        }
      }
    ],
    vendor: "dynamic-yield",
    vendorDetails: {
      homepageUrl: "https://www.dynamicyield.com/",
      legalName: "Dynamic Yield Ltd.",
      name: "Dynamic Yield",
      privacyPolicyUrl: "https://www.dynamicyield.com/privacy-policy/"
    }
  };
  var createDynamicYieldScript = (options) => {
    const { category = "experience", nonce, sectionId } = options;
    const hostname = "eu" === options.region ? "cdn-eu.dynamicyield.com" : "cdn.dynamicyield.com";
    const base = `https://${hostname}/api/${encodeURIComponent(sectionId)}`;
    const manifest = options.recommendationContext ? {
      ...dynamicYieldManifest,
      install: [
        ...dynamicYieldManifest.install,
        {
          path: [
            "DY",
            "recommendationContext"
          ],
          type: "setGlobalPath",
          value: options.recommendationContext
        }
      ]
    } : dynamicYieldManifest;
    const resolved = resolve_manifest_resolveManifest(manifest, {
      scriptSrc: `${base}/api_dynamic.js`
    });
    const owner = /* @__PURE__ */ Symbol("dynamic-yield");
    let shared;
    const retainStatic = (info) => {
      if (!info.element) return;
      shared = staticLoaders.get(info.element);
      if (!shared) {
        const { ownerDocument } = info.element;
        const grantedOwners = consentOwners.get(ownerDocument) ?? /* @__PURE__ */ new Set();
        consentOwners.set(ownerDocument, grantedOwners);
        shared = {
          consentOwners: grantedOwners,
          owners: /* @__PURE__ */ new Set()
        };
        staticLoaders.set(info.element, shared);
      }
      shared.owners.add(owner);
      shared.consentOwners.add(owner);
      return shared;
    };
    const removeStatic = () => {
      const removed = shared?.owners.delete(owner) ?? false;
      if (removed && shared) {
        shared.consentOwners.delete(owner);
        if (0 === shared.owners.size) shared.element?.remove();
      }
      return removed;
    };
    const grantedRegistration = (info) => getScriptRegistrations(info).find((state) => state.hasConsent);
    const updateConsent = (info) => {
      const granted = grantedRegistration(info);
      if (granted) retainStatic(granted);
      else if (!removeStatic() && shared) return;
      resolved.onConsentChange?.({
        ...info,
        hasConsent: !!granted || !!shared?.consentOwners.size
      });
    };
    return {
      ...resolved,
      category,
      nonce,
      onBeforeLoad(info) {
        const granted = grantedRegistration(info);
        if (granted) {
          retainStatic(granted);
          resolved.onBeforeLoad?.({
            ...info,
            hasConsent: true
          });
        }
      },
      onConsentChange: updateConsent,
      onDispose(info) {
        if (removeStatic() && shared) resolved.onConsentChange?.({
          ...info,
          hasConsent: shared.consentOwners.size > 0
        });
      },
      onLoad(info) {
        const granted = grantedRegistration(info);
        if (!granted?.element?.isConnected) return;
        const staticLoader = retainStatic(granted);
        if (!staticLoader || staticLoader.element?.isConnected) return;
        const element = document.createElement("script");
        element.async = false;
        element.src = `${base}/api_static.js`;
        const loaderNonce = granted.element.nonce || nonce;
        if (loaderNonce) element.nonce = loaderNonce;
        staticLoader.element = element;
        document.head.appendChild(element);
      },
      resourceKey: `${resolved.id}:${base}`
    };
  };
  var reuseDynamicYieldScript = createScriptReuse();
  var dynamic_yield_dynamicYield = function(options) {
    const category = options?.category ?? "experience";
    const sectionId = required_id_model_readId(options?.sectionId);
    if (void 0 === sectionId) return required_id_model_skipMissingId("dynamicYield", "sectionId", {
      category,
      manifest: dynamicYieldManifest
    });
    return reuseDynamicYieldScript({
      ...options,
      category,
      nonce: options.nonce?.trim() || void 0,
      region: options.region ?? "us",
      sectionId
    }, createDynamicYieldScript);
  };

  // node_modules/@inth/integrations/dist/vendors/functional/front-chat.js
  var frontChatManifest = {
    ...vendorManifestContract,
    category: "functionality",
    install: [
      {
        async: true,
        src: "https://chat-assets.frontapp.com/v1/chat.bundle.js",
        type: "loadScript"
      }
    ],
    onLoadGranted: [
      {
        args: [
          "init",
          "{{initOptions}}"
        ],
        global: "FrontChat",
        type: "callGlobal"
      }
    ],
    target: "body",
    vendor: "front-chat",
    vendorDetails: {
      homepageUrl: "https://front.com/",
      legalName: "FrontApp, Inc.",
      name: "Front Chat",
      privacyPolicyUrl: "https://front.com/legal/front-products-and-services-privacy-notice"
    }
  };
  var front_chat_resolveFrontChatManifest = function({ chatId, nonce, useDefaultLauncher = true }) {
    const initOptions = {
      chatId,
      useDefaultLauncher
    };
    const trimmedNonce = script_url_model_trimToUndefined(nonce);
    if (trimmedNonce) initOptions.nonce = trimmedNonce;
    return resolve_manifest_getCompiledManifest(frontChatManifest, {
      initOptions
    });
  };
  var front_chat_frontChat = function(options) {
    const chatId = required_id_model_readId(options?.chatId);
    if (void 0 === chatId) return required_id_model_skipMissingId("frontChat", "chatId", {
      category: "functionality",
      manifest: frontChatManifest
    });
    const nonce = script_url_model_trimToUndefined(options.nonce);
    const script = script_url_model_withScriptUrl(resolvedManifestToScript2(front_chat_resolveFrontChatManifest({
      chatId,
      nonce,
      useDefaultLauncher: options.useDefaultLauncher
    })), options.scriptSrc);
    return nonce ? {
      ...script,
      nonce
    } : script;
  };

  // node_modules/@inth/integrations/dist/vendors/functional/gorgias.js
  var gorgiasChatManifest = {
    ...vendorManifestContract,
    category: "functionality",
    install: [
      {
        async: true,
        attributes: {
          id: "gorgias-chat-widget-install-v3"
        },
        src: "https://config.gorgias.chat/bundle-loader/{{appKey}}",
        type: "loadScript"
      }
    ],
    target: "body",
    vendor: "gorgias",
    vendorDetails: {
      homepageUrl: "https://www.gorgias.com/",
      legalName: "Gorgias Inc.",
      name: "Gorgias Chat",
      privacyPolicyUrl: "https://www.gorgias.com/legal/privacy"
    }
  };
  var gorgiasV2Manifest = {
    ...gorgiasChatManifest,
    install: [
      {
        async: true,
        attributes: {
          id: "gorgias-chat-widget-install-v2"
        },
        src: "https://config.gorgias.chat/gorgias-chat-bundle-loader.js?applicationId={{appKey}}",
        type: "loadScript"
      }
    ]
  };
  var gorgias_resolveGorgiasChatManifest = function({ appKey, version = 3 }) {
    return resolve_manifest_getCompiledManifest("2" === String(version) ? gorgiasV2Manifest : gorgiasChatManifest, {
      appKey: encodeURIComponent(appKey)
    });
  };
  var gorgias_gorgiasChat = function(options) {
    const appKey = required_id_model_readId(options?.appKey);
    if (void 0 === appKey) return required_id_model_skipMissingId("gorgiasChat", "appKey", {
      category: "functionality",
      manifest: gorgiasChatManifest
    });
    return resolvedManifestToScript2(gorgias_resolveGorgiasChatManifest({
      appKey,
      version: options.version
    }));
  };

  // node_modules/@inth/integrations/dist/vendors/functional/intercom.js
  var INTERCOM_API_BASES = {
    au: "https://api-iam.au.intercom.io",
    eu: "https://api-iam.eu.intercom.io",
    us: "https://api-iam.intercom.io"
  };
  var intercomManifest = {
    ...vendorManifestContract,
    category: "functionality",
    install: [
      {
        ifUndefined: true,
        name: "Intercom",
        queue: {
          property: "q"
        },
        queueFormat: "array",
        type: "defineStubFunction"
      },
      {
        ifUndefined: false,
        name: "intercomSettings",
        type: "setGlobal",
        value: "{{settings}}"
      },
      {
        async: true,
        src: "https://widget.intercom.io/widget/{{appId}}",
        type: "loadScript"
      }
    ],
    vendor: "intercom",
    vendorDetails: {
      homepageUrl: "https://www.intercom.com/",
      legalName: "Intercom R&D Unlimited Company",
      name: "Intercom",
      privacyPolicyUrl: "https://www.intercom.com/legal/privacy"
    }
  };
  var intercom_resolveIntercomManifest = function({ appId, region = "us", apiBase = INTERCOM_API_BASES[region], settings }) {
    return resolve_manifest_getCompiledManifest(intercomManifest, {
      appId,
      settings: {
        ...settings ?? {},
        api_base: apiBase,
        app_id: appId
      }
    });
  };
  var intercom_intercom = function({ appId, scriptSrc, ...options }) {
    const normalizedAppId = required_id_model_readId(appId);
    if (void 0 === normalizedAppId) return required_id_model_skipMissingId("intercom", "appId", {
      category: "functionality",
      manifest: intercomManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(intercom_resolveIntercomManifest({
      ...options,
      appId: normalizedAppId
    })), scriptSrc);
  };

  // node_modules/@inth/integrations/dist/vendors/functional/optimizely.js
  var optimizelyWebManifest = {
    ...vendorManifestContract,
    category: "experience",
    install: [
      {
        async: false,
        src: "https://cdn.optimizely.com/js/{{projectId}}.js",
        type: "loadScript"
      }
    ],
    vendor: "optimizely",
    vendorDetails: {
      homepageUrl: "https://www.optimizely.com/",
      legalName: "Optimizely North America Inc.",
      name: "Optimizely Web Experimentation",
      privacyPolicyUrl: "https://www.optimizely.com/legal/privacy-notice"
    }
  };
  var PROJECT_ID_PATTERN = /^\d+$/u;
  var optimizely_resolveOptimizelyWebManifest = function({ projectId }) {
    return resolve_manifest_getCompiledManifest(optimizelyWebManifest, {
      projectId
    });
  };
  var optimizely_optimizelyWeb = function(options) {
    const category = options?.category ?? "experience";
    const projectId = required_id_model_readId(options?.projectId);
    if (void 0 === projectId || !PROJECT_ID_PATTERN.test(projectId) || "number" == typeof options.projectId && !Number.isSafeInteger(options.projectId)) return required_id_model_skipMissingId("optimizelyWeb", "projectId", {
      category,
      manifest: optimizelyWebManifest
    });
    return {
      ...script_url_model_withScriptUrl(resolvedManifestToScript2(optimizely_resolveOptimizelyWebManifest({
        projectId
      })), options.scriptSrc),
      category,
      nonce: script_url_model_trimToUndefined(options.nonce)
    };
  };

  // node_modules/@inth/integrations/dist/vendors/functional/wisepops.js
  var wisepopsManifest = {
    ...vendorManifestContract,
    bootstrap: [
      {
        name: "wisepops",
        properties: {
          l: runtimeTimestampValue
        },
        queue: {
          property: "q"
        },
        queueFormat: "arguments",
        type: "defineStubFunction"
      }
    ],
    category: "{{category}}",
    install: [
      {
        args: [
          "options",
          "{{runtimeOptions}}"
        ],
        global: "wisepops",
        type: "callGlobal"
      },
      {
        defer: true,
        src: "https://wisepops.net/loader.js?v=3&h={{siteId}}",
        type: "loadScript"
      }
    ],
    onLoadGranted: [
      {
        args: [
          "consent",
          "granted"
        ],
        global: "wisepops",
        type: "callGlobal"
      }
    ],
    vendor: "wisepops",
    vendorDetails: {
      homepageUrl: "https://wisepops.com/",
      legalName: "Wisepops SAS",
      name: "Wisepops",
      privacyPolicyUrl: "https://wisepops.com/privacy-policy"
    }
  };
  var wisepops_resolveWisepopsManifest = function({ category = "marketing", options, siteId }) {
    return resolve_manifest_getCompiledManifest(wisepopsManifest, {
      category,
      runtimeOptions: {
        ...options,
        defaultConsent: "denied"
      },
      siteId: encodeURIComponent(siteId)
    });
  };
  var wisepops_wisepops = function(options) {
    const category = options?.category ?? "marketing";
    const siteId = required_id_model_readId(options?.siteId);
    if (void 0 === siteId) return required_id_model_skipMissingId("wisepops", "siteId", {
      category,
      manifest: wisepopsManifest
    });
    const script = resolvedManifestToScript2(wisepops_resolveWisepopsManifest({
      category,
      options: options.options,
      siteId
    }));
    const nonce = script_url_model_trimToUndefined(options.nonce);
    return nonce ? {
      ...script,
      nonce
    } : script;
  };

  // node_modules/@inth/integrations/dist/vendors/functional/zendesk.js
  var zendeskWidgetManifest = {
    ...vendorManifestContract,
    category: "{{category}}",
    install: [
      {
        async: true,
        attributes: {
          id: "ze-snippet"
        },
        src: "https://static.zdassets.com/ekr/snippet.js?key={{encodedKey}}",
        type: "loadScript"
      }
    ],
    onBeforeLoadGranted: [
      {
        aliases: [
          "zEmbed"
        ],
        name: "zE",
        properties: {
          t: runtimeTimestampValue
        },
        queue: {
          property: "_"
        },
        queueFormat: "arguments",
        type: "defineStubFunction"
      },
      {
        args: [
          "messenger:set",
          "cookies",
          "functional"
        ],
        global: "zE",
        type: "callGlobal"
      }
    ],
    onConsentDenied: [
      {
        args: [
          "messenger:set",
          "cookies",
          "none"
        ],
        global: "zE",
        type: "callGlobal"
      }
    ],
    onConsentGranted: [
      {
        args: [
          "messenger:set",
          "cookies",
          "functional"
        ],
        global: "zE",
        type: "callGlobal"
      }
    ],
    vendor: "zendesk",
    vendorDetails: {
      homepageUrl: "https://www.zendesk.com/",
      legalName: "Zendesk, Inc.",
      name: "Zendesk Messaging",
      privacyPolicyUrl: "https://www.zendesk.com/company/agreements-and-terms/privacy-notice/"
    }
  };
  var zendesk_resolveZendeskWidgetManifest = function({ category = "functionality", key }) {
    return resolve_manifest_getCompiledManifest(zendeskWidgetManifest, {
      category,
      encodedKey: encodeURIComponent(key)
    });
  };
  var zendesk_zendeskWidget = function(options) {
    const key = required_id_model_readId(options?.key);
    const category = options?.category ?? "functionality";
    if (void 0 === key) return required_id_model_skipMissingId("zendeskWidget", "key", {
      category,
      manifest: zendeskWidgetManifest
    });
    return resolvedManifestToScript2(zendesk_resolveZendeskWidgetManifest({
      category,
      key
    }));
  };

  // catalogue/functional.ts
  var functionalFactories = {
    ada: (values) => ada_ada({
      handle: String(values.handle),
      cluster: String(values.cluster ?? "") || void 0,
      domain: String(values.domain ?? "") || void 0
    }),
    gorgiasChat: (values) => gorgias_gorgiasChat({
      appKey: String(values.appKey),
      version: values.version === "2" ? 2 : 3
    }),
    zendeskWidget: (values) => zendesk_zendeskWidget({ key: String(values.key) }),
    optimizelyWeb: (values) => optimizely_optimizelyWeb({ projectId: String(values.projectId) }),
    dynamicYield: (values) => dynamic_yield_dynamicYield({
      sectionId: String(values.sectionId),
      region: values.region === "eu" ? "eu" : "us"
    }),
    adobeTarget: (values) => adobe_target_adobeTarget({ mode: "atjs", scriptUrl: String(values.scriptUrl) }),
    appcues: (values) => appcues_appcues({
      accountId: String(values.accountId),
      region: values.region === "eu" ? "eu" : "us"
    }),
    wisepops: (values) => wisepops_wisepops({
      siteId: String(values.siteId),
      options: { browserStorage: values.browserStorage === true }
    }),
    crisp: (values) => crisp_crisp({
      websiteId: String(values.websiteId),
      locale: String(values.locale ?? "") || void 0
    }),
    frontChat: (values) => front_chat_frontChat({
      chatId: String(values.chatId),
      useDefaultLauncher: values.useDefaultLauncher === true
    }),
    intercom: (values) => intercom_intercom({
      appId: String(values.appId),
      apiBase: values.region === "eu" ? INTERCOM_API_BASES.eu : values.region === "au" ? INTERCOM_API_BASES.au : INTERCOM_API_BASES.us
    })
  };

  // catalogue/growth.json
  var growth_default = [
    {
      key: "eloquaTracking",
      label: "Oracle Eloqua",
      hint: "Oracle Eloqua consent-gated loader",
      category: "marketing",
      loadNote: "Oracle Eloqua loads after an explicit Marketing opt-in. Withdrawal revokes permission and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "siteId",
          label: "Site ID",
          help: "Copy the public site id from your installation snippet. Do not enter a private API secret.",
          placeholder: "123456",
          pattern: "/^[0-9]{1,20}$/D",
          htmlPattern: "[0-9]{1,20}",
          emptyError: "Enter site id.",
          formatError: "Enter a valid site id from the installation snippet.",
          identifies: true,
          format: "integer"
        }
      ],
      sampleValues: {
        siteId: "123456"
      },
      cleanup: {
        cookies: ["ELOQUA", "ELQSTATUS", "ELQOPTOUT", "OPTIN"]
      }
    },
    {
      key: "activeCampaignTracking",
      label: "ActiveCampaign",
      hint: "Site visits for ActiveCampaign contact automation",
      category: "marketing",
      loadNote: "ActiveCampaign loads after an explicit Marketing opt-in. Withdrawal revokes permission and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "accountId",
          label: "Account ID",
          help: "Copy the public account id from your installation snippet. Do not enter a private API secret.",
          placeholder: "123456",
          pattern: "/^[0-9]{1,20}$/D",
          htmlPattern: "[0-9]{1,20}",
          emptyError: "Enter account id.",
          formatError: "Enter a valid account id from the installation snippet.",
          identifies: true,
          format: "integer"
        }
      ],
      sampleValues: {
        accountId: "123456"
      },
      cleanup: {}
    },
    {
      key: "marketoMunchkin",
      label: "Marketo Munchkin",
      hint: "Lead scoring and marketing analytics",
      category: "marketing",
      loadNote: "Marketo Munchkin loads after an explicit Marketing opt-in. Withdrawal revokes permission and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "munchkinId",
          label: "Munchkin account ID",
          help: "Copy the public munchkin account id from your installation snippet. Do not enter a private API secret.",
          placeholder: "123-ABC-456",
          pattern: "/^[A-Za-z0-9]{3}\\-[A-Za-z0-9]{3}\\-[A-Za-z0-9]{3}$/D",
          htmlPattern: "[A-Za-z0-9]{3}-[A-Za-z0-9]{3}-[A-Za-z0-9]{3}",
          emptyError: "Enter munchkin account id.",
          formatError: "Enter a valid munchkin account id from the installation snippet.",
          identifies: true
        }
      ],
      sampleValues: {
        munchkinId: "123-ABC-456"
      },
      cleanup: {
        cookies: ["_mkto_trk"]
      }
    },
    {
      key: "pardotTracking",
      label: "Salesforce Account Engagement",
      hint: "B2B visitor tracking with the Account Engagement consent API",
      category: "marketing",
      loadNote: "Salesforce Account Engagement loads after an explicit Marketing opt-in. Withdrawal revokes permission and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "piAId",
          label: "Account ID",
          help: "Copy the public account id from your installation snippet. Do not enter a private API secret.",
          placeholder: "123456",
          pattern: "/^[0-9]{1,20}$/D",
          htmlPattern: "[0-9]{1,20}",
          emptyError: "Enter account id.",
          formatError: "Enter a valid account id from the installation snippet.",
          identifies: true,
          format: "integer"
        },
        {
          kind: "text",
          name: "piCId",
          label: "Campaign ID",
          help: "Copy the public campaign id from your installation snippet. Do not enter a private API secret.",
          placeholder: "654321",
          pattern: "/^[0-9]{1,20}$/D",
          htmlPattern: "[0-9]{1,20}",
          emptyError: "Enter campaign id.",
          formatError: "Enter a valid campaign id from the installation snippet.",
          identifies: true,
          format: "integer"
        },
        {
          kind: "text",
          name: "piDomain",
          label: "Tracker hostname",
          help: "Copy the verified tracker hostname from Account Engagement. Enable its consent API. Enter the hostname without https:// or a path.",
          placeholder: "go.example.test",
          pattern: "/^[A-Za-z0-9](?:[A-Za-z0-9\\-]{0,61}[A-Za-z0-9])?(?:\\.[A-Za-z0-9](?:[A-Za-z0-9\\-]{0,61}[A-Za-z0-9])?)+$/D",
          htmlPattern: "[A-Za-z0-9](?:[A-Za-z0-9\\-]{0,61}[A-Za-z0-9])?(?:\\.[A-Za-z0-9](?:[A-Za-z0-9\\-]{0,61}[A-Za-z0-9])?)+",
          emptyError: "Enter tracker hostname.",
          formatError: "Enter a valid tracker hostname from the installation snippet.",
          identifies: true
        }
      ],
      sampleValues: {
        piAId: "123456",
        piCId: "654321",
        piDomain: "go.example.test"
      },
      cleanup: {
        cookies: ["visitor_id*", "pi_opt_in*"]
      }
    },
    {
      key: "attentiveTag",
      label: "Attentive",
      hint: "SMS and email signup units with on-site event tracking",
      category: "marketing",
      loadNote: "Attentive loads after an explicit Marketing opt-in. Withdrawal revokes permission and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "siteSlug",
          label: "Site slug",
          help: "Copy the segment between cdn.attn.tv/ and /dtag.js from your Attentive tag URL.",
          placeholder: "wordpress-qa",
          pattern: "/^[A-Za-z0-9_\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_\\-]{1,200}",
          emptyError: "Enter site slug.",
          formatError: "Enter a valid site slug from the installation snippet.",
          identifies: true
        }
      ],
      sampleValues: {
        siteSlug: "wordpress-qa"
      },
      cleanup: {
        cookies: [
          "_attn_*",
          "__attentive_*",
          "attntv_mstore_email",
          "attntv_mstore_phone"
        ]
      }
    },
    {
      key: "customerIo",
      label: "Customer.io",
      hint: "Website events through Customer.io Data Pipelines",
      category: "marketing",
      loadNote: "Customer.io loads after an explicit Marketing opt-in. Withdrawal revokes permission and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "writeKey",
          label: "Source write key",
          help: "Copy the public source write key from your installation snippet. Do not enter a private API secret.",
          placeholder: "wordpress_qa_public_key",
          pattern: "/^[A-Za-z0-9_\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_\\-]{1,200}",
          emptyError: "Enter source write key.",
          formatError: "Enter a valid source write key from the installation snippet.",
          identifies: true
        },
        {
          kind: "choice",
          name: "region",
          label: "Data region",
          help: "Use the region shown in your account settings.",
          identifies: true,
          defaultValue: "us",
          options: [
            {
              value: "us",
              label: "US"
            },
            {
              value: "eu",
              label: "EU"
            }
          ]
        }
      ],
      sampleValues: {
        writeKey: "wordpress_qa_public_key",
        region: "us"
      },
      cleanup: {
        cookies: ["ajs_anonymous_id", "ajs_user_id", "ajs_group_id"],
        localStorage: [
          "ajs_anonymous_id",
          "ajs_user_id",
          "ajs_group_id",
          "ack",
          "reclaimStart",
          "reclaimEnd",
          "inProgress",
          "queue"
        ]
      }
    },
    {
      key: "insiderTag",
      label: "Insider",
      hint: "Personalized campaigns and customer messaging",
      category: "marketing",
      loadNote: "Insider loads after an explicit Marketing opt-in with anonymous Other page context. This does not send customer identity, product data or purchase events. Withdrawal sends denial and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "partnerName",
          label: "Partner name",
          help: "Copy the public partner name assigned by Insider. It is the label before .api.useinsider.com.",
          placeholder: "wordpressqa",
          pattern: "/^[A-Za-z0-9](?:[A-Za-z0-9\\-]{0,61}[A-Za-z0-9])?$/D",
          htmlPattern: "[A-Za-z0-9](?:[A-Za-z0-9\\-]{0,61}[A-Za-z0-9])?",
          emptyError: "Enter partner name.",
          formatError: "Enter a valid partner name from the installation snippet.",
          identifies: true
        },
        {
          kind: "text",
          name: "partnerId",
          label: "Partner ID",
          help: "Copy the public partner id from your installation snippet. Do not enter a private API secret.",
          placeholder: "123456",
          pattern: "/^[A-Za-z0-9_\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_\\-]{1,200}",
          emptyError: "Enter partner id.",
          formatError: "Enter a valid partner id from the installation snippet.",
          identifies: true
        }
      ],
      sampleValues: {
        partnerName: "wordpressqa",
        partnerId: "123456"
      },
      cleanup: {
        cookies: ["spUID"],
        localStorage: ["ins-current-currency", "ins-cart-product-list"],
        sessionStorage: ["ins-current-currency", "ins-cart-product-list"]
      }
    },
    {
      key: "cloudflareZaraz",
      label: "Cloudflare Zaraz",
      hint: "Consent bridge for tools managed by Zaraz",
      category: "necessary",
      loadNote: "Syncs explicit choices to an existing Zaraz installation and loads no vendor script. Configure purpose checks in Zaraz and disable automatic pageviews. Unmapped tools and independently loaded scripts remain outside this plugin. Queued events are not replayed.",
      fields: [
        {
          kind: "text",
          name: "analyticsPurpose",
          label: "Analytics purpose ID",
          help: "Copy the purpose ID from Zaraz Consent Management. Assign every optional tool a purpose and turn off automatic pageviews in Zaraz. Leave unused categories blank.",
          placeholder: "purpose-analytics",
          pattern: "/^[A-Za-z0-9_\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_\\-]{1,200}",
          emptyError: "Enter analytics purpose id.",
          formatError: "Enter a valid analytics purpose id from the installation snippet.",
          identifies: true,
          required: false
        },
        {
          kind: "text",
          name: "marketingPurpose",
          label: "Marketing purpose ID",
          help: "Copy the purpose ID from Zaraz Consent Management. Assign every optional tool a purpose and turn off automatic pageviews in Zaraz. Leave unused categories blank.",
          placeholder: "purpose-marketing",
          pattern: "/^[A-Za-z0-9_\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_\\-]{1,200}",
          emptyError: "Enter marketing purpose id.",
          formatError: "Enter a valid marketing purpose id from the installation snippet.",
          identifies: true,
          required: false
        },
        {
          kind: "text",
          name: "functionalityPurpose",
          label: "Functionality purpose ID",
          help: "Copy the purpose ID from Zaraz Consent Management. Assign every optional tool a purpose and turn off automatic pageviews in Zaraz. Leave unused categories blank.",
          placeholder: "purpose-functionality",
          pattern: "/^[A-Za-z0-9_\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_\\-]{1,200}",
          emptyError: "Enter functionality purpose id.",
          formatError: "Enter a valid functionality purpose id from the installation snippet.",
          identifies: true,
          required: false
        },
        {
          kind: "text",
          name: "experiencePurpose",
          label: "Experience purpose ID",
          help: "Copy the purpose ID from Zaraz Consent Management. Assign every optional tool a purpose and turn off automatic pageviews in Zaraz. Leave unused categories blank.",
          placeholder: "purpose-experience",
          pattern: "/^[A-Za-z0-9_\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_\\-]{1,200}",
          emptyError: "Enter experience purpose id.",
          formatError: "Enter a valid experience purpose id from the installation snippet.",
          identifies: true,
          required: false
        }
      ],
      sampleValues: {
        analyticsPurpose: "purpose-analytics",
        marketingPurpose: "purpose-marketing",
        functionalityPurpose: "purpose-functionality",
        experiencePurpose: "purpose-experience"
      },
      cleanup: {},
      role: "consent-sync"
    },
    {
      key: "googleTagManager",
      label: "Google Tag Manager",
      hint: "GTM container script",
      category: {
        and: ["analytics", "marketing"]
      },
      loadNote: "The container loads only after explicit Analytics and Marketing opt-ins. Configure consent checks for every tag inside GTM and remove duplicate direct installations. Withdrawal updates Google consent and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "id",
          label: "Container ID",
          help: "Copy the public container id from your installation snippet. Do not enter a private API secret.",
          placeholder: "GTM-ABC1234",
          pattern: "/^GTM\\-[A-Za-z0-9]{4,20}$/D",
          htmlPattern: "GTM-[A-Za-z0-9]{4,20}",
          emptyError: "Enter container id.",
          formatError: "Enter a valid container id from the installation snippet.",
          identifies: true
        }
      ],
      sampleValues: {
        id: "GTM-ABC1234"
      },
      cleanup: {}
    },
    {
      key: "clearbit",
      label: "Clearbit",
      hint: "Visitor and company enrichment",
      category: "marketing",
      loadNote: "Clearbit loads after an explicit Marketing opt-in. Withdrawal revokes permission and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "publishableKey",
          label: "Publishable key",
          help: "Copy the public publishable key from your installation snippet. Do not enter a private API secret.",
          placeholder: "pk_wordpress_qa",
          pattern: "/^[A-Za-z0-9_\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_\\-]{1,200}",
          emptyError: "Enter publishable key.",
          formatError: "Enter a valid publishable key from the installation snippet.",
          identifies: true
        }
      ],
      sampleValues: {
        publishableKey: "pk_wordpress_qa"
      },
      cleanup: {}
    },
    {
      key: "hightouch",
      label: "Hightouch",
      hint: "Customer data platform events",
      category: "analytics",
      loadNote: "Hightouch loads after an explicit Analytics opt-in. Configure each downstream destination to require its own purpose. Withdrawal reloads the page.",
      fields: [
        {
          kind: "text",
          name: "writeKey",
          label: "Source write key",
          help: "Copy the public source write key from your installation snippet. Do not enter a private API secret.",
          placeholder: "wordpress_qa_public_key",
          pattern: "/^[A-Za-z0-9_\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_\\-]{1,200}",
          emptyError: "Enter source write key.",
          formatError: "Enter a valid source write key from the installation snippet.",
          identifies: true
        },
        {
          kind: "toggle",
          name: "trackPageView",
          label: "Send a PageView event on every page",
          help: "Turn this off if your site sends page views itself.",
          defaultValue: true
        }
      ],
      sampleValues: {
        writeKey: "wordpress_qa_public_key",
        trackPageView: true
      },
      cleanup: {}
    },
    {
      key: "rudderstack",
      label: "RudderStack",
      hint: "Customer data platform events",
      category: "analytics",
      loadNote: "RudderStack loads after an explicit Analytics opt-in. Configure consent requirements for every destination in RudderStack. Withdrawal reloads the page.",
      fields: [
        {
          kind: "text",
          name: "writeKey",
          label: "Source write key",
          help: "Copy the public source write key from your installation snippet. Do not enter a private API secret.",
          placeholder: "wordpress_qa_public_key",
          pattern: "/^[A-Za-z0-9_\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_\\-]{1,200}",
          emptyError: "Enter source write key.",
          formatError: "Enter a valid source write key from the installation snippet.",
          identifies: true
        },
        {
          kind: "text",
          name: "dataPlaneUrl",
          label: "Data plane URL",
          help: "Copy your source HTTPS data plane URL. This is a public collection endpoint, not a control-plane credential.",
          placeholder: "https://wordpress-qa.dataplane.example.test",
          pattern: "/^https:\\/\\/[^\\s]{1,240}$/D",
          htmlPattern: "https:\\/\\/[^\\s]{1,240}",
          emptyError: "Enter data plane url.",
          formatError: "Enter a valid data plane url from the installation snippet.",
          identifies: true,
          format: "url"
        },
        {
          kind: "toggle",
          name: "trackPageView",
          label: "Send a PageView event on every page",
          help: "Turn this off if your site sends page views itself.",
          defaultValue: true
        }
      ],
      sampleValues: {
        writeKey: "wordpress_qa_public_key",
        dataPlaneUrl: "https://wordpress-qa.dataplane.example.test",
        trackPageView: true
      },
      cleanup: {
        cookies: ["rl_anonymous_id", "rl_user_id", "rl_trait", "rl_session"],
        localStorage: [
          "rl_anonymous_id",
          "rl_user_id",
          "rl_trait",
          "rl_session"
        ]
      }
    },
    {
      key: "segment",
      label: "Segment",
      hint: "Customer data platform",
      category: "analytics",
      loadNote: "Segment loads after an explicit Analytics opt-in. Configure each downstream destination to require its own purpose. Withdrawal reloads the page.",
      fields: [
        {
          kind: "text",
          name: "writeKey",
          label: "Source write key",
          help: "Copy the public source write key from your installation snippet. Do not enter a private API secret.",
          placeholder: "wordpress_qa_public_key",
          pattern: "/^[A-Za-z0-9_\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_\\-]{1,200}",
          emptyError: "Enter source write key.",
          formatError: "Enter a valid source write key from the installation snippet.",
          identifies: true
        },
        {
          kind: "toggle",
          name: "trackPageView",
          label: "Send a PageView event on every page",
          help: "Turn this off if your site sends page views itself.",
          defaultValue: true
        }
      ],
      sampleValues: {
        writeKey: "wordpress_qa_public_key",
        trackPageView: true
      },
      cleanup: {
        cookies: ["ajs_anonymous_id", "ajs_user_id", "ajs_group_id"],
        localStorage: ["ajs_anonymous_id", "ajs_user_id", "ajs_group_id"]
      }
    },
    {
      key: "klaviyo",
      label: "Klaviyo",
      hint: "Email and SMS signup forms and onsite tracking",
      category: {
        and: ["marketing", "analytics"]
      },
      loadNote: "Klaviyo forms and onsite tracking load only after explicit Marketing and Analytics opt-ins. Cookie consent does not subscribe visitors to email or SMS. Withdrawal reloads the page.",
      fields: [
        {
          kind: "text",
          name: "publicApiKey",
          label: "Public API key",
          help: "Copy the six-character public site ID from Klaviyo API keys. Never enter a private pk_ key.",
          placeholder: "Ab12Cd",
          pattern: "/^[A-Za-z0-9]{6}$/D",
          htmlPattern: "[A-Za-z0-9]{6}",
          emptyError: "Enter public api key.",
          formatError: "Enter a valid public api key from the installation snippet.",
          identifies: true
        }
      ],
      sampleValues: {
        publicApiKey: "Ab12Cd"
      },
      cleanup: {
        cookies: ["__kla_id", "__kle_id", "datadome"],
        localStorage: [
          "klaviyoOnsite",
          "__kl_key",
          "$referrer",
          "$last_referrer",
          "kl-post-identification-sync",
          "ddSession"
        ],
        sessionStorage: [
          "klaviyoPagesVisitCountV2",
          "klaviyoFormSubmit",
          "_kx",
          "ddCookieCandidateDomain"
        ]
      }
    },
    {
      key: "metaPixel",
      label: "Meta Pixel",
      hint: "Facebook/Instagram tracking",
      category: "marketing",
      loadNote: "Meta Pixel loads after an explicit Marketing opt-in. Withdrawal revokes permission and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "pixelId",
          label: "Pixel ID",
          help: "In Meta Events Manager, open Data sources and copy the 15 or 16 digit pixel ID.",
          placeholder: "123456789012345",
          pattern: "/^[0-9]{15,16}$/D",
          htmlPattern: "[0-9]{15,16}",
          emptyError: "Enter a pixel ID.",
          formatError: "A pixel ID is 15 or 16 digits, such as 123456789012345.",
          identifies: true
        },
        {
          kind: "toggle",
          name: "trackPageView",
          label: "Send a PageView event on every page",
          help: "Turn this off if your site sends page views itself.",
          defaultValue: true
        }
      ],
      sampleValues: {
        pixelId: "123456789012345",
        trackPageView: true
      },
      cleanup: {
        cookies: ["_fbp", "_fbc"]
      }
    },
    {
      key: "openaiPixel",
      label: "OpenAI Pixel (ChatGPT Ads)",
      hint: "ChatGPT Ads conversion measurement",
      category: "marketing",
      loadNote: "OpenAI Pixel (ChatGPT Ads) loads after an explicit Marketing opt-in. Withdrawal revokes permission and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "pixelId",
          label: "Pixel ID",
          help: "In Meta Events Manager, open Data sources and copy the 15 or 16 digit pixel ID.",
          placeholder: "wordpress_qa_pixel",
          pattern: "/^[A-Za-z0-9_\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_\\-]{1,200}",
          emptyError: "Enter a pixel ID.",
          formatError: "A pixel ID is 15 or 16 digits, such as 123456789012345.",
          identifies: true
        }
      ],
      sampleValues: {
        pixelId: "wordpress_qa_pixel"
      },
      cleanup: {}
    },
    {
      key: "pinterestTag",
      label: "Pinterest Tag",
      hint: "Pinterest ads tracking",
      category: "marketing",
      loadNote: "Pinterest Tag loads after an explicit Marketing opt-in. Withdrawal revokes permission and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "tagId",
          label: "Tag ID",
          help: "Copy the public tag id from your installation snippet. Do not enter a private API secret.",
          placeholder: "2613654212508",
          pattern: "/^[0-9]{1,20}$/D",
          htmlPattern: "[0-9]{1,20}",
          emptyError: "Enter tag id.",
          formatError: "Enter a valid tag id from the installation snippet.",
          identifies: true,
          format: "integer"
        },
        {
          kind: "toggle",
          name: "trackPageVisit",
          label: "Send a PageVisit event on every page",
          help: "Turn this off if your site sends page views itself.",
          defaultValue: true
        }
      ],
      sampleValues: {
        tagId: "2613654212508",
        trackPageVisit: true
      },
      cleanup: {
        cookies: ["_pin_*", "_pinterest_*"]
      }
    },
    {
      key: "redditPixel",
      label: "Reddit Pixel",
      hint: "Reddit ads tracking",
      category: "marketing",
      loadNote: "Reddit Pixel loads after an explicit Marketing opt-in. Withdrawal revokes permission and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "pixelId",
          label: "Pixel ID",
          help: "In Meta Events Manager, open Data sources and copy the 15 or 16 digit pixel ID.",
          placeholder: "t2_wordpressqa",
          pattern: "/^[A-Za-z0-9_\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_\\-]{1,200}",
          emptyError: "Enter a pixel ID.",
          formatError: "A pixel ID is 15 or 16 digits, such as 123456789012345.",
          identifies: true
        },
        {
          kind: "toggle",
          name: "trackPageVisit",
          label: "Send a PageVisit event on every page",
          help: "Turn this off if your site sends page views itself.",
          defaultValue: true
        }
      ],
      sampleValues: {
        pixelId: "t2_wordpressqa",
        trackPageVisit: true
      },
      cleanup: {
        cookies: ["_rdt_*"]
      }
    },
    {
      key: "tiktokPixel",
      label: "TikTok Pixel",
      hint: "TikTok ads tracking",
      category: "marketing",
      loadNote: "TikTok Pixel loads after an explicit Marketing opt-in. Withdrawal revokes permission and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "pixelId",
          label: "Pixel ID",
          help: "In Meta Events Manager, open Data sources and copy the 15 or 16 digit pixel ID.",
          placeholder: "CABC123DEF456GHI789J",
          pattern: "/^[A-Za-z0-9]{10,64}$/D",
          htmlPattern: "[A-Za-z0-9]{10,64}",
          emptyError: "Enter a pixel ID.",
          formatError: "A pixel ID is 15 or 16 digits, such as 123456789012345.",
          identifies: true
        }
      ],
      sampleValues: {
        pixelId: "CABC123DEF456GHI789J"
      },
      cleanup: {
        cookies: ["_ttp", "ttcsid", "ttcsid_*"],
        localStorage: ["_ttp", "tt*"],
        sessionStorage: ["_ttp", "tt*"]
      }
    },
    {
      key: "linkedinInsights",
      label: "LinkedIn Insight Tag",
      hint: "LinkedIn conversion tracking",
      category: "marketing",
      loadNote: "LinkedIn Insight Tag loads after an explicit Marketing opt-in. Withdrawal revokes permission and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "id",
          label: "Partner ID",
          help: "Copy the public partner id from your installation snippet. Do not enter a private API secret.",
          placeholder: "1234567",
          pattern: "/^[0-9]{1,20}$/D",
          htmlPattern: "[0-9]{1,20}",
          emptyError: "Enter partner id.",
          formatError: "Enter a valid partner id from the installation snippet.",
          identifies: true,
          format: "integer"
        }
      ],
      sampleValues: {
        id: "1234567"
      },
      cleanup: {
        cookies: ["li_fat_id"]
      }
    },
    {
      key: "microsoftUet",
      label: "Microsoft UET",
      hint: "Bing Ads tracking",
      category: "marketing",
      loadNote: "Microsoft UET loads after an explicit Marketing opt-in. Withdrawal revokes permission and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "id",
          label: "UET tag ID",
          help: "Copy the public uet tag id from your installation snippet. Do not enter a private API secret.",
          placeholder: "12345678",
          pattern: "/^[0-9]{1,20}$/D",
          htmlPattern: "[0-9]{1,20}",
          emptyError: "Enter uet tag id.",
          formatError: "Enter a valid uet tag id from the installation snippet.",
          identifies: true,
          format: "integer"
        }
      ],
      sampleValues: {
        id: "12345678"
      },
      cleanup: {
        cookies: ["_uetvid", "_uetsid"],
        localStorage: ["_uetvid", "_uetvid_exp", "_uetsid", "_uetsid_exp"]
      }
    },
    {
      key: "snapchatPixel",
      label: "Snapchat Pixel",
      hint: "Snapchat ads tracking",
      category: "marketing",
      loadNote: "Snapchat Pixel loads after an explicit Marketing opt-in. Withdrawal revokes permission and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "pixelId",
          label: "Pixel ID",
          help: "In Meta Events Manager, open Data sources and copy the 15 or 16 digit pixel ID.",
          placeholder: "01234567-89ab-cdef-0123-456789abcdef",
          pattern: "/^[A-Za-z0-9\\-]{1,100}$/D",
          htmlPattern: "[A-Za-z0-9\\-]{1,100}",
          emptyError: "Enter a pixel ID.",
          formatError: "A pixel ID is 15 or 16 digits, such as 123456789012345.",
          identifies: true
        },
        {
          kind: "toggle",
          name: "trackPageView",
          label: "Send a PageView event on every page",
          help: "Turn this off if your site sends page views itself.",
          defaultValue: true
        }
      ],
      sampleValues: {
        pixelId: "01234567-89ab-cdef-0123-456789abcdef",
        trackPageView: true
      },
      cleanup: {
        cookies: ["_scid", "_scid_r"]
      }
    },
    {
      key: "xPixel",
      label: "X (Twitter) Pixel",
      hint: "X/Twitter conversion tracking",
      category: "marketing",
      loadNote: "X (Twitter) Pixel loads after an explicit Marketing opt-in. Withdrawal revokes permission and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "pixelId",
          label: "Pixel ID",
          help: "In Meta Events Manager, open Data sources and copy the 15 or 16 digit pixel ID.",
          placeholder: "oabcd",
          pattern: "/^[A-Za-z0-9]{1,64}$/D",
          htmlPattern: "[A-Za-z0-9]{1,64}",
          emptyError: "Enter a pixel ID.",
          formatError: "A pixel ID is 15 or 16 digits, such as 123456789012345.",
          identifies: true
        }
      ],
      sampleValues: {
        pixelId: "oabcd"
      },
      cleanup: {
        cookies: ["_twclid"]
      }
    },
    {
      key: "defaultComPixel",
      label: "Default",
      hint: "Form capture, scheduling and visitor identification",
      category: "analytics",
      loadNote: "Default loads after an explicit Analytics opt-in and receives the current Analytics and Marketing choices. Form capture and scheduling are controlled by your Default account. Withdrawal sends denial and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "publicKey",
          label: "Public workspace key",
          help: "Copy the public workspace key from your installation snippet. Do not enter a private API secret.",
          placeholder: "wordpress_qa_public_key",
          pattern: "/^[A-Za-z0-9_\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_\\-]{1,200}",
          emptyError: "Enter public workspace key.",
          formatError: "Enter a valid public workspace key from the installation snippet.",
          identifies: true
        }
      ],
      sampleValues: {
        publicKey: "wordpress_qa_public_key"
      },
      cleanup: {
        localStorage: ["_dflt_attr"],
        sessionStorage: ["_dflt_wi"]
      }
    },
    {
      key: "amazonAdsTag",
      label: "Amazon Ads",
      hint: "Amazon conversion tracking and advertising audiences",
      category: "marketing",
      loadNote: "Amazon Ads loads after an explicit Marketing opt-in. This basic tag does not infer visitor country or generate TCF/GPP signals. Confirm account-specific consent requirements with Amazon. Withdrawal reloads the page.",
      fields: [
        {
          kind: "text",
          name: "tagId",
          label: "Tag ID",
          help: "Copy the public tag id from your installation snippet. Do not enter a private API secret.",
          placeholder: "01234567-89ab-cdef-0123-456789abcdef",
          pattern: "/^[A-Za-z0-9_\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_\\-]{1,200}",
          emptyError: "Enter tag id.",
          formatError: "Enter a valid tag id from the installation snippet.",
          identifies: true
        },
        {
          kind: "choice",
          name: "region",
          label: "Advertising region",
          help: "Use the region in your Amazon Ads installation snippet.",
          identifies: true,
          defaultValue: "NA",
          options: [
            {
              value: "NA",
              label: "North America and other supported regions"
            },
            {
              value: "EU",
              label: "Europe"
            }
          ]
        },
        {
          kind: "toggle",
          name: "trackPageView",
          label: "Send a PageView event on every page",
          help: "Turn this off if your site sends page views itself.",
          defaultValue: true
        }
      ],
      sampleValues: {
        tagId: "01234567-89ab-cdef-0123-456789abcdef",
        region: "NA",
        trackPageView: true
      },
      cleanup: {
        cookies: ["ad-id", "ad-privacy"]
      }
    },
    {
      key: "hubspot",
      label: "HubSpot",
      hint: "CRM tracking with consent signals and optional chat",
      category: "marketing",
      loadNote: "HubSpot loads after an explicit Marketing opt-in and receives the current category choices. Automatic chat is off. Its account settings control child scripts. Withdrawal sends denial and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "portalId",
          label: "Hub ID",
          help: "Copy the public hub id from your installation snippet. Do not enter a private API secret.",
          placeholder: "123456",
          pattern: "/^[0-9]{1,20}$/D",
          htmlPattern: "[0-9]{1,20}",
          emptyError: "Enter hub id.",
          formatError: "Enter a valid hub id from the installation snippet.",
          identifies: true,
          format: "integer"
        },
        {
          kind: "text",
          name: "region",
          label: "Account region",
          help: "Copy the region from your tracking snippet, such as eu1 or na1. Leave blank for the region-independent loader.",
          placeholder: "eu1",
          pattern: "/^[a-z]{2}[0-9]{1,2}$/D",
          htmlPattern: "[a-z]{2}[0-9]{1,2}",
          emptyError: "Enter account region.",
          formatError: "Enter a valid account region from the installation snippet.",
          identifies: true,
          required: false
        }
      ],
      sampleValues: {
        portalId: "123456",
        region: "eu1"
      },
      cleanup: {
        cookies: ["__hstc", "__hssc", "__hssrc", "hubspotutk", "__hs_*"],
        localStorage: ["__hs*"]
      }
    },
    {
      key: "theTradeDeskPixel",
      label: "The Trade Desk",
      hint: "Universal Pixel conversions and advertising audiences",
      category: "marketing",
      loadNote: "The Trade Desk loads after an explicit Marketing opt-in. Withdrawal revokes permission and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "advertiserId",
          label: "Advertiser ID",
          help: "Copy the public advertiser id from your installation snippet. Do not enter a private API secret.",
          placeholder: "wordpressqa",
          pattern: "/^[A-Za-z0-9_\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_\\-]{1,200}",
          emptyError: "Enter advertiser id.",
          formatError: "Enter a valid advertiser id from the installation snippet.",
          identifies: true
        },
        {
          kind: "text",
          name: "pixelId",
          label: "Universal Pixel ID",
          help: "Copy the public universal pixel id from your installation snippet. Do not enter a private API secret.",
          placeholder: "pixelqa",
          pattern: "/^[A-Za-z0-9_\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_\\-]{1,200}",
          emptyError: "Enter universal pixel id.",
          formatError: "Enter a valid universal pixel id from the installation snippet.",
          identifies: true
        },
        {
          kind: "toggle",
          name: "enableCookieSyncing",
          label: "Allow cookie syncing",
          help: "Cookie syncing stays off unless you enable it. The tag still requires Marketing consent.",
          defaultValue: false
        }
      ],
      sampleValues: {
        advertiserId: "wordpressqa",
        pixelId: "pixelqa",
        enableCookieSyncing: false
      },
      cleanup: {
        cookies: ["TDID"]
      }
    },
    {
      key: "liveIntentTag",
      label: "LiveIntent",
      hint: "LiveConnect identity resolution and conversion events",
      category: "marketing",
      loadNote: "LiveIntent loads after an explicit Marketing opt-in. Withdrawal revokes permission and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "tagId",
          label: "Tag ID",
          help: "Copy the filename without .min.js from your LiveConnect tag. Confirm any account-specific TCF or GPP requirements with LiveIntent.",
          placeholder: "wordpress-qa",
          pattern: "/^[A-Za-z0-9_\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_\\-]{1,200}",
          emptyError: "Enter tag id.",
          formatError: "Enter a valid tag id from the installation snippet.",
          identifies: true
        }
      ],
      sampleValues: {
        tagId: "wordpress-qa"
      },
      cleanup: {
        cookies: [
          "_lc2_fpi",
          "_lc2_fpi_js",
          "_li_dcdm_c",
          "_li_ss",
          "lidids.*"
        ],
        localStorage: ["_li_duid", "_li_ss"]
      }
    },
    {
      key: "adrollPixel",
      label: "AdRoll",
      hint: "Retargeting audiences and conversion tracking",
      category: "marketing",
      loadNote: "AdRoll loads after an explicit Marketing opt-in. Withdrawal revokes permission and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "advertiserId",
          label: "Advertiser ID",
          help: "Copy the public advertiser id from your installation snippet. Do not enter a private API secret.",
          placeholder: "WORDPRESSQAADVERTISER",
          pattern: "/^[A-Za-z0-9_\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_\\-]{1,200}",
          emptyError: "Enter advertiser id.",
          formatError: "Enter a valid advertiser id from the installation snippet.",
          identifies: true
        },
        {
          kind: "text",
          name: "pixelId",
          label: "Pixel ID",
          help: "In Meta Events Manager, open Data sources and copy the 15 or 16 digit pixel ID.",
          placeholder: "WORDPRESSQAPIXEL",
          pattern: "/^[A-Za-z0-9_\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_\\-]{1,200}",
          emptyError: "Enter a pixel ID.",
          formatError: "A pixel ID is 15 or 16 digits, such as 123456789012345.",
          identifies: true
        }
      ],
      sampleValues: {
        advertiserId: "WORDPRESSQAADVERTISER",
        pixelId: "WORDPRESSQAPIXEL"
      },
      cleanup: {
        cookies: ["__adroll*", "__ar_v4"],
        localStorage: ["__adroll_consent_data"],
        sessionStorage: ["adroll_tpc", "adroll_flgs"]
      }
    },
    {
      key: "vector",
      label: "Vector",
      hint: "Visitor identification for advertising audiences",
      category: "marketing",
      loadNote: "Vector loads after an explicit Marketing opt-in. Withdrawal revokes permission and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "pixelId",
          label: "Pixel ID",
          help: "In Meta Events Manager, open Data sources and copy the 15 or 16 digit pixel ID.",
          placeholder: "wordpress-qa",
          pattern: "/^[A-Za-z0-9_\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_\\-]{1,200}",
          emptyError: "Enter a pixel ID.",
          formatError: "A pixel ID is 15 or 16 digits, such as 123456789012345.",
          identifies: true
        }
      ],
      sampleValues: {
        pixelId: "wordpress-qa"
      },
      cleanup: {
        cookies: ["vector_visitor_id", "_lc2_fpi", "_lc2_fpi_js", "_li_dcdm_c"],
        localStorage: ["vector_pixel_*", "_li_duid"],
        sessionStorage: ["vector_pixel_*"]
      }
    },
    {
      key: "rb2b",
      label: "RB2B",
      hint: "Website visitor identification for sales outreach",
      category: "marketing",
      loadNote: "RB2B loads after an explicit Marketing opt-in. Withdrawal revokes permission and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "accountKey",
          label: "Account key",
          help: "Authorize this site in RB2B, then copy the public account key from Script Setup.",
          placeholder: "wordpress-qa",
          pattern: "/^[A-Za-z0-9_\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_\\-]{1,200}",
          emptyError: "Enter account key.",
          formatError: "Enter a valid account key from the installation snippet.",
          identifies: true
        }
      ],
      sampleValues: {
        accountKey: "wordpress-qa"
      },
      cleanup: {
        cookies: ["_reb2*"],
        localStorage: ["_reb2*"]
      }
    },
    {
      key: "clay",
      label: "Clay",
      hint: "Website visitor company identification",
      category: "marketing",
      loadNote: "Clay loads after an explicit Marketing opt-in. Withdrawal revokes permission and reloads the page.",
      fields: [
        {
          kind: "text",
          name: "siteId",
          label: "Site ID",
          help: "Copy the public site id from your installation snippet. Do not enter a private API secret.",
          placeholder: "wordpress-qa",
          pattern: "/^[A-Za-z0-9_\\-]{1,200}$/D",
          htmlPattern: "[A-Za-z0-9_\\-]{1,200}",
          emptyError: "Enter site id.",
          formatError: "Enter a valid site id from the installation snippet.",
          identifies: true
        }
      ],
      sampleValues: {
        siteId: "wordpress-qa"
      },
      cleanup: {
        cookies: ["claydar_*", "__sn_tld_probe"],
        localStorage: ["claydar_*", "spotter_data"],
        sessionStorage: ["radar_sn_*", "spotter_data"]
      }
    }
  ];

  // node_modules/@inth/integrations/dist/vendors/email-and-sms/activecampaign.js
  var activeCampaignCoreSteps = [
    {
      ifUndefined: false,
      name: "prismGlobalObjectAlias",
      type: "setGlobal",
      value: "pgo"
    },
    {
      name: "pgo",
      properties: {
        l: runtimeTimestampValue
      },
      queue: {
        property: "q"
      },
      type: "defineStubFunction"
    },
    {
      args: [
        "setAccount",
        "{{accountId}}"
      ],
      global: "pgo",
      type: "callGlobal"
    },
    {
      args: [
        "setTrackByDefault",
        false
      ],
      global: "pgo",
      type: "callGlobal"
    }
  ];
  var activeCampaignBaseManifest = {
    ...vendorManifestContract,
    category: "{{category}}",
    onConsentDenied: [
      {
        args: [
          "setTrackByDefault",
          false
        ],
        global: "pgo",
        type: "callGlobal"
      }
    ],
    onConsentGranted: [
      {
        args: [
          "process",
          "allowTracking"
        ],
        global: "pgo",
        type: "callGlobal"
      }
    ],
    onLoadGranted: [
      {
        args: [
          "process",
          "allowTracking"
        ],
        global: "pgo",
        type: "callGlobal"
      }
    ],
    persistAfterConsentRevoked: true,
    vendor: "activecampaign",
    vendorDetails: {
      homepageUrl: "https://www.activecampaign.com/",
      legalName: "ActiveCampaign, LLC",
      name: "ActiveCampaign",
      privacyPolicyUrl: "https://www.activecampaign.com/legal/privacy-policy"
    }
  };
  var activeCampaignTrackingManifest = {
    ...activeCampaignBaseManifest,
    install: [
      ...activeCampaignCoreSteps,
      {
        async: true,
        src: "https://diffuser-cdn.app-us1.com/diffuser/diffuser.js",
        type: "loadScript"
      }
    ]
  };
  var activeCampaignEmailManifest = {
    ...activeCampaignBaseManifest,
    install: [
      ...activeCampaignCoreSteps,
      {
        args: [
          "setEmail",
          "{{email}}"
        ],
        global: "pgo",
        type: "callGlobal"
      },
      {
        async: true,
        src: "https://diffuser-cdn.app-us1.com/diffuser/diffuser.js",
        type: "loadScript"
      }
    ]
  };
  var activecampaign_resolveActiveCampaignTrackingManifest = function({ accountId, category = "marketing", email }) {
    const trimmedEmail = script_url_model_trimToUndefined(email);
    return resolve_manifest_getCompiledManifest(trimmedEmail ? activeCampaignEmailManifest : activeCampaignTrackingManifest, {
      accountId,
      category,
      email: trimmedEmail
    });
  };
  var activecampaign_activeCampaignTracking = function(options) {
    const category = options?.category ?? "marketing";
    const accountId = required_id_model_readId(options?.accountId);
    if (!accountId) return required_id_model_skipMissingId("activeCampaignTracking", "accountId", {
      category,
      manifest: activeCampaignTrackingManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(activecampaign_resolveActiveCampaignTrackingManifest({
      accountId,
      category,
      email: options.email
    })), options.scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/ads-and-pixels/adroll.js
  var ADROLL_METHODS = [
    "setProperties",
    "identify",
    "track"
  ];
  var adrollPixelManifest = {
    ...vendorManifestContract,
    category: "marketing",
    install: [
      {
        ifUndefined: false,
        name: "adroll_adv_id",
        type: "setGlobal",
        value: "{{advertiserId}}"
      },
      {
        ifUndefined: false,
        name: "adroll_pix_id",
        type: "setGlobal",
        value: "{{pixelId}}"
      },
      {
        ifUndefined: false,
        name: "adroll_version",
        type: "setGlobal",
        value: "2.0"
      },
      {
        ifUndefined: false,
        name: "__adroll_loaded",
        type: "setGlobal",
        value: true
      },
      {
        ifUndefined: true,
        name: "adroll",
        type: "setGlobal",
        value: []
      },
      {
        path: [
          "adroll",
          "f"
        ],
        type: "setGlobalPath",
        value: ADROLL_METHODS
      },
      {
        methods: ADROLL_METHODS,
        preserveExisting: true,
        queueFormat: "nameAndArgs",
        target: "adroll",
        type: "defineQueueMethods"
      },
      {
        args: [
          "pageView"
        ],
        global: "adroll",
        method: "track",
        type: "callGlobal"
      },
      {
        async: true,
        src: "https://s.adroll.com/j/{{advertiserPath}}/roundtrip.js",
        type: "loadScript"
      }
    ],
    persistAfterConsentRevoked: true,
    vendor: "adroll",
    vendorDetails: {
      homepageUrl: "https://www.adroll.com/",
      legalName: "NextRoll, Inc.",
      name: "AdRoll",
      privacyPolicyUrl: "https://www.nextroll.com/privacy"
    }
  };
  var adroll_resolveAdrollPixelManifest = function({ advertiserId, pixelId }) {
    return resolve_manifest_getCompiledManifest(adrollPixelManifest, {
      advertiserId,
      advertiserPath: encodeURIComponent(advertiserId),
      pixelId
    });
  };
  var adroll_adrollPixel = function(options) {
    const advertiserId = required_id_model_readId(options?.advertiserId);
    if (void 0 === advertiserId) return required_id_model_skipMissingId("adrollPixel", "advertiserId", {
      category: "marketing",
      manifest: adrollPixelManifest
    });
    const pixelId = required_id_model_readId(options.pixelId);
    if (void 0 === pixelId) return required_id_model_skipMissingId("adrollPixel", "pixelId", {
      category: "marketing",
      manifest: adrollPixelManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(adroll_resolveAdrollPixelManifest({
      advertiserId,
      pixelId
    })), options.scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/ads-and-pixels/amazon-ads.js
  var amazonAdsBootstrap = [
    {
      ifUndefined: true,
      name: "amzn",
      properties: {
        version: "0.0"
      },
      queue: {
        property: "q"
      },
      queueFormat: "timestampedArguments",
      type: "defineStubFunction"
    }
  ];
  var amazonAdsInitSteps = [
    {
      args: [
        "setRegion",
        "{{region}}"
      ],
      global: "amzn",
      type: "callGlobal"
    },
    {
      args: [
        "addTag",
        "{{tagId}}"
      ],
      global: "amzn",
      type: "callGlobal"
    }
  ];
  var amazonAdsBaseManifest = {
    ...vendorManifestContract,
    bootstrap: [
      ...amazonAdsBootstrap
    ],
    category: "marketing",
    install: [
      {
        async: true,
        src: "https://c.amazon-adsystem.com/aat/amzn.js",
        type: "loadScript"
      }
    ],
    persistAfterConsentRevoked: true,
    vendor: "amazon-ads",
    vendorDetails: {
      homepageUrl: "https://advertising.amazon.com/",
      legalName: "Amazon Advertising LLC",
      name: "Amazon Ads",
      privacyPolicyUrl: "https://www.amazon.com/gp/help/customer/display.html?nodeId=GX7NJQ4ZB8MHFRNJ"
    }
  };
  var amazonAdsTagManifest = {
    ...amazonAdsBaseManifest,
    onBeforeLoadGranted: [
      ...amazonAdsInitSteps,
      {
        args: [
          "trackEvent",
          "PageView",
          "{{pageViewAttributes}}"
        ],
        global: "amzn",
        type: "callGlobal"
      }
    ]
  };
  var amazonAdsNoPageViewManifest = {
    ...amazonAdsBaseManifest,
    onBeforeLoadGranted: [
      ...amazonAdsInitSteps
    ]
  };
  var amazon_ads_resolveAmazonAdsTagManifest = function({ pageViewAttributes = {}, region = "NA", tagId, trackPageView = true }) {
    return resolve_manifest_getCompiledManifest(trackPageView ? amazonAdsTagManifest : amazonAdsNoPageViewManifest, {
      pageViewAttributes,
      region,
      tagId
    });
  };
  var amazon_ads_withAcsHelper = function(base, options, countryCode) {
    let allowed = false;
    let disposed = false;
    let initialized = false;
    let helperElement;
    let onHelperLoad;
    const consentUrl = script_url_model_resolveScriptUrl(options.consentScriptUrl, "https://c.amazon-adsystem.com/aat/amzn-consent.js");
    const sendConsent = (permitted) => {
      if ("function" != typeof window.amznConsent) return;
      const payload = {
        countryCode,
        enableAdStorage: permitted,
        enableUserData: permitted
      };
      if (void 0 !== options.ipAddress) payload.ipAddress = options.ipAddress;
      if (void 0 !== options.gpp) payload.gpp = options.gpp;
      window.amznConsent(payload);
    };
    const initTag = () => {
      if (initialized || "function" != typeof window.amzn) return;
      window.amzn("setRegion", options.region ?? "NA");
      window.amzn("addTag", options.tagId);
      if (false !== options.trackPageView) window.amzn("trackEvent", "PageView", options.pageViewAttributes ?? {});
      initialized = true;
    };
    const ensureHelper = (info) => {
      if ("function" == typeof window.amznConsent) {
        sendConsent(allowed);
        if (allowed) initTag();
        return;
      }
      if (helperElement?.isConnected) return;
      const script = document.createElement("script");
      script.async = true;
      script.src = consentUrl;
      if (info.element?.nonce) script.nonce = info.element.nonce;
      const handleLoad = () => {
        if (disposed) return;
        sendConsent(allowed);
        if (allowed) initTag();
      };
      onHelperLoad = handleLoad;
      script.addEventListener("load", handleLoad, {
        once: true
      });
      helperElement = script;
      document.head.appendChild(script);
    };
    const { serverStart: _serverStart, ...rest } = base;
    return {
      ...rest,
      onBeforeLoad(info) {
        disposed = false;
        allowed = info.hasConsent;
        if (!window.amzn) {
          const pending = [];
          const queue = function() {
            pending.push([
              arguments,
              Date.now()
            ]);
          };
          queue.q = pending;
          queue.version = "0.0";
          window.amzn = queue;
        }
        if (allowed) ensureHelper(info);
      },
      onConsentChange(info) {
        allowed = info.hasConsent;
        if (allowed) ensureHelper(info);
        else sendConsent(false);
      },
      onDispose() {
        disposed = true;
        if (allowed) {
          allowed = false;
          sendConsent(false);
        }
        if (helperElement && onHelperLoad) helperElement.removeEventListener("load", onHelperLoad);
        onHelperLoad = void 0;
        helperElement?.remove();
        helperElement = void 0;
      }
    };
  };
  var reuseAcsAmazonAds = createScriptReuse();
  var amazon_ads_amazonAdsTag = function(options) {
    const tagId = required_id_model_readId(options?.tagId);
    if (!tagId) return required_id_model_skipMissingId("amazonAdsTag", "tagId", {
      category: "marketing",
      manifest: amazonAdsTagManifest
    });
    const buildBase = (config) => script_url_model_withScriptUrl(resolvedManifestToScript2(amazon_ads_resolveAmazonAdsTagManifest({
      pageViewAttributes: config.pageViewAttributes,
      region: config.region,
      tagId: config.tagId,
      trackPageView: config.trackPageView
    })), config.scriptUrl);
    const countryCode = script_url_model_trimToUndefined(options.countryCode)?.toUpperCase();
    if (!countryCode) return buildBase({
      ...options,
      tagId
    });
    return reuseAcsAmazonAds({
      ...options,
      countryCode,
      tagId
    }, (saved) => amazon_ads_withAcsHelper(buildBase(saved), saved, saved.countryCode));
  };

  // node_modules/@inth/integrations/dist/vendors/email-and-sms/attentive.js
  var attentiveTagManifest = {
    ...vendorManifestContract,
    category: "{{category}}",
    install: [
      {
        async: true,
        src: "https://cdn.attn.tv/{{sitePath}}/dtag.js",
        type: "loadScript"
      }
    ],
    persistAfterConsentRevoked: true,
    target: "body",
    vendor: "attentive",
    vendorDetails: {
      homepageUrl: "https://www.attentive.com/",
      legalName: "Attentive Mobile Inc.",
      name: "Attentive",
      privacyPolicyUrl: "https://www.attentive.com/legal/privacy"
    }
  };
  var attentive_resolveAttentiveTagManifest = function({ category = "marketing", siteSlug }) {
    return resolve_manifest_getCompiledManifest(attentiveTagManifest, {
      category,
      sitePath: encodeURIComponent(siteSlug)
    });
  };
  var attentive_attentiveTag = function(options) {
    const siteSlug = required_id_model_readId(options?.siteSlug);
    const skipped = {
      category: options?.category ?? "marketing",
      manifest: attentiveTagManifest
    };
    if (!siteSlug) return required_id_model_skipMissingId("attentiveTag", "siteSlug", skipped);
    if (!/^[\w-]+$/u.test(siteSlug)) return required_id_model_skipScript("attentiveTag: invalid siteSlug, use the single site slug from Attentive", skipped);
    return script_url_model_withScriptUrl(resolvedManifestToScript2(attentive_resolveAttentiveTagManifest({
      category: options.category,
      siteSlug
    })), options.scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/clay.js
  var clayManifest = {
    ...vendorManifestContract,
    category: "marketing",
    install: [
      {
        async: true,
        src: "https://static.claydar.com/init.v1.js?id={{siteParam}}",
        type: "loadScript"
      }
    ],
    onConsentDenied: [
      {
        queue: "Claydar",
        type: "pushToQueue",
        value: [
          "denyCookieConsent"
        ]
      },
      {
        global: "Claydar",
        method: "denyCookieConsent",
        type: "callGlobal"
      }
    ],
    onConsentGranted: [
      {
        queue: "Claydar",
        type: "pushToQueue",
        value: [
          "giveCookieConsent"
        ]
      },
      {
        global: "Claydar",
        method: "giveCookieConsent",
        type: "callGlobal"
      }
    ],
    onLoadDenied: [
      {
        queue: "Claydar",
        type: "pushToQueue",
        value: [
          "denyCookieConsent"
        ]
      },
      {
        global: "Claydar",
        method: "denyCookieConsent",
        type: "callGlobal"
      }
    ],
    onLoadGranted: [
      {
        queue: "Claydar",
        type: "pushToQueue",
        value: [
          "giveCookieConsent"
        ]
      },
      {
        global: "Claydar",
        method: "giveCookieConsent",
        type: "callGlobal"
      }
    ],
    persistAfterConsentRevoked: true,
    target: "body",
    vendor: "clay",
    vendorDetails: {
      homepageUrl: "https://www.clay.com/",
      legalName: "Clay Labs Inc.",
      name: "Clay",
      privacyPolicyUrl: "https://www.clay.com/privacy"
    }
  };
  var clay_resolveClayManifest = function({ siteId }) {
    return resolve_manifest_getCompiledManifest(clayManifest, {
      siteParam: encodeURIComponent(siteId)
    });
  };
  var clay_clay = function(options) {
    const siteId = "string" == typeof options?.siteId ? required_id_model_readId(options.siteId) : void 0;
    if (void 0 === siteId) return required_id_model_skipMissingId("clay", "siteId", {
      category: "marketing",
      manifest: clayManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(clay_resolveClayManifest({
      siteId
    })), options.scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/clearbit.js
  var clearbitManifest = {
    ...vendorManifestContract,
    category: "marketing",
    install: [
      {
        attributes: {
          referrerpolicy: "strict-origin-when-cross-origin"
        },
        src: "https://tag.clearbitscripts.com/v1/{{keyPath}}/tags.js",
        type: "loadScript"
      }
    ],
    vendor: "clearbit",
    vendorDetails: {
      homepageUrl: "https://clearbit.com/",
      legalName: "HubSpot, Inc.",
      name: "Clearbit",
      privacyPolicyUrl: "https://clearbit.com/privacy-policy"
    }
  };
  var clearbit_resolveClearbitManifest = function({ publishableKey }) {
    return resolve_manifest_getCompiledManifest(clearbitManifest, {
      keyPath: encodeURIComponent(publishableKey)
    });
  };
  var clearbit_clearbit = function(options) {
    const publishableKey = required_id_model_readId(options.publishableKey);
    if (void 0 === publishableKey) return required_id_model_skipMissingId("clearbit", "publishableKey", {
      category: "marketing",
      manifest: clearbitManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(clearbit_resolveClearbitManifest({
      publishableKey
    })), options.scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/tag-managers/cloudflare-zaraz.js
  init_types();
  var readyEvent = "zarazConsentAPIReady";
  var vendorId = "cloudflare-zaraz";
  var isConsentApi = (api) => "object" == typeof api && null !== api && "APIReady" in api && true === api.APIReady && "getAll" in api && "function" == typeof api.getAll && "set" in api && "function" == typeof api.set && "sendQueuedEvents" in api && "function" == typeof api.sendQueuedEvents;
  var getConsentApi = () => {
    if ("u" < typeof window || !("zaraz" in window)) return;
    const { zaraz } = window;
    if ("object" != typeof zaraz || null === zaraz || !("consent" in zaraz)) return;
    return isConsentApi(zaraz.consent) ? zaraz.consent : void 0;
  };
  var cloudflareZaraz = (options) => {
    const mappings = /* @__PURE__ */ new Map();
    for (const category of POLICY_CONSENT_CATEGORIES) for (const purpose of options.purposes[category] ?? []) {
      if (!purpose.trim() || purpose !== purpose.trim()) throw new Error("Zaraz purpose IDs must be non-empty and have no surrounding whitespace.");
      if (mappings.has(purpose)) throw new Error(`Zaraz purpose '${purpose}' is mapped more than once.`);
      mappings.set(purpose, category);
    }
    if (0 === mappings.size) throw new Error("Map at least one Zaraz purpose to an Inth category.");
    let latest;
    let listeningDocument;
    let initialized = false;
    const pendingReplay = /* @__PURE__ */ new Set();
    const synchronize = () => {
      const api = getConsentApi();
      if (!latest || !api) return false;
      const previous = api.getAll();
      const permissions = {};
      let changed = false;
      for (const purpose of Object.keys(previous)) {
        const category = mappings.get(purpose);
        const allowed = void 0 !== category && true === latest[category];
        Object.defineProperty(permissions, purpose, {
          enumerable: true,
          value: allowed
        });
        changed || (changed = previous[purpose] !== allowed);
        if (allowed && true !== previous[purpose]) pendingReplay.add(purpose);
      }
      for (const purpose of pendingReplay) if (true !== permissions[purpose]) pendingReplay.delete(purpose);
      if (false !== options.hideBuiltInModal && true === api.modal) api.modal = false;
      if (changed) api.set(permissions);
      if (pendingReplay.size > 0 && false !== options.sendQueuedEvents) api.sendQueuedEvents();
      pendingReplay.clear();
      return true;
    };
    const apply = () => {
      try {
        if (!synchronize()) return false;
      } catch (error) {
        if (!options.onError) throw error;
        options.onError(error);
        return false;
      }
      listeningDocument?.removeEventListener(readyEvent, apply);
      listeningDocument = void 0;
      if (!initialized) {
        initialized = true;
        options.onReady?.();
      }
      return true;
    };
    const update = (info) => {
      latest = vendor_consent_signalConsents(info);
      if ("u" < typeof document) return;
      let applied = false;
      try {
        applied = apply();
      } finally {
        if (!applied && !listeningDocument) {
          listeningDocument = document;
          document.addEventListener(readyEvent, apply);
        }
      }
    };
    return {
      alwaysLoad: true,
      callbackOnly: true,
      category: "necessary",
      consentCategories: [
        ...new Set(mappings.values())
      ],
      id: vendorId,
      onConsentChange: (info) => {
        if (info.hasConsent || info.vendor?.granted === false) update(info);
      },
      onDispose: () => {
        listeningDocument?.removeEventListener(readyEvent, apply);
        listeningDocument = void 0;
        latest = void 0;
        initialized = false;
        pendingReplay.clear();
      },
      onLoad: update,
      vendor: vendorId,
      vendorDetails: {
        homepageUrl: "https://developers.cloudflare.com/zaraz/",
        legalName: "Cloudflare, Inc.",
        name: "Cloudflare Zaraz",
        privacyPolicyUrl: "https://www.cloudflare.com/privacypolicy/"
      }
    };
  };

  // node_modules/@inth/integrations/dist/vendors/_shared/analytics-js.model.js
  var ANALYTICS_JS_QUEUE_METHODS = [
    "trackSubmit",
    "trackClick",
    "trackLink",
    "trackForm",
    "pageview",
    "identify",
    "reset",
    "group",
    "track",
    "ready",
    "alias",
    "debug",
    "page",
    "once",
    "off",
    "on",
    "addSourceMiddleware",
    "addIntegrationMiddleware",
    "setAnonymousId",
    "addDestinationMiddleware"
  ];

  // node_modules/@inth/integrations/dist/vendors/email-and-sms/customer-io.js
  var setupSteps = [
    {
      name: "cioanalytics",
      type: "setGlobal",
      value: []
    },
    {
      methods: [
        ...ANALYTICS_JS_QUEUE_METHODS
      ],
      preserveExisting: true,
      returnTarget: true,
      target: "cioanalytics",
      type: "defineQueueMethods"
    },
    {
      ifGlobalIsQueue: true,
      path: [
        "cioanalytics",
        "_writeKey"
      ],
      type: "setGlobalPath",
      value: "{{writeKey}}"
    },
    {
      ifGlobalIsQueue: true,
      path: [
        "cioanalytics",
        "_cdn"
      ],
      type: "setGlobalPath",
      value: "{{cdnUrl}}"
    },
    {
      ifGlobalIsQueue: true,
      path: [
        "cioanalytics",
        "_loadOptions"
      ],
      type: "setGlobalPath",
      value: "{{loadOptions}}"
    },
    {
      ifGlobalIsQueue: true,
      path: [
        "cioanalytics",
        "SNIPPET_VERSION"
      ],
      type: "setGlobalPath",
      value: "4.15.3"
    }
  ];
  var sendPage = [
    {
      global: "cioanalytics",
      method: "page",
      type: "callGlobal"
    }
  ];
  var customerIoManifest = {
    ...vendorManifestContract,
    category: "{{category}}",
    install: [
      {
        async: true,
        attributes: {
          "data-global-customerio-analytics-key": "cioanalytics"
        },
        src: "https://cdp.customer.io/v1/analytics-js/snippet/{{writeKeyPath}}/analytics.min.js",
        type: "loadScript"
      }
    ],
    onBeforeLoadGranted: setupSteps,
    onConsentDenied: [
      {
        global: "cioanalytics",
        method: "reset",
        type: "callGlobal"
      }
    ],
    onConsentGranted: sendPage,
    onLoadGranted: sendPage,
    persistAfterConsentRevoked: true,
    vendor: "customer-io",
    vendorDetails: {
      homepageUrl: "https://customer.io/",
      legalName: "Peaberry Software Inc.",
      name: "Customer.io",
      privacyPolicyUrl: "https://customer.io/legal/privacy-policy/"
    }
  };
  var customerIoEuManifest = {
    ...customerIoManifest,
    install: [
      {
        ...customerIoManifest.install[0],
        src: "https://cdp-eu.customer.io/v1/analytics-js/snippet/{{writeKeyPath}}/analytics.min.js"
      }
    ]
  };
  var regionHosts = {
    eu: "https://cdp-eu.customer.io",
    us: "https://cdp.customer.io"
  };
  var customer_io_resolveCustomerIoManifest = function({ category = "marketing", cdnOrigin, loadOptions, region = "us", writeKey }) {
    return resolve_manifest_getCompiledManifest("eu" === region ? customerIoEuManifest : customerIoManifest, {
      category,
      cdnUrl: cdnOrigin ?? regionHosts[region],
      loadOptions: {
        ...loadOptions,
        initialPageview: false
      },
      writeKey,
      writeKeyPath: encodeURIComponent(writeKey)
    });
  };
  var customer_io_readCdnOrigin = function(cdnUrl) {
    const value = script_url_model_trimToUndefined(cdnUrl);
    if (void 0 === value) return;
    let cdn;
    try {
      cdn = new URL(script_url_model_stripTrailingSlashes(value));
    } catch (error) {
      if (!(error instanceof TypeError)) throw error;
      throw new Error("customerIo: cdnUrl must be an HTTP(S) origin", {
        cause: error
      });
    }
    if (![
      "https:",
      "http:"
    ].includes(cdn.protocol) || cdn.username || cdn.password || "/" !== cdn.pathname || cdn.search || cdn.hash) throw new Error("customerIo: cdnUrl must be an HTTP(S) origin");
    return cdn.origin;
  };
  var customer_io_customerIo = function(options) {
    const writeKey = required_id_model_readId(options?.writeKey);
    if (!writeKey) return required_id_model_skipMissingId("customerIo", "writeKey", {
      category: options?.category ?? "marketing",
      manifest: customerIoManifest
    });
    const region = options.region ?? "us";
    if ("us" !== region && "eu" !== region) throw new Error("customerIo: region must be 'us' or 'eu'");
    const cdnOrigin = customer_io_readCdnOrigin(options.cdnUrl);
    const script = resolvedManifestToScript2(customer_io_resolveCustomerIoManifest({
      category: options.category,
      cdnOrigin,
      loadOptions: options.loadOptions,
      region,
      writeKey
    }));
    return script_url_model_withScriptUrl(script, script_url_model_trimToUndefined(options.scriptUrl) ?? (cdnOrigin && `${cdnOrigin}/v1/analytics-js/snippet/${encodeURIComponent(writeKey)}/analytics.min.js`));
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/default-com.js
  var vendorDetails = {
    homepageUrl: "https://www.default.com/",
    legalName: "Tomo HQ, Inc.",
    name: "Default",
    privacyPolicyUrl: "https://www.default.com/legal/privacy"
  };
  var defaultComPixelManifest = {
    ...vendorManifestContract,
    category: "{{category}}",
    install: [
      {
        ifUndefined: false,
        name: "__defaultPixel__",
        type: "setGlobal",
        value: "{{pixelConfig}}"
      },
      {
        async: true,
        src: "https://handshake.default.com/index.js",
        type: "loadScript"
      }
    ],
    persistAfterConsentRevoked: true,
    vendor: "default-com",
    vendorDetails
  };
  var defaultComFormsSdkManifest = {
    ...vendorManifestContract,
    category: "{{category}}",
    install: [
      {
        async: true,
        src: "https://handshake.default.com/sdk.js",
        type: "loadScript"
      }
    ],
    onLoadGranted: [
      {
        args: [
          "{{initOptions}}"
        ],
        global: "DefaultPixelSDK",
        method: "init",
        type: "callGlobal"
      }
    ],
    persistAfterConsentRevoked: true,
    vendor: "default-com",
    vendorDetails
  };
  var default_com_resolveDefaultComPixelManifest = function({ autoDisplayScheduler, category = "analytics", publicKey, schedulerOrigins }) {
    const pixelConfig = {
      key: publicKey
    };
    if (void 0 !== autoDisplayScheduler) pixelConfig.autoDisplayScheduler = autoDisplayScheduler;
    if (void 0 !== schedulerOrigins) pixelConfig.schedulerOrigins = schedulerOrigins;
    return resolve_manifest_getCompiledManifest(defaultComPixelManifest, {
      category,
      pixelConfig
    });
  };
  var default_com_defaultComPixel = function(options) {
    const category = options?.category ?? "analytics";
    const publicKey = required_id_model_readId(options?.publicKey);
    if (!publicKey) return required_id_model_skipMissingId("defaultComPixel", "publicKey", {
      category,
      manifest: defaultComPixelManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(default_com_resolveDefaultComPixelManifest({
      autoDisplayScheduler: options.autoDisplayScheduler,
      category: options.category,
      publicKey,
      schedulerOrigins: options.schedulerOrigins
    })), options.scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/tag-managers/google-tag-manager.js
  var googleTagManagerManifest = {
    ...vendorManifestContract,
    alwaysLoad: true,
    bootstrap: GTAG_BOOTSTRAP,
    category: "necessary",
    consentMapping: GOOGLE_CONSENT_MODE_V2_DEFAULT_MAPPING,
    consentSignal: "gtag",
    consentSignalTarget: "{{gtag}}",
    install: [
      {
        queue: "{{dataLayer}}",
        type: "pushToQueue",
        value: {
          event: "gtm.js",
          "gtm.start": runtimeTimestampValue
        }
      },
      {
        async: true,
        attributes: {
          "data-inth-layer": "{{dataLayer}}"
        },
        src: "https://www.googletagmanager.com/gtm.js?id={{id}}{{layerQuery}}",
        type: "loadScript"
      }
    ],
    onConsentChange: [
      {
        args: [
          "event",
          "{{updateEventName}}"
        ],
        global: "{{gtag}}",
        type: "callGlobal"
      }
    ],
    vendor: "google-tag-manager",
    vendorDetails: {
      homepageUrl: "https://marketingplatform.google.com/about/tag-manager/",
      legalName: "Google LLC",
      name: "Google Tag Manager",
      privacyPolicyUrl: "https://policies.google.com/privacy"
    }
  };
  var googleTagManagerAfterConsentManifest = {
    ...googleTagManagerManifest,
    alwaysLoad: void 0,
    category: {
      or: [
        "analytics",
        "marketing"
      ]
    },
    persistAfterConsentRevoked: true
  };
  var google_tag_manager_resolveGoogleTagManagerManifest = function({ id, dataLayer = "dataLayer", updateEventName, consentMapping, consentSignalDefaults, loadMode = "always", category }) {
    const loadModeManifest = "after-consent" === loadMode ? googleTagManagerAfterConsentManifest : googleTagManagerManifest;
    const manifest = void 0 === category ? loadModeManifest : {
      ...loadModeManifest,
      category
    };
    const custom = "dataLayer" !== dataLayer;
    return resolve_manifest_getCompiledManifest(google_consent_withOptionalConsentSignalDefaults(google_consent_withOptionalConsentMapping(manifest, consentMapping), consentSignalDefaults), {
      dataLayer,
      gtag: custom ? `${dataLayer}Gtag` : "gtag",
      id,
      layerQuery: custom ? `&l=${encodeURIComponent(dataLayer)}` : "",
      updateEventName: updateEventName ?? "consent-update"
    });
  };
  var google_tag_manager_googleTagManager = function(options) {
    const normalizedId = required_id_model_readId(options.id);
    if (void 0 === normalizedId) return required_id_model_skipMissingId("googleTagManager", "id", {
      category: options.category ?? structuredClone(("after-consent" === options.loadMode ? googleTagManagerAfterConsentManifest : googleTagManagerManifest).category),
      manifest: googleTagManagerManifest
    });
    return remote_options_withExplicitConsentCategories(resolvedManifestToScript2(google_tag_manager_resolveGoogleTagManagerManifest({
      ...options,
      id: normalizedId
    })), options.consentMapping);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/hightouch.js
  var HIGHTOUCH_QUEUE_METHODS = [
    ...ANALYTICS_JS_QUEUE_METHODS,
    "load"
  ];
  var hightouchManifest = {
    ...vendorManifestContract,
    bootstrap: [
      {
        ifUndefined: true,
        name: "htevents",
        type: "setGlobal",
        value: []
      },
      {
        methods: [
          ...HIGHTOUCH_QUEUE_METHODS
        ],
        target: "htevents",
        type: "defineQueueMethods"
      },
      {
        path: [
          "htevents",
          "_writeKey"
        ],
        type: "setGlobalPath",
        value: "{{writeKey}}"
      },
      {
        path: [
          "htevents",
          "_loadOptions"
        ],
        type: "setGlobalPath",
        value: "{{loadOptions}}"
      }
    ],
    category: "analytics",
    install: [
      {
        args: [
          "{{writeKey}}",
          "{{loadOptions}}"
        ],
        global: "htevents",
        method: "load",
        type: "callGlobal"
      },
      {
        global: "htevents",
        method: "page",
        type: "callGlobal"
      },
      {
        async: true,
        src: "https://cdn.hightouch-events.com/browser/release/v1-latest/events.min.js",
        type: "loadScript"
      }
    ],
    vendor: "hightouch",
    vendorDetails: {
      homepageUrl: "https://hightouch.com/",
      legalName: "Carry Technologies, Inc.",
      name: "Hightouch",
      privacyPolicyUrl: "https://hightouch.com/privacy-policy"
    }
  };
  var hightouch_normalizeApiHost = function(apiHost) {
    return script_url_model_trimToUndefined(apiHost);
  };
  var hightouch_resolveHightouchManifest = function({ writeKey, apiHost, trackPageView = true }) {
    const normalizedApiHost = hightouch_normalizeApiHost(apiHost);
    const loadOptions = void 0 === normalizedApiHost ? {} : {
      apiHost: normalizedApiHost
    };
    let manifest = hightouchManifest;
    if (!trackPageView) manifest = {
      ...hightouchManifest,
      install: hightouchManifest.install.filter((step) => !("callGlobal" === step.type && "htevents" === step.global && "page" === step.method))
    };
    return resolve_manifest_getCompiledManifest(manifest, {
      loadOptions,
      writeKey
    });
  };
  var hightouch_hightouch = function({ scriptUrl, ...options }) {
    const writeKey = required_id_model_readId(options.writeKey);
    if (void 0 === writeKey) return required_id_model_skipMissingId("hightouch", "writeKey", {
      category: "analytics",
      manifest: hightouchManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(hightouch_resolveHightouchManifest({
      ...options,
      writeKey
    })), scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/hubspot.js
  var PORTAL_ID_PATTERN = /^\d+$/u;
  var REGION_PATTERN = /^[a-z]{2}\d+$/u;
  var HUBSPOT_CONSENT_MAPPING = {
    analytics: [
      "analytics"
    ],
    functionality: [
      "functionality"
    ],
    marketing: [
      "advertisement"
    ]
  };
  var hubspotBootstrap = [
    {
      ifUndefined: false,
      name: "disableHubSpotCookieBanner",
      type: "setGlobal",
      value: true
    },
    {
      ifUndefined: true,
      name: "_hsp",
      type: "setGlobal",
      value: []
    },
    {
      ifUndefined: true,
      name: "_hsq",
      type: "setGlobal",
      value: []
    }
  ];
  var hubspotDisableChatSteps = [
    {
      ifUndefined: true,
      name: "hsConversationsSettings",
      type: "setGlobal",
      value: {
        loadImmediately: false
      }
    },
    {
      path: [
        "hsConversationsSettings",
        "loadImmediately"
      ],
      type: "setGlobalPath",
      value: false
    }
  ];
  var hubspotBaseManifest = {
    ...vendorManifestContract,
    bootstrap: [
      ...hubspotBootstrap
    ],
    category: "{{category}}",
    consentMapping: HUBSPOT_CONSENT_MAPPING,
    consentSignal: "hubspot",
    onConsentDenied: [
      {
        args: [
          [
            "revokeCookieConsent"
          ]
        ],
        global: "_hsp",
        method: "push",
        type: "callGlobal"
      }
    ],
    persistAfterConsentRevoked: true,
    vendor: "hubspot",
    vendorDetails: {
      homepageUrl: "https://www.hubspot.com/",
      legalName: "HubSpot, Inc.",
      name: "HubSpot",
      privacyPolicyUrl: "https://legal.hubspot.com/privacy-policy"
    }
  };
  var hubspotManifest = {
    ...hubspotBaseManifest,
    install: [
      ...hubspotDisableChatSteps,
      {
        async: true,
        attributes: {
          id: "hs-script-loader"
        },
        defer: true,
        src: "https://js.hs-scripts.com/{{portalId}}.js",
        type: "loadScript"
      }
    ]
  };
  var regionalManifests = {
    eu1: {
      ...hubspotBaseManifest,
      install: [
        ...hubspotDisableChatSteps,
        {
          async: true,
          attributes: {
            id: "hs-script-loader"
          },
          defer: true,
          src: "https://js-eu1.hs-scripts.com/{{portalId}}.js",
          type: "loadScript"
        }
      ]
    },
    na1: {
      ...hubspotBaseManifest,
      install: [
        ...hubspotDisableChatSteps,
        {
          async: true,
          attributes: {
            id: "hs-script-loader"
          },
          defer: true,
          src: "https://js-na1.hs-scripts.com/{{portalId}}.js",
          type: "loadScript"
        }
      ]
    },
    na2: {
      ...hubspotBaseManifest,
      install: [
        ...hubspotDisableChatSteps,
        {
          async: true,
          attributes: {
            id: "hs-script-loader"
          },
          defer: true,
          src: "https://js-na2.hs-scripts.com/{{portalId}}.js",
          type: "loadScript"
        }
      ]
    }
  };
  var isListedRegion = (region) => void 0 !== region && Object.hasOwn(regionalManifests, region);
  var hubspot_resolveHubSpotManifest = function({ category = "marketing", chat = false, consentMapping, portalId, region = "none" }) {
    const normalizedPortalId = portalId.replace(/^0+(?=\d)/u, "");
    const base = "none" === region ? hubspotManifest : regionalManifests[region];
    const loadStep = base.install.at(-1);
    const withChat = chat && loadStep ? {
      ...base,
      install: [
        loadStep
      ]
    } : base;
    const manifest = void 0 === consentMapping ? withChat : {
      ...withChat,
      consentMapping
    };
    return resolve_manifest_getCompiledManifest(manifest, {
      category,
      portalId: normalizedPortalId
    });
  };
  var hubspot_hubspot = function(options) {
    const category = options?.category ?? "marketing";
    const rawPortalId = required_id_model_readId(options?.portalId);
    if (void 0 === rawPortalId || !PORTAL_ID_PATTERN.test(rawPortalId)) return required_id_model_skipMissingId("hubspot", "portalId", {
      category,
      manifest: hubspotManifest
    });
    const portalId = rawPortalId.replace(/^0+(?=\d)/u, "");
    const chat = true === options.chat;
    const { region } = options;
    let scriptUrl = script_url_model_trimToUndefined(options.scriptUrl);
    if (void 0 === scriptUrl && void 0 !== region && !isListedRegion(region)) if (REGION_PATTERN.test(region)) scriptUrl = `https://js-${region}.hs-scripts.com/${portalId}.js`;
    else console.error("hubspot: invalid region. Using https://js.hs-scripts.com.");
    const base = remote_options_withExplicitConsentCategories(script_url_model_withScriptUrl(resolvedManifestToScript2(hubspot_resolveHubSpotManifest({
      category,
      chat,
      consentMapping: options.consentMapping,
      portalId,
      region: isListedRegion(region) ? region : "none"
    })), scriptUrl), options.consentMapping);
    const nonce = script_url_model_trimToUndefined(options.nonce);
    return nonce ? {
      ...base,
      nonce
    } : base;
  };

  // node_modules/@inth/integrations/dist/vendors/email-and-sms/insider.js
  var insiderManifest = {
    ...vendorManifestContract,
    bootstrap: [
      {
        name: "InsiderQueue",
        type: "setGlobal",
        value: []
      }
    ],
    category: "{{category}}",
    install: [
      {
        args: [
          {
            type: "user",
            value: "{{user}}"
          }
        ],
        global: "InsiderQueue",
        literalArgs: true,
        method: "push",
        type: "callGlobal"
      },
      {
        args: [
          "{{pageType}}"
        ],
        global: "InsiderQueue",
        literalArgs: true,
        method: "push",
        type: "callGlobal"
      },
      {
        args: [
          {
            type: "init"
          }
        ],
        global: "InsiderQueue",
        method: "push",
        type: "callGlobal"
      },
      {
        async: true,
        src: "https://{{partnerName}}.api.useinsider.com/ins.js?id={{partnerId}}",
        type: "loadScript"
      }
    ],
    onConsentDenied: [
      {
        args: [
          {
            type: "user",
            value: {
              gdpr_optin: false
            }
          }
        ],
        global: "InsiderQueue",
        method: "push",
        type: "callGlobal"
      },
      {
        args: [
          {
            type: "other"
          }
        ],
        global: "InsiderQueue",
        method: "push",
        type: "callGlobal"
      },
      {
        args: [
          {
            type: "init"
          }
        ],
        global: "InsiderQueue",
        method: "push",
        type: "callGlobal"
      }
    ],
    vendor: "insider",
    vendorDetails: {
      homepageUrl: "https://insiderone.com/",
      legalName: "Insider PTE LTD",
      name: "Insider One",
      privacyPolicyUrl: "https://insiderone.com/privacy-policy/"
    }
  };
  var insiderCurrencyManifest = {
    ...insiderManifest,
    install: [
      insiderManifest.install[0],
      {
        args: [
          {
            type: "currency",
            value: "{{currency}}"
          }
        ],
        global: "InsiderQueue",
        method: "push",
        type: "callGlobal"
      },
      ...insiderManifest.install.slice(1)
    ]
  };
  var PARTNER_NAME_PATTERN = "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
  var PARTNER_NAME_REGEXP = new RegExp(PARTNER_NAME_PATTERN, "u");
  var insider_resolveInsiderManifest = function({ partnerName, partnerId, category = "marketing", currency, pageType = {
    type: "other"
  }, user = {} }) {
    return compile_manifest_compileManifest(void 0 === currency ? insiderManifest : insiderCurrencyManifest, {
      category,
      currency,
      pageType,
      partnerId: encodeURIComponent(partnerId),
      partnerName,
      user: {
        ...user,
        gdpr_optin: true
      }
    });
  };
  var insider_insiderTag = function(options) {
    const category = options?.category ?? "marketing";
    const partnerName = required_id_model_readId(options?.partnerName)?.toLowerCase();
    if (void 0 === partnerName || !PARTNER_NAME_REGEXP.test(partnerName)) return required_id_model_skipMissingId("insiderTag", "partnerName", {
      category,
      manifest: insiderManifest
    });
    const partnerId = required_id_model_readId(options?.partnerId);
    if (void 0 === partnerId) return required_id_model_skipMissingId("insiderTag", "partnerId", {
      category,
      manifest: insiderManifest
    });
    const skipped = {
      category,
      manifest: insiderManifest
    };
    const { currency } = options;
    if (void 0 !== currency && ("string" != typeof currency || 0 === currency.trim().length)) return required_id_model_skipScript("insiderTag: currency must be a non-blank string", skipped);
    let user;
    try {
      user = JSON.parse(JSON.stringify(options.user ?? {}));
    } catch {
      return required_id_model_skipScript("insiderTag: user must be JSON-serializable", skipped);
    }
    return resolvedManifestToScript2(insider_resolveInsiderManifest({
      category,
      currency,
      pageType: options.pageType,
      partnerId,
      partnerName,
      user
    }));
  };

  // node_modules/@inth/integrations/dist/vendors/email-and-sms/klaviyo.js
  var klaviyoManifest = {
    ...vendorManifestContract,
    bootstrap: [
      {
        name: "klaviyo",
        queue: "_klOnsite",
        type: "defineQueueProxy"
      }
    ],
    category: "{{category}}",
    install: [
      {
        async: true,
        src: "https://static.klaviyo.com/onsite/js/{{publicApiKey}}/klaviyo.js",
        type: "loadScript"
      }
    ],
    vendor: "klaviyo",
    vendorDetails: {
      homepageUrl: "https://www.klaviyo.com/",
      legalName: "Klaviyo, Inc.",
      name: "Klaviyo",
      privacyPolicyUrl: "https://privacy.klaviyo.com/policies/?name=klaviyo-privacy-policy"
    }
  };
  var PUBLIC_API_KEY_PATTERN = /^[A-Za-z0-9]{6}$/u;
  var DEFAULT_CATEGORIES = {
    "forms-only": "marketing",
    full: {
      and: [
        "marketing",
        "analytics"
      ]
    }
  };
  var klaviyo_getPublicApiKeyProblem = function(key) {
    if (key.startsWith("pk_")) return "klaviyo: publicApiKey received a private API key. Use the six-character public API key from Settings > Account > API keys, and revoke the exposed private key";
    if (!PUBLIC_API_KEY_PATTERN.test(key)) return "klaviyo: publicApiKey must be the six-character public API key from Settings > Account > API keys";
  };
  var klaviyoFormsOnlyManifest = {
    ...klaviyoManifest,
    bootstrap: [
      {
        cookie: "__kla_off=true; path=/; SameSite=Lax",
        type: "setCookie"
      },
      ...klaviyoManifest.bootstrap
    ]
  };
  var klaviyo_resolveKlaviyoManifest = function({ publicApiKey, mode = "full", category = DEFAULT_CATEGORIES[mode] }) {
    return resolve_manifest_getCompiledManifest("forms-only" === mode ? klaviyoFormsOnlyManifest : klaviyoManifest, {
      category,
      publicApiKey
    });
  };
  var klaviyo_klaviyo = function(options) {
    const mode = options.mode ?? "full";
    if ("full" !== mode && "forms-only" !== mode) throw new Error("klaviyo: mode must be 'full' or 'forms-only'");
    const category = options.category ?? DEFAULT_CATEGORIES[mode];
    const publicApiKey = required_id_model_readId(options?.publicApiKey);
    if (void 0 === publicApiKey) return required_id_model_skipMissingId("klaviyo", "publicApiKey", {
      category,
      manifest: klaviyoManifest
    });
    const problem = klaviyo_getPublicApiKeyProblem(publicApiKey);
    if (void 0 !== problem) return required_id_model_skipScript(problem, {
      category,
      manifest: klaviyoManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(klaviyo_resolveKlaviyoManifest({
      category,
      mode,
      publicApiKey
    })), script_url_model_httpsScriptUrl("klaviyo", options.scriptUrl));
  };

  // node_modules/@inth/integrations/dist/vendors/ads-and-pixels/linkedin-insights.js
  var linkedinInsightsManifest = {
    ...vendorManifestContract,
    category: "marketing",
    install: [
      {
        ifUndefined: false,
        name: "_linkedin_partner_id",
        type: "setGlobal",
        value: "{{id}}"
      },
      {
        ifUndefined: true,
        name: "_linkedin_data_partner_ids",
        type: "setGlobal",
        value: []
      },
      {
        queue: "_linkedin_data_partner_ids",
        type: "pushToQueue",
        value: "{{id}}"
      },
      {
        ifUndefined: true,
        name: "lintrk",
        queue: {
          property: "q"
        },
        queueFormat: "array",
        type: "defineStubFunction"
      },
      {
        async: true,
        src: "{{scriptSrc}}",
        type: "loadScript"
      }
    ],
    vendor: "linkedin-insights",
    vendorDetails: {
      homepageUrl: "https://business.linkedin.com/advertise/ads/insight-tag",
      name: "LinkedIn Insight Tag",
      privacyPolicyUrl: "https://www.linkedin.com/legal/privacy-policy"
    }
  };
  var linkedin_insights_resolveLinkedinInsightsManifest = function({ id, scriptSrc }) {
    return resolve_manifest_getCompiledManifest(linkedinInsightsManifest, {
      id,
      scriptSrc: script_url_model_resolveScriptUrl(scriptSrc, "https://snap.licdn.com/li.lms-analytics/insight.min.js")
    });
  };
  var linkedin_insights_linkedinInsights = function(options) {
    const normalizedId = required_id_model_readId(options.id);
    if (void 0 === normalizedId) return required_id_model_skipMissingId("linkedinInsights", "id", {
      category: "marketing",
      manifest: linkedinInsightsManifest
    });
    return resolvedManifestToScript2(linkedin_insights_resolveLinkedinInsightsManifest({
      ...options,
      id: normalizedId
    }));
  };

  // node_modules/@inth/integrations/dist/vendors/ads-and-pixels/liveintent.js
  var liveIntentTagManifest = {
    ...vendorManifestContract,
    bootstrap: [
      {
        name: "liQ",
        type: "setGlobal",
        value: []
      }
    ],
    category: "marketing",
    install: [
      {
        async: true,
        attributes: {
          charset: "utf-8"
        },
        src: "https://b-code.liadm.com/{{tagPath}}.min.js",
        type: "loadScript"
      }
    ],
    persistAfterConsentRevoked: true,
    vendor: "liveintent",
    vendorDetails: {
      homepageUrl: "https://www.liveintent.com/",
      legalName: "LiveIntent, Inc.",
      name: "LiveIntent",
      privacyPolicyUrl: "https://www.liveintent.com/privacy-policy/"
    }
  };
  var liveintent_resolveLiveIntentTagManifest = function({ tagId, events = [] }) {
    const config = {
      tagPath: encodeURIComponent(tagId)
    };
    const eventSteps = events.map((event, index) => {
      const key = `event${index}`;
      config[key] = event;
      return {
        args: [
          `{{${key}}}`
        ],
        global: "liQ",
        method: "push",
        type: "callGlobal"
      };
    });
    return resolve_manifest_getCompiledManifest({
      ...liveIntentTagManifest,
      install: [
        ...eventSteps,
        ...liveIntentTagManifest.install
      ]
    }, config);
  };
  var liveintent_liveIntentTag = function(options) {
    const tagId = required_id_model_readId(options?.tagId);
    if (void 0 === tagId) return required_id_model_skipMissingId("liveIntentTag", "tagId", {
      category: "marketing",
      manifest: liveIntentTagManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(liveintent_resolveLiveIntentTagManifest({
      events: options.events,
      tagId
    })), options.scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/marketo.js
  var marketoManifest = {
    ...vendorManifestContract,
    category: "{{category}}",
    install: [
      {
        async: true,
        src: "https://munchkin.marketo.net/munchkin.js",
        type: "loadScript"
      }
    ],
    onLoadGranted: [
      {
        args: [
          "{{munchkinId}}",
          "{{initOptions}}"
        ],
        global: "Munchkin",
        method: "init",
        type: "callGlobal"
      }
    ],
    vendor: "marketo",
    vendorDetails: {
      homepageUrl: "https://business.adobe.com/products/marketo/adobe-marketo.html",
      legalName: "Adobe Inc.",
      name: "Marketo Munchkin",
      privacyPolicyUrl: "https://www.adobe.com/privacy/policy.html"
    }
  };
  var marketo_resolveMarketoMunchkinManifest = function({ category = "marketing", initOptions, munchkinId }) {
    return resolve_manifest_getCompiledManifest(marketoManifest, {
      category,
      initOptions: initOptions ?? {},
      munchkinId
    });
  };
  var marketo_marketoMunchkin = function(options) {
    const category = options?.category ?? "marketing";
    const munchkinId = required_id_model_readId(options?.munchkinId);
    if (void 0 === munchkinId) return required_id_model_skipMissingId("marketoMunchkin", "munchkinId", {
      category,
      manifest: marketoManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(marketo_resolveMarketoMunchkinManifest({
      category,
      initOptions: options.initOptions,
      munchkinId
    })), options.scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/_shared/build-queue-pixel-install.js
  var build_queue_pixel_install_buildQueuePixelInstall = function({ global, initArgs, trackStep, loadScript }) {
    const install = [
      {
        args: initArgs,
        global,
        type: "callGlobal"
      }
    ];
    if (void 0 !== trackStep) install.push({
      args: trackStep.args,
      global,
      type: "callGlobal"
    });
    install.push(loadScript);
    return install;
  };

  // node_modules/@inth/integrations/dist/vendors/ads-and-pixels/meta-pixel.js
  var metaPixelManifest = {
    ...vendorManifestContract,
    bootstrap: [
      {
        aliases: [
          "_fbq"
        ],
        dispatchProperty: "callMethod",
        ifUndefined: true,
        name: "fbq",
        properties: {
          loaded: true,
          version: "2.0"
        },
        queue: {
          property: "queue"
        },
        selfReferences: [
          "push"
        ],
        type: "defineStubFunction"
      }
    ],
    category: "marketing",
    install: [
      {
        args: [
          "consent",
          "grant"
        ],
        global: "fbq",
        type: "callGlobal"
      },
      {
        args: [
          "init",
          "{{pixelId}}"
        ],
        global: "fbq",
        type: "callGlobal"
      },
      {
        args: [
          "track",
          "PageView"
        ],
        global: "fbq",
        type: "callGlobal"
      },
      {
        async: true,
        src: "{{scriptSrc}}",
        type: "loadScript"
      }
    ],
    onConsentDenied: [
      {
        args: [
          "consent",
          "revoke"
        ],
        global: "fbq",
        type: "callGlobal"
      }
    ],
    onConsentGranted: [
      {
        args: [
          "consent",
          "grant"
        ],
        global: "fbq",
        type: "callGlobal"
      }
    ],
    persistAfterConsentRevoked: true,
    vendor: "meta-pixel",
    vendorDetails: {
      homepageUrl: "https://www.facebook.com/business/tools/meta-pixel",
      name: "Meta Pixel",
      privacyPolicyUrl: "https://www.facebook.com/privacy/policy/"
    }
  };
  var meta_pixel_getMetaPixelDataProcessingArgs = function({ options, country, state }) {
    const args = [
      "dataProcessingOptions",
      options
    ];
    if (void 0 !== country || void 0 !== state) args.push(country ?? 0, state ?? 0);
    return args;
  };
  var meta_pixel_getMetaPixelPageViewStep = function(trackPageView) {
    if (trackPageView) return {
      args: [
        "track",
        "PageView"
      ]
    };
  };
  var meta_pixel_buildMetaPixelInstall = function({ hasInitOptions, trackPageView, dataProcessingOptions }) {
    const initArgs = [
      "init",
      "{{pixelId}}"
    ];
    if (hasInitOptions) initArgs.push("{{initOptions}}");
    const install = build_queue_pixel_install_buildQueuePixelInstall({
      global: "fbq",
      initArgs,
      loadScript: {
        async: true,
        src: "{{scriptSrc}}",
        type: "loadScript"
      },
      trackStep: meta_pixel_getMetaPixelPageViewStep(trackPageView)
    });
    if (void 0 !== dataProcessingOptions) install.unshift({
      args: meta_pixel_getMetaPixelDataProcessingArgs(dataProcessingOptions),
      global: "fbq",
      type: "callGlobal"
    });
    install.unshift({
      args: [
        "consent",
        "grant"
      ],
      global: "fbq",
      type: "callGlobal"
    });
    return install;
  };
  var meta_pixel_resolveMetaPixelManifest = function({ pixelId, initOptions, trackPageView = true, dataProcessingOptions, scriptSrc }) {
    const install = meta_pixel_buildMetaPixelInstall({
      dataProcessingOptions,
      hasInitOptions: void 0 !== initOptions,
      trackPageView
    });
    const manifest = {
      ...metaPixelManifest,
      install
    };
    return resolve_manifest_getCompiledManifest(manifest, {
      initOptions,
      pixelId,
      scriptSrc: script_url_model_resolveScriptUrl(scriptSrc, "https://connect.facebook.net/en_US/fbevents.js")
    });
  };
  var meta_pixel_metaPixel = function(options) {
    const normalizedPixelId = required_id_model_readId(options.pixelId);
    if (void 0 === normalizedPixelId) return required_id_model_skipMissingId("metaPixel", "pixelId", {
      category: "marketing",
      manifest: metaPixelManifest
    });
    return resolvedManifestToScript2(meta_pixel_resolveMetaPixelManifest({
      ...options,
      pixelId: normalizedPixelId
    }));
  };

  // node_modules/@inth/integrations/dist/vendors/ads-and-pixels/microsoft-uet.js
  var microsoftUetManifest = {
    ...vendorManifestContract,
    afterLoad: [
      {
        args: [
          {
            enableAutoSpaTracking: true,
            ti: "{{id}}"
          }
        ],
        assignTo: "uetq",
        constructor: "UET",
        copyAssignedValueToArgProperty: "q",
        type: "constructGlobal"
      },
      {
        args: [
          "pageLoad"
        ],
        global: "uetq",
        method: "push",
        type: "callGlobal"
      }
    ],
    alwaysLoad: true,
    bootstrap: [
      {
        ifUndefined: true,
        name: "uetq",
        type: "setGlobal",
        value: []
      }
    ],
    category: "marketing",
    install: [
      {
        async: true,
        src: "https://bat.bing.com/bat.js",
        type: "loadScript"
      }
    ],
    onBeforeLoadDenied: [
      {
        args: [
          "consent",
          "default",
          {
            ad_storage: "denied"
          }
        ],
        global: "uetq",
        method: "push",
        type: "callGlobal"
      }
    ],
    onBeforeLoadGranted: [
      {
        args: [
          "consent",
          "default",
          {
            ad_storage: "granted"
          }
        ],
        global: "uetq",
        method: "push",
        type: "callGlobal"
      }
    ],
    onConsentDenied: [
      {
        args: [
          "consent",
          "update",
          {
            ad_storage: "denied"
          }
        ],
        global: "uetq",
        method: "push",
        type: "callGlobal"
      }
    ],
    onConsentGranted: [
      {
        args: [
          "consent",
          "update",
          {
            ad_storage: "granted"
          }
        ],
        global: "uetq",
        method: "push",
        type: "callGlobal"
      }
    ],
    persistAfterConsentRevoked: true,
    vendor: "microsoft-uet",
    vendorDetails: {
      homepageUrl: "https://ads.microsoft.com/",
      legalName: "Microsoft Corporation",
      name: "Microsoft Advertising",
      privacyPolicyUrl: "https://www.microsoft.com/privacy/privacystatement"
    }
  };
  var microsoft_uet_resolveMicrosoftUetManifest = function({ id }) {
    return resolve_manifest_getCompiledManifest(microsoftUetManifest, {
      id
    });
  };
  var microsoft_uet_microsoftUet = function({ id, scriptSrc }) {
    const normalizedId = required_id_model_readId(id);
    if (void 0 === normalizedId) return required_id_model_skipMissingId("microsoftUet", "id", {
      category: "marketing",
      manifest: microsoftUetManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(microsoft_uet_resolveMicrosoftUetManifest({
      id: normalizedId
    })), scriptSrc);
  };

  // node_modules/@inth/integrations/dist/vendors/ads-and-pixels/openai-pixel.js
  var openaiPixelManifest = {
    ...vendorManifestContract,
    bootstrap: [
      {
        ifUndefined: true,
        name: "oaiq",
        queue: {
          property: "q"
        },
        type: "defineStubFunction"
      },
      {
        args: [
          "consent",
          false
        ],
        global: "oaiq",
        type: "callGlobal"
      }
    ],
    category: "marketing",
    install: [
      {
        args: [
          "init",
          "{{initOptions}}"
        ],
        global: "oaiq",
        type: "callGlobal"
      },
      {
        async: true,
        src: "https://bzrcdn.openai.com/sdk/oaiq.min.js",
        type: "loadScript"
      }
    ],
    onBeforeLoadGranted: [
      {
        args: [
          "consent",
          true
        ],
        global: "oaiq",
        type: "callGlobal"
      }
    ],
    onConsentDenied: [
      {
        args: [
          "consent",
          false
        ],
        global: "oaiq",
        type: "callGlobal"
      }
    ],
    onConsentGranted: [
      {
        args: [
          "consent",
          true
        ],
        global: "oaiq",
        type: "callGlobal"
      }
    ],
    persistAfterConsentRevoked: true,
    vendor: "openai-pixel",
    vendorDetails: {
      homepageUrl: "https://developers.openai.com/ads",
      name: "OpenAI Pixel",
      privacyPolicyUrl: "https://openai.com/policies/privacy-policy/"
    }
  };
  var openai_pixel_resolveOpenaiPixelManifest = function({ pixelId, debug = false, user }) {
    const initOptions = {
      debug,
      pixelId
    };
    if (void 0 !== user) initOptions.user = user;
    return resolve_manifest_getCompiledManifest(openaiPixelManifest, {
      initOptions
    });
  };
  var openai_pixel_openaiPixel = function({ pixelId, debug = false, user, scriptSrc }) {
    const normalizedPixelId = required_id_model_readId(pixelId);
    if (void 0 === normalizedPixelId) return required_id_model_skipMissingId("openaiPixel", "pixelId", {
      category: "marketing",
      manifest: openaiPixelManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(openai_pixel_resolveOpenaiPixelManifest({
      debug,
      pixelId: normalizedPixelId,
      user
    })), scriptSrc);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/oracle-eloqua.js
  var eloquaBaseManifest = {
    ...vendorManifestContract,
    category: "{{category}}",
    onConsentDenied: [
      {
        args: [
          [
            "elqOptOut"
          ]
        ],
        global: "_elqQ",
        method: "push",
        type: "callGlobal"
      }
    ],
    onConsentGranted: [
      {
        args: [
          [
            "elqOptIn"
          ]
        ],
        global: "_elqQ",
        method: "push",
        type: "callGlobal"
      },
      {
        args: [
          [
            "elqTrackPageView"
          ]
        ],
        global: "_elqQ",
        method: "push",
        type: "callGlobal"
      }
    ],
    onLoadGranted: [
      {
        args: [
          [
            "elqOptIn"
          ]
        ],
        global: "_elqQ",
        method: "push",
        type: "callGlobal"
      },
      {
        args: [
          [
            "elqTrackPageView"
          ]
        ],
        global: "_elqQ",
        method: "push",
        type: "callGlobal"
      }
    ],
    persistAfterConsentRevoked: true,
    vendor: "oracle-eloqua",
    vendorDetails: {
      homepageUrl: "https://www.oracle.com/cx/marketing/automation/",
      legalName: "Oracle Corporation",
      name: "Oracle Eloqua",
      privacyPolicyUrl: "https://www.oracle.com/legal/privacy/"
    }
  };
  var eloquaTrackingManifest = {
    ...eloquaBaseManifest,
    install: [
      {
        ifUndefined: true,
        name: "_elqQ",
        type: "setGlobal",
        value: []
      },
      {
        queue: "_elqQ",
        type: "pushToQueue",
        value: [
          "elqSetSiteId",
          "{{siteId}}"
        ]
      },
      {
        async: true,
        src: "https://img.en25.com/i/elqCfg.min.js",
        type: "loadScript"
      }
    ]
  };
  var eloquaFirstPartyManifest = {
    ...eloquaBaseManifest,
    install: [
      {
        ifUndefined: true,
        name: "_elqQ",
        type: "setGlobal",
        value: []
      },
      {
        queue: "_elqQ",
        type: "pushToQueue",
        value: [
          "elqSetSiteId",
          "{{siteId}}"
        ]
      },
      {
        queue: "_elqQ",
        type: "pushToQueue",
        value: [
          "elqUseFirstPartyCookie",
          "{{firstPartyCookieDomain}}"
        ]
      },
      {
        async: true,
        src: "https://img.en25.com/i/elqCfg.min.js",
        type: "loadScript"
      }
    ]
  };
  var oracle_eloqua_resolveEloquaTrackingManifest = function({ category = "marketing", firstPartyCookieDomain, siteId }) {
    const domain = script_url_model_trimToUndefined(firstPartyCookieDomain);
    return resolve_manifest_getCompiledManifest(domain ? eloquaFirstPartyManifest : eloquaTrackingManifest, {
      category,
      firstPartyCookieDomain: domain,
      siteId
    });
  };
  var oracle_eloqua_eloquaTracking = function(options) {
    const category = options?.category ?? "marketing";
    const siteId = required_id_model_readId(options?.siteId);
    if (!siteId) return required_id_model_skipMissingId("eloquaTracking", "siteId", {
      category,
      manifest: eloquaTrackingManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(oracle_eloqua_resolveEloquaTrackingManifest({
      category,
      firstPartyCookieDomain: options.firstPartyCookieDomain,
      siteId
    })), options.scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/ads-and-pixels/pinterest-tag.js
  var pinterestTagManifest = {
    ...vendorManifestContract,
    bootstrap: [
      {
        ifUndefined: true,
        name: "pintrk",
        properties: {
          version: "3.0"
        },
        queue: {
          property: "queue"
        },
        queueFormat: "array",
        type: "defineStubFunction"
      }
    ],
    category: "marketing",
    install: [
      {
        args: [
          "load",
          "{{tagId}}"
        ],
        global: "pintrk",
        type: "callGlobal"
      },
      {
        args: [
          "setconsent",
          true
        ],
        global: "pintrk",
        type: "callGlobal"
      },
      {
        args: [
          "page"
        ],
        global: "pintrk",
        type: "callGlobal"
      },
      {
        async: true,
        src: "https://s.pinimg.com/ct/core.js",
        type: "loadScript"
      }
    ],
    onConsentDenied: [
      {
        args: [
          "setconsent",
          false
        ],
        global: "pintrk",
        type: "callGlobal"
      }
    ],
    onConsentGranted: [
      {
        args: [
          "setconsent",
          true
        ],
        global: "pintrk",
        type: "callGlobal"
      }
    ],
    persistAfterConsentRevoked: true,
    vendor: "pinterest-tag",
    vendorDetails: {
      homepageUrl: "https://business.pinterest.com/",
      name: "Pinterest Tag",
      privacyPolicyUrl: "https://policy.pinterest.com/en/privacy-policy"
    }
  };
  var pinterest_tag_resolvePinterestTagManifest = function({ tagId, loadOptions, trackPageVisit = true }) {
    const loadArgs = [
      "load",
      "{{tagId}}"
    ];
    if (void 0 !== loadOptions) loadArgs.push("{{loadOptions}}");
    const install = [
      {
        args: loadArgs,
        global: "pintrk",
        type: "callGlobal"
      },
      {
        args: [
          "setconsent",
          true
        ],
        global: "pintrk",
        type: "callGlobal"
      }
    ];
    if (trackPageVisit) install.push({
      args: [
        "page"
      ],
      global: "pintrk",
      type: "callGlobal"
    });
    install.push({
      async: true,
      src: "https://s.pinimg.com/ct/core.js",
      type: "loadScript"
    });
    const manifest = {
      ...pinterestTagManifest,
      install
    };
    return resolve_manifest_getCompiledManifest(manifest, {
      loadOptions,
      tagId
    });
  };
  var pinterest_tag_pinterestTag = function({ scriptUrl, ...options }) {
    const normalizedTagId = required_id_model_readId(options.tagId);
    if (void 0 === normalizedTagId) return required_id_model_skipMissingId("pinterestTag", "tagId", {
      category: "marketing",
      manifest: pinterestTagManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(pinterest_tag_resolvePinterestTagManifest({
      ...options,
      tagId: normalizedTagId
    })), scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/rb2b.js
  var rb2bManifest = {
    ...vendorManifestContract,
    category: "marketing",
    install: [
      {
        async: true,
        src: "https://ddwl4m2hdecbv.cloudfront.net/b/{{keyPath}}/{{keyPath}}.js.gz",
        type: "loadScript"
      }
    ],
    persistAfterConsentRevoked: true,
    vendor: "rb2b",
    vendorDetails: {
      homepageUrl: "https://www.rb2b.com/",
      legalName: "GetEmails, LLC",
      name: "RB2B",
      privacyPolicyUrl: "https://www.rb2b.com/privacy-policy"
    }
  };
  var supportedScriptPrefixes = [
    "https://ddwl4m2hdecbv.cloudfront.net/b/",
    "https://s3-us-west-2.amazonaws.com/b2bjsstore/b/",
    "https://b2bjsstore.s3.us-west-2.amazonaws.com/b/"
  ];
  var rb2b_isSupportedScriptUrl = function(scriptUrl, accountKey) {
    try {
      const normalized = new URL(scriptUrl);
      const prefix = supportedScriptPrefixes.find((supportedPrefix) => normalized.href.startsWith(supportedPrefix));
      if (void 0 === prefix) return false;
      const accountPath = normalized.pathname.slice(new URL(prefix).pathname.length);
      const segmentEnd = accountPath.indexOf("/");
      return segmentEnd > 0 && !accountPath.endsWith("/") && decodeURIComponent(accountPath.slice(0, segmentEnd)) === accountKey;
    } catch {
      return false;
    }
  };
  var rb2b_resolveRb2bManifest = function({ accountKey }) {
    return resolve_manifest_getCompiledManifest(rb2bManifest, {
      keyPath: encodeURIComponent(accountKey)
    });
  };
  var rb2b_rb2b = function(options) {
    const accountKey = required_id_model_readId("string" == typeof options?.accountKey ? options.accountKey : void 0);
    if (void 0 === accountKey) return required_id_model_skipMissingId("rb2b", "accountKey", {
      category: "marketing",
      manifest: rb2bManifest
    });
    const scriptUrl = script_url_model_trimToUndefined(options.scriptUrl);
    const script = resolvedManifestToScript2(rb2b_resolveRb2bManifest({
      accountKey
    }));
    if (!rb2b_isSupportedScriptUrl(scriptUrl ?? script.src ?? "", accountKey)) return required_id_model_skipScript("rb2b: scriptUrl must use a supported HTTPS CloudFront or S3 prefix and /b/<accountKey>/<filename> path", {
      category: "marketing",
      manifest: rb2bManifest
    });
    return script_url_model_withScriptUrl(script, scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/ads-and-pixels/reddit-pixel.js
  var redditPixelManifest = {
    ...vendorManifestContract,
    bootstrap: [
      {
        dispatchProperty: "sendEvent",
        ifUndefined: true,
        name: "rdt",
        queue: {
          property: "callQueue"
        },
        queueFormat: "array",
        type: "defineStubFunction"
      }
    ],
    category: "marketing",
    install: [
      {
        args: [
          "init",
          "{{pixelId}}"
        ],
        global: "rdt",
        type: "callGlobal"
      },
      {
        args: [
          "track",
          "PageVisit"
        ],
        global: "rdt",
        type: "callGlobal"
      },
      {
        async: true,
        src: "https://www.redditstatic.com/ads/pixel.js",
        type: "loadScript"
      }
    ],
    onConsentDenied: [
      {
        args: [
          "disableFirstPartyCookies"
        ],
        global: "rdt",
        type: "callGlobal"
      }
    ],
    onConsentGranted: [
      {
        args: [
          "enableFirstPartyCookies"
        ],
        global: "rdt",
        type: "callGlobal"
      }
    ],
    persistAfterConsentRevoked: true,
    vendor: "reddit-pixel",
    vendorDetails: {
      homepageUrl: "https://www.business.reddit.com/",
      name: "Reddit Pixel",
      privacyPolicyUrl: "https://www.reddit.com/policies/privacy-policy"
    }
  };
  var reddit_pixel_getRedditPixelInitOptions = function({ initOptions, disableFirstPartyCookies }) {
    if (void 0 === disableFirstPartyCookies || false === disableFirstPartyCookies && initOptions?.disableFirstPartyCookies === void 0) return initOptions;
    return {
      ...initOptions,
      disableFirstPartyCookies
    };
  };
  var reddit_pixel_resolveRedditPixelManifest = function({ pixelId, trackPageVisit = true, initOptions, disableFirstPartyCookies }) {
    let trackStep;
    if (trackPageVisit) trackStep = {
      args: [
        "track",
        "PageVisit"
      ]
    };
    const resolvedInitOptions = reddit_pixel_getRedditPixelInitOptions({
      disableFirstPartyCookies,
      initOptions
    });
    const initArgs = [
      "init",
      "{{pixelId}}"
    ];
    if (void 0 !== resolvedInitOptions) initArgs.push("{{initOptions}}");
    const install = build_queue_pixel_install_buildQueuePixelInstall({
      global: "rdt",
      initArgs,
      loadScript: {
        async: true,
        src: "https://www.redditstatic.com/ads/pixel.js",
        type: "loadScript"
      },
      trackStep
    });
    const manifest = {
      ...redditPixelManifest,
      install
    };
    return resolve_manifest_getCompiledManifest(manifest, {
      initOptions: resolvedInitOptions,
      pixelId
    });
  };
  var reddit_pixel_redditPixel = function({ scriptUrl, ...options }) {
    const normalizedPixelId = required_id_model_readId(options.pixelId);
    if (void 0 === normalizedPixelId) return required_id_model_skipMissingId("redditPixel", "pixelId", {
      category: "marketing",
      manifest: redditPixelManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(reddit_pixel_resolveRedditPixelManifest({
      ...options,
      pixelId: normalizedPixelId
    })), scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/_shared/hostname.js
  var LABEL_PATTERN = /^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/u;
  var MAX_HOSTNAME_LENGTH = 253;
  var hostname_isHostname = function(value) {
    if (value.length > MAX_HOSTNAME_LENGTH) return false;
    const labels = value.split(".");
    const topLevel = labels.at(-1) ?? "";
    return labels.length >= 2 && labels.every((label) => LABEL_PATTERN.test(label)) && !/^\d+$/u.test(topLevel);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/rudderstack.js
  var RUDDERSTACK_QUEUE_METHODS = [
    "setDefaultInstanceKey",
    "load",
    "ready",
    "page",
    "track",
    "identify",
    "alias",
    "group",
    "reset",
    "setAnonymousId",
    "startSession",
    "endSession",
    "consent",
    "addCustomIntegration"
  ];
  var rudderstackManifest = {
    ...vendorManifestContract,
    bootstrap: [
      {
        ifUndefined: true,
        name: "rudderanalytics",
        type: "setGlobal",
        value: []
      },
      {
        name: "RudderSnippetVersion",
        type: "setGlobal",
        value: "3.0.32"
      },
      {
        name: "rudderAnalyticsBuildType",
        type: "setGlobal",
        value: "modern"
      },
      {
        path: [
          "rudderanalytics",
          "snippetExecuted"
        ],
        type: "setGlobalPath",
        value: true
      },
      {
        methods: [
          ...RUDDERSTACK_QUEUE_METHODS
        ],
        target: "rudderanalytics",
        type: "defineQueueMethods"
      }
    ],
    category: "analytics",
    install: [
      {
        args: [
          "{{writeKey}}",
          "{{dataPlaneUrl}}",
          "{{loadOptions}}"
        ],
        global: "rudderanalytics",
        method: "load",
        type: "callGlobal"
      },
      {
        global: "rudderanalytics",
        method: "page",
        type: "callGlobal"
      },
      {
        async: true,
        attributes: {
          "data-loader": "RS_JS_SDK",
          "data-rsa-write-key": "{{writeKey}}"
        },
        src: "https://cdn.rudderlabs.com/v3/modern/rsa.min.js",
        type: "loadScript"
      }
    ],
    vendor: "rudderstack",
    vendorDetails: {
      homepageUrl: "https://www.rudderstack.com/",
      legalName: "RudderStack, Inc.",
      name: "RudderStack",
      privacyPolicyUrl: "https://www.rudderstack.com/privacy-policy/"
    }
  };
  var skippedRudderstackScript = {
    category: "analytics",
    manifest: rudderstackManifest
  };
  var rudderstack_isJsonObjectValue = function(value) {
    return "object" == typeof value && null !== value && !Array.isArray(value);
  };
  var rudderstack_validateConsentMapping = function(consentManagement) {
    const normalized = {};
    for (const [category, ids] of Object.entries(consentManagement.mapping)) {
      if (!Array.isArray(ids)) throw new Error(`rudderstack: consentManagement.mapping.${category} must be an array of consent IDs`);
      const trimmed = ids.map((id) => {
        if ("string" == typeof id) return id.trim();
        return "";
      }).filter((id) => id.length > 0);
      if (0 === trimmed.length) throw new Error(`rudderstack: consentManagement.mapping.${category} is declared but contains no valid consent IDs`);
      normalized[category] = trimmed;
    }
    if (0 === Object.keys(normalized).length) throw new Error("rudderstack: consentManagement.mapping must map at least one Inth category to a non-empty list of RudderStack consent IDs");
    return normalized;
  };
  var rudderstack_buildPreConsentLoadOptions = function(loadOptions) {
    let userConsentManagement = {};
    if (rudderstack_isJsonObjectValue(loadOptions.consentManagement)) userConsentManagement = loadOptions.consentManagement;
    let userPreConsent = {};
    if (rudderstack_isJsonObjectValue(loadOptions.preConsent)) userPreConsent = loadOptions.preConsent;
    let storage = {
      strategy: "none"
    };
    if (rudderstack_isJsonObjectValue(userPreConsent.storage)) storage = userPreConsent.storage;
    return {
      ...loadOptions,
      preConsent: {
        ...userPreConsent,
        enabled: true,
        events: {
          delivery: "buffer"
        },
        storage
      },
      consentManagement: {
        ...userConsentManagement,
        enabled: true,
        provider: "custom"
      }
    };
  };
  var rudderstack_resolveRudderstackManifest = function({ writeKey, dataPlaneUrl, dataPlaneHost, consentManagement, loadOptions = {}, trackPageView = true }) {
    let manifest = rudderstackManifest;
    let resolvedLoadOptions = loadOptions;
    if (consentManagement) {
      const consentMapping = rudderstack_validateConsentMapping(consentManagement);
      manifest = {
        ...manifest,
        alwaysLoad: true,
        consentMapping,
        consentSignal: "rudderstack",
        consentSignalTarget: "rudderanalytics",
        persistAfterConsentRevoked: true
      };
      resolvedLoadOptions = rudderstack_buildPreConsentLoadOptions(loadOptions);
    }
    if (!trackPageView) manifest = {
      ...manifest,
      install: manifest.install.filter((step) => !("callGlobal" === step.type && "rudderanalytics" === step.global && "page" === step.method))
    };
    return resolve_manifest_getCompiledManifest(manifest, {
      dataPlaneUrl: dataPlaneUrl ?? `https://${dataPlaneHost}`,
      loadOptions: resolvedLoadOptions,
      writeKey
    });
  };
  var rudderstack_rudderstack = function({ scriptUrl, dataPlaneUrl: dataPlaneUrlOption, dataPlaneHost: dataPlaneHostOption, ...options }) {
    const writeKey = required_id_model_readId(options.writeKey);
    if (void 0 === writeKey) return required_id_model_skipMissingId("rudderstack", "writeKey", skippedRudderstackScript);
    let dataPlane;
    const dataPlaneUrl = required_id_model_readId(dataPlaneUrlOption);
    const dataPlaneHost = required_id_model_readId(dataPlaneHostOption)?.toLowerCase();
    if (void 0 !== dataPlaneUrl) {
      if (!script_url_model_isHttpsUrl(dataPlaneUrl)) return required_id_model_skipScript("rudderstack: dataPlaneUrl must be a valid https URL", skippedRudderstackScript);
      dataPlane = {
        dataPlaneUrl
      };
    } else {
      if (void 0 === dataPlaneHost) return required_id_model_skipMissingId("rudderstack", "dataPlaneUrl", skippedRudderstackScript);
      if (!hostname_isHostname(dataPlaneHost)) return required_id_model_skipScript("rudderstack: dataPlaneHost must be a hostname with no scheme, port or path", skippedRudderstackScript);
      dataPlane = {
        dataPlaneHost
      };
    }
    const manifest = rudderstack_resolveRudderstackManifest({
      ...options,
      ...dataPlane,
      writeKey
    });
    return remote_options_withExplicitConsentCategories(script_url_model_withScriptUrl(resolvedManifestToScript2(manifest), script_url_model_httpsScriptUrl("rudderstack", scriptUrl)), options.consentManagement ? manifest.consentMapping : void 0);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/salesforce-pardot.js
  var pardotTrackingManifest = {
    ...vendorManifestContract,
    category: "{{category}}",
    install: [
      {
        ifUndefined: false,
        name: "piAId",
        type: "setGlobal",
        value: "{{piAId}}"
      },
      {
        ifUndefined: false,
        name: "piCId",
        type: "setGlobal",
        value: "{{piCId}}"
      },
      {
        ifUndefined: false,
        name: "piDomain",
        type: "setGlobal",
        value: "{{piDomain}}"
      },
      {
        ifUndefined: false,
        name: "pdt",
        queue: {
          property: "cq"
        },
        type: "defineStubFunction"
      },
      {
        args: [
          "create",
          "{{piAId}}",
          "{{piCId}}",
          "{{piDomain}}"
        ],
        global: "pdt",
        type: "callGlobal"
      },
      {
        args: [
          "hideConsentBanner",
          null
        ],
        global: "pdt",
        type: "callGlobal"
      },
      {
        args: [
          "setOptIn",
          false
        ],
        global: "pdt",
        type: "callGlobal"
      },
      {
        async: true,
        src: "https://{{piDomain}}/pdt.js?aid={{piAId}}",
        type: "loadScript"
      }
    ],
    onConsentDenied: [
      {
        args: [
          "revokeConsent"
        ],
        global: "pdt",
        type: "callGlobal"
      }
    ],
    onConsentGranted: [
      {
        args: [
          "setOptIn",
          true
        ],
        global: "pdt",
        type: "callGlobal"
      },
      {
        args: [
          "sendPageView"
        ],
        global: "pdt",
        type: "callGlobal"
      }
    ],
    onLoadGranted: [
      {
        args: [
          "setOptIn",
          true
        ],
        global: "pdt",
        type: "callGlobal"
      },
      {
        args: [
          "sendPageView"
        ],
        global: "pdt",
        type: "callGlobal"
      }
    ],
    persistAfterConsentRevoked: true,
    vendor: "salesforce-pardot",
    vendorDetails: {
      homepageUrl: "https://www.salesforce.com/marketing/b2b-automation/",
      legalName: "Salesforce, Inc.",
      name: "Salesforce Account Engagement",
      privacyPolicyUrl: "https://www.salesforce.com/company/privacy/"
    }
  };
  var pardotClassicManifest = {
    ...pardotTrackingManifest,
    install: [
      {
        ifUndefined: false,
        name: "piAId",
        type: "setGlobal",
        value: "{{piAId}}"
      },
      {
        ifUndefined: false,
        name: "piCId",
        type: "setGlobal",
        value: "{{piCId}}"
      },
      {
        ifUndefined: false,
        name: "piHostname",
        type: "setGlobal",
        value: "{{piDomain}}"
      },
      {
        async: true,
        src: "https://pi.pardot.com/pd.js",
        type: "loadScript"
      }
    ],
    onConsentDenied: [],
    onConsentGranted: [],
    onLoadGranted: [],
    persistAfterConsentRevoked: void 0
  };
  var salesforce_pardot_resolvePardotTrackingManifest = function({ category = "marketing", mode = "consent", piAId, piCId, piDomain }) {
    return resolve_manifest_getCompiledManifest("classic" === mode ? pardotClassicManifest : pardotTrackingManifest, {
      category,
      piAId: Number(piAId),
      piCId: Number(piCId),
      piDomain: piDomain.toLowerCase()
    });
  };
  var salesforce_pardot_pardotTracking = function(options) {
    const category = options?.category ?? "marketing";
    const skipped = {
      category,
      manifest: pardotTrackingManifest
    };
    const piAId = required_id_model_readId(options?.piAId);
    if (!piAId) return required_id_model_skipMissingId("pardotTracking", "piAId", skipped);
    const piCId = required_id_model_readId(options.piCId);
    if (!piCId) return required_id_model_skipMissingId("pardotTracking", "piCId", skipped);
    if (![
      piAId,
      piCId
    ].every((id) => /^\d+$/u.test(id) && Number.isSafeInteger(Number(id)) && Number(id) > 0)) return required_id_model_skipScript("pardotTracking: account and campaign IDs must be positive integers from the tracking snippet", skipped);
    const mode = options.mode ?? "consent";
    if ("consent" !== mode && "classic" !== mode) return required_id_model_skipScript("pardotTracking: mode must be 'consent' or 'classic'", skipped);
    const domain = required_id_model_readId("classic" === mode ? options.piHostname ?? options.piDomain ?? "pi.pardot.com" : options.piDomain)?.toLowerCase();
    if (!domain) return required_id_model_skipMissingId("pardotTracking", "piDomain", skipped);
    if (!hostname_isHostname(domain)) return required_id_model_skipScript("pardotTracking: tracker domain must be a hostname", skipped);
    return script_url_model_withScriptUrl(resolvedManifestToScript2(salesforce_pardot_resolvePardotTrackingManifest({
      category,
      mode,
      piAId,
      piCId,
      piDomain: domain
    })), options.scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/analytics/segment.js
  var segmentManifest = {
    ...vendorManifestContract,
    bootstrap: [
      {
        ifUndefined: true,
        name: "analytics",
        type: "setGlobal",
        value: []
      },
      {
        methods: [
          "track",
          "page",
          "identify",
          "group",
          "alias",
          "reset"
        ],
        target: "analytics",
        type: "defineQueueMethods"
      }
    ],
    category: "analytics",
    install: [
      {
        path: [
          "analytics",
          "_loadOptions"
        ],
        type: "setGlobalPath",
        value: "{{loadOptions}}"
      },
      {
        global: "analytics",
        method: "page",
        type: "callGlobal"
      },
      {
        async: true,
        src: "https://cdn.segment.com/analytics.js/v1/{{writeKey}}/analytics.min.js",
        type: "loadScript"
      }
    ],
    vendor: "segment",
    vendorDetails: {
      homepageUrl: "https://www.twilio.com/en-us/segment",
      legalName: "Twilio Inc.",
      name: "Segment",
      privacyPolicyUrl: "https://www.twilio.com/en-us/legal/privacy"
    }
  };
  var segment_resolveSegmentManifest = function({ writeKey, loadOptions = {}, trackPageView = true }) {
    let manifest = segmentManifest;
    if (!trackPageView) manifest = {
      ...segmentManifest,
      install: segmentManifest.install.filter((step) => !("callGlobal" === step.type && "analytics" === step.global && "page" === step.method))
    };
    return resolve_manifest_getCompiledManifest(manifest, {
      loadOptions,
      writeKey
    });
  };
  var segment_segment = function({ scriptUrl, ...options }) {
    const writeKey = required_id_model_readId(options.writeKey);
    if (void 0 === writeKey) return required_id_model_skipMissingId("segment", "writeKey", {
      category: "analytics",
      manifest: segmentManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(segment_resolveSegmentManifest({
      ...options,
      writeKey
    })), scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/ads-and-pixels/snapchat-pixel.js
  var snapchatPixelManifest = {
    ...vendorManifestContract,
    bootstrap: [
      {
        aliases: [
          "_snaptr"
        ],
        dispatchProperty: "handleRequest",
        ifUndefined: true,
        name: "snaptr",
        properties: {
          loaded: true,
          version: "1.0"
        },
        queue: {
          property: "queue"
        },
        queueFormat: "array",
        selfReferences: [
          "push"
        ],
        type: "defineStubFunction"
      }
    ],
    category: "marketing",
    install: [
      {
        args: [
          "init",
          "{{pixelId}}"
        ],
        global: "snaptr",
        type: "callGlobal"
      },
      {
        args: [
          "track",
          "PAGE_VIEW"
        ],
        global: "snaptr",
        type: "callGlobal"
      },
      {
        async: true,
        src: "https://sc-static.net/scevent.min.js",
        type: "loadScript"
      }
    ],
    vendor: "snapchat-pixel",
    vendorDetails: {
      homepageUrl: "https://forbusiness.snapchat.com/",
      legalName: "Snap Inc.",
      name: "Snap Pixel",
      privacyPolicyUrl: "https://values.snap.com/privacy/privacy-policy"
    }
  };
  var snapchat_pixel_resolveSnapchatPixelManifest = function({ pixelId, initOptions, trackPageView = true }) {
    const initArgs = [
      "init",
      "{{pixelId}}"
    ];
    if (void 0 !== initOptions) initArgs.push("{{initOptions}}");
    let trackStep;
    if (trackPageView) trackStep = {
      args: [
        "track",
        "PAGE_VIEW"
      ]
    };
    const install = build_queue_pixel_install_buildQueuePixelInstall({
      global: "snaptr",
      initArgs,
      loadScript: {
        async: true,
        src: "https://sc-static.net/scevent.min.js",
        type: "loadScript"
      },
      trackStep
    });
    const manifest = {
      ...snapchatPixelManifest,
      install
    };
    return resolve_manifest_getCompiledManifest(manifest, {
      initOptions,
      pixelId
    });
  };
  var snapchat_pixel_snapchatPixel = function({ scriptUrl, ...options }) {
    const normalizedPixelId = required_id_model_readId(options.pixelId);
    if (void 0 === normalizedPixelId) return required_id_model_skipMissingId("snapchatPixel", "pixelId", {
      category: "marketing",
      manifest: snapchatPixelManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(snapchat_pixel_resolveSnapchatPixelManifest({
      ...options,
      pixelId: normalizedPixelId
    })), scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/ads-and-pixels/the-trade-desk.js
  var theTradeDeskPixelManifest = {
    ...vendorManifestContract,
    bootstrap: [
      {
        name: "ttdConversionEventsLayer",
        type: "setGlobal",
        value: []
      },
      {
        name: "ttdConversionEvents",
        queue: "ttdConversionEventsLayer",
        type: "defineQueueFunction"
      }
    ],
    category: "marketing",
    install: [
      {
        args: [
          "init",
          "{{initOptions}}"
        ],
        global: "ttdConversionEvents",
        type: "callGlobal"
      },
      {
        args: [
          "event",
          "{{eventOptions}}"
        ],
        global: "ttdConversionEvents",
        type: "callGlobal"
      },
      {
        async: true,
        src: "https://js.adsrvr.org/up_loader.3.0.0.js",
        type: "loadScript"
      }
    ],
    persistAfterConsentRevoked: true,
    vendor: "the-trade-desk",
    vendorDetails: {
      homepageUrl: "https://www.thetradedesk.com/",
      legalName: "The Trade Desk, Inc.",
      name: "The Trade Desk",
      privacyPolicyUrl: "https://www.thetradedesk.com/legal/privacy"
    }
  };
  var the_trade_desk_resolveTheTradeDeskPixelManifest = function({ advertiserId, pixelIds, enableCookieSyncing, dataProcessingOption }) {
    const initOptions = {
      advertiserId,
      pixelIds
    };
    const eventOptions = {
      advertiserId,
      pixelIds
    };
    if (false === enableCookieSyncing) initOptions.enableCookieSyncing = false;
    if (void 0 !== dataProcessingOption) {
      initOptions.dataProcessingOption = dataProcessingOption;
      eventOptions.data_processing_option = dataProcessingOption;
    }
    return resolve_manifest_getCompiledManifest(theTradeDeskPixelManifest, {
      eventOptions,
      initOptions
    });
  };
  var the_trade_desk_theTradeDeskPixel = function(options) {
    const advertiserId = required_id_model_readId(options?.advertiserId);
    if (void 0 === advertiserId) return required_id_model_skipMissingId("theTradeDeskPixel", "advertiserId", {
      category: "marketing",
      manifest: theTradeDeskPixelManifest
    });
    const pixelIds = Array.isArray(options.pixelIds) ? options.pixelIds.map(required_id_model_readId) : [];
    if (0 === pixelIds.length || pixelIds.some((id) => void 0 === id)) return required_id_model_skipMissingId("theTradeDeskPixel", "pixelIds", {
      category: "marketing",
      manifest: theTradeDeskPixelManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(the_trade_desk_resolveTheTradeDeskPixelManifest({
      ...options,
      advertiserId,
      pixelIds
    })), options.scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/ads-and-pixels/tiktok-pixel.js
  var tiktokPixelManifest = {
    ...vendorManifestContract,
    bootstrap: [
      {
        name: "TiktokAnalyticsObject",
        type: "setGlobal",
        value: "ttq"
      },
      {
        ifUndefined: true,
        name: "ttq",
        type: "setGlobal",
        value: []
      },
      {
        methods: [
          "page",
          "track",
          "identify",
          "instances",
          "debug",
          "on",
          "off",
          "once",
          "ready",
          "alias",
          "group",
          "enableCookie",
          "disableCookie",
          "holdConsent",
          "revokeConsent",
          "grantConsent"
        ],
        target: "ttq",
        type: "defineQueueMethods"
      }
    ],
    category: "marketing",
    install: [
      {
        ifGlobalIsQueue: true,
        ifUndefined: true,
        path: [
          "ttq",
          "_i"
        ],
        type: "setGlobalPath",
        value: {}
      },
      {
        ifGlobalIsQueue: true,
        path: [
          "ttq",
          "_i",
          "{{pixelId}}"
        ],
        type: "setGlobalPath",
        value: []
      },
      {
        ifGlobalIsQueue: true,
        path: [
          "ttq",
          "_i",
          "{{pixelId}}",
          "_u"
        ],
        type: "setGlobalPath",
        value: "{{scriptSrc}}"
      },
      {
        ifGlobalIsQueue: true,
        ifUndefined: true,
        path: [
          "ttq",
          "_t"
        ],
        type: "setGlobalPath",
        value: {}
      },
      {
        ifGlobalIsQueue: true,
        path: [
          "ttq",
          "_t",
          "{{pixelId}}"
        ],
        type: "setGlobalPath",
        value: runtimeTimestampValue
      },
      {
        ifGlobalIsQueue: true,
        ifUndefined: true,
        path: [
          "ttq",
          "_o"
        ],
        type: "setGlobalPath",
        value: {}
      },
      {
        ifGlobalIsQueue: true,
        path: [
          "ttq",
          "_o",
          "{{pixelId}}"
        ],
        type: "setGlobalPath",
        value: {}
      },
      {
        global: "ttq",
        method: "grantConsent",
        type: "callGlobal"
      },
      {
        global: "ttq",
        method: "page",
        type: "callGlobal"
      },
      {
        async: true,
        src: "{{scriptSrc}}?sdkid={{pixelId}}&lib=ttq",
        type: "loadScript"
      }
    ],
    onConsentDenied: [
      {
        global: "ttq",
        method: "revokeConsent",
        type: "callGlobal"
      }
    ],
    onConsentGranted: [
      {
        global: "ttq",
        method: "grantConsent",
        type: "callGlobal"
      }
    ],
    persistAfterConsentRevoked: true,
    vendor: "tiktok-pixel",
    vendorDetails: {
      homepageUrl: "https://business.tiktok.com/",
      name: "TikTok Pixel",
      privacyPolicyUrl: "https://www.tiktok.com/legal/privacy-policy"
    }
  };
  var tiktok_pixel_resolveTiktokPixelManifest = function({ pixelId, scriptSrc }) {
    return resolve_manifest_getCompiledManifest(tiktokPixelManifest, {
      pixelId,
      scriptSrc: script_url_model_resolveScriptUrl(scriptSrc, "https://analytics.tiktok.com/i18n/pixel/events.js")
    });
  };
  var tiktok_pixel_tiktokPixel = function(options) {
    const normalizedPixelId = required_id_model_readId(options.pixelId);
    if (void 0 === normalizedPixelId) return required_id_model_skipMissingId("tiktokPixel", "pixelId", {
      category: "marketing",
      manifest: tiktokPixelManifest
    });
    return resolvedManifestToScript2(tiktok_pixel_resolveTiktokPixelManifest({
      ...options,
      pixelId: normalizedPixelId
    }));
  };

  // node_modules/@inth/integrations/dist/vendors/ads-and-pixels/vector.js
  var vectorManifest = {
    ...vendorManifestContract,
    category: "marketing",
    install: [
      {
        ifUndefined: true,
        name: "vector",
        type: "setGlobal",
        value: {
          loaded: true,
          q: []
        }
      },
      {
        methods: [
          "load",
          "identify",
          "on"
        ],
        preserveExisting: true,
        queue: {
          property: "q"
        },
        queueFormat: "nameAndArgs",
        target: "vector",
        type: "defineQueueMethods"
      },
      {
        args: [
          "{{pixelId}}"
        ],
        global: "vector",
        method: "load",
        type: "callGlobal"
      },
      {
        async: true,
        src: "https://cdn.vector.co/pixel.js",
        type: "loadScript"
      }
    ],
    persistAfterConsentRevoked: true,
    vendor: "vector",
    vendorDetails: {
      homepageUrl: "https://www.vector.co/",
      legalName: "GetVector, Inc.",
      name: "Vector",
      privacyPolicyUrl: "https://www.vector.co/legal/privacy"
    }
  };
  var vector_resolveVectorManifest = function({ pixelId }) {
    return resolve_manifest_getCompiledManifest(vectorManifest, {
      pixelId
    });
  };
  var vector_vector = function(options) {
    const pixelId = required_id_model_readId(options?.pixelId);
    if (void 0 === pixelId) return required_id_model_skipMissingId("vector", "pixelId", {
      category: "marketing",
      manifest: vectorManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(vector_resolveVectorManifest({
      pixelId
    })), options.scriptUrl);
  };

  // node_modules/@inth/integrations/dist/vendors/ads-and-pixels/x-pixel.js
  var xPixelManifest = {
    ...vendorManifestContract,
    bootstrap: [
      {
        dispatchProperty: "exe",
        ifUndefined: true,
        name: "twq",
        properties: {
          version: "1.1"
        },
        queue: {
          property: "queue"
        },
        type: "defineStubFunction"
      }
    ],
    category: "marketing",
    install: [
      {
        args: [
          "config",
          "{{pixelId}}"
        ],
        global: "twq",
        type: "callGlobal"
      },
      {
        async: true,
        src: "https://static.ads-twitter.com/uwt.js",
        type: "loadScript"
      }
    ],
    vendor: "x-pixel",
    vendorDetails: {
      homepageUrl: "https://business.x.com/",
      name: "X Pixel",
      privacyPolicyUrl: "https://x.com/privacy"
    }
  };
  var x_pixel_resolveXPixelManifest = function({ pixelId }) {
    return resolve_manifest_getCompiledManifest(xPixelManifest, {
      pixelId
    });
  };
  var x_pixel_xPixel = function({ pixelId, scriptSrc }) {
    const normalizedPixelId = required_id_model_readId(pixelId);
    if (void 0 === normalizedPixelId) return required_id_model_skipMissingId("xPixel", "pixelId", {
      category: "marketing",
      manifest: xPixelManifest
    });
    return script_url_model_withScriptUrl(resolvedManifestToScript2(x_pixel_resolveXPixelManifest({
      pixelId: normalizedPixelId
    })), scriptSrc);
  };

  // catalogue/growth.ts
  var growthFactories = {
    eloquaTracking: (values) => oracle_eloqua_eloquaTracking({ siteId: String(values.siteId) }),
    activeCampaignTracking: (values) => activecampaign_activeCampaignTracking({ accountId: String(values.accountId) }),
    marketoMunchkin: (values) => marketo_marketoMunchkin({ munchkinId: String(values.munchkinId) }),
    pardotTracking: (values) => salesforce_pardot_pardotTracking({
      piAId: String(values.piAId),
      piCId: String(values.piCId),
      piDomain: String(values.piDomain),
      mode: "consent"
    }),
    attentiveTag: (values) => attentive_attentiveTag({ siteSlug: String(values.siteSlug) }),
    customerIo: (values) => customer_io_customerIo({
      writeKey: String(values.writeKey),
      region: values.region === "eu" ? "eu" : "us"
    }),
    insiderTag: (values) => insider_insiderTag({
      partnerName: String(values.partnerName),
      partnerId: String(values.partnerId)
    }),
    cloudflareZaraz: (values) => cloudflareZaraz({
      purposes: Object.fromEntries(
        ["analytics", "marketing", "functionality", "experience"].flatMap((category) => {
          const purpose = String(values[`${category}Purpose`] ?? "").trim();
          return purpose ? [[category, [purpose]]] : [];
        })
      ),
      sendQueuedEvents: false
    }),
    googleTagManager: (values) => google_tag_manager_googleTagManager({
      id: String(values.id),
      loadMode: "after-consent",
      category: { and: ["analytics", "marketing"] }
    }),
    clearbit: (values) => clearbit_clearbit({ publishableKey: String(values.publishableKey) }),
    hightouch: (values) => hightouch_hightouch({
      writeKey: String(values.writeKey),
      trackPageView: values.trackPageView === true
    }),
    rudderstack: (values) => rudderstack_rudderstack({
      writeKey: String(values.writeKey),
      dataPlaneUrl: String(values.dataPlaneUrl),
      trackPageView: values.trackPageView === true
    }),
    segment: (values) => segment_segment({
      writeKey: String(values.writeKey),
      trackPageView: values.trackPageView === true
    }),
    klaviyo: (values) => klaviyo_klaviyo({ publicApiKey: String(values.publicApiKey), mode: "full" }),
    metaPixel: (values) => meta_pixel_metaPixel({
      pixelId: String(values.pixelId),
      trackPageView: values.trackPageView === true
    }),
    openaiPixel: (values) => openai_pixel_openaiPixel({ pixelId: String(values.pixelId) }),
    pinterestTag: (values) => pinterest_tag_pinterestTag({
      tagId: String(values.tagId),
      trackPageVisit: values.trackPageVisit === true
    }),
    redditPixel: (values) => reddit_pixel_redditPixel({
      pixelId: String(values.pixelId),
      trackPageVisit: values.trackPageVisit === true
    }),
    tiktokPixel: (values) => tiktok_pixel_tiktokPixel({ pixelId: String(values.pixelId) }),
    linkedinInsights: (values) => linkedin_insights_linkedinInsights({ id: String(values.id) }),
    microsoftUet: (values) => microsoft_uet_microsoftUet({ id: String(values.id) }),
    snapchatPixel: (values) => snapchat_pixel_snapchatPixel({
      pixelId: String(values.pixelId),
      trackPageView: values.trackPageView === true
    }),
    xPixel: (values) => x_pixel_xPixel({ pixelId: String(values.pixelId) }),
    defaultComPixel: (values) => default_com_defaultComPixel({
      publicKey: String(values.publicKey)
    }),
    amazonAdsTag: (values) => amazon_ads_amazonAdsTag({
      tagId: String(values.tagId),
      region: values.region === "EU" ? "EU" : "NA",
      trackPageView: values.trackPageView === true
    }),
    hubspot: (values) => hubspot_hubspot({
      portalId: String(values.portalId),
      region: String(values.region ?? "") || void 0,
      chat: false
    }),
    theTradeDeskPixel: (values) => the_trade_desk_theTradeDeskPixel({
      advertiserId: String(values.advertiserId),
      pixelIds: [String(values.pixelId)],
      enableCookieSyncing: values.enableCookieSyncing === true
    }),
    liveIntentTag: (values) => liveintent_liveIntentTag({ tagId: String(values.tagId) }),
    adrollPixel: (values) => adroll_adrollPixel({
      advertiserId: String(values.advertiserId),
      pixelId: String(values.pixelId)
    }),
    vector: (values) => vector_vector({ pixelId: String(values.pixelId) }),
    rb2b: (values) => rb2b_rb2b({ accountKey: String(values.accountKey) }),
    clay: (values) => clay_clay({ siteId: String(values.siteId) })
  };

  // catalogue/index.ts
  var integrationCatalogue = (
    // SAFETY: The build validates this reviewed JSON and tests every entry through PHP and browser validation
    [...analytics_default, ...growth_default, ...functional_default]
  );
  var integrationFactories = {
    ...analyticsFactories,
    ...growthFactories,
    ...functionalFactories
  };
  function integrationRequirement(definition, values) {
    if (definition.key === "gtag")
      return String(values.id).startsWith("G-") ? "analytics" : "marketing";
    return definition.category;
  }

  // consent-permission.ts
  var ISO_DURATION = /^P(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)W)?(?:(\d+)D)?(?:T(?=\d)(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/u;
  function daysInUtcMonth(year, monthIndex) {
    return new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  }
  function addIsoDurationUtc(startMs, duration) {
    const match = ISO_DURATION.exec(duration);
    if (!match) return null;
    const [, years, months, weeks, days, hours, minutes, seconds] = match;
    if (!years && !months && !weeks && !days && !hours && !minutes && !seconds) {
      return null;
    }
    const start2 = new Date(startMs);
    if (Number.isNaN(start2.getTime())) return null;
    const totalMonths = start2.getUTCFullYear() * 12 + start2.getUTCMonth() + Number(years ?? 0) * 12 + Number(months ?? 0);
    if (!Number.isSafeInteger(totalMonths)) return null;
    const targetYear = Math.floor(totalMonths / 12);
    const targetMonth = totalMonths - targetYear * 12;
    const targetDay = Math.min(
      start2.getUTCDate(),
      daysInUtcMonth(targetYear, targetMonth)
    );
    const clamped = Date.UTC(
      targetYear,
      targetMonth,
      targetDay,
      start2.getUTCHours(),
      start2.getUTCMinutes(),
      start2.getUTCSeconds(),
      start2.getUTCMilliseconds()
    );
    const extraMs = ((Number(weeks ?? 0) * 7 + Number(days ?? 0)) * 86400 + Number(hours ?? 0) * 3600 + Number(minutes ?? 0) * 60 + Number(seconds ?? 0)) * 1e3;
    const result = clamped + extraMs;
    return Number.isFinite(result) ? result : null;
  }
  function earliestConsentMaxDeadline(snapshot, confirmedAt) {
    const policy = snapshot.policy;
    const durations = policy?.settings?.consentMax;
    if (!durations || durations.length === 0) return null;
    let earliest = null;
    for (const duration of durations) {
      const deadline = addIsoDurationUtc(confirmedAt, duration);
      if (deadline !== null && Number.isFinite(deadline) && (earliest === null || deadline < earliest)) {
        earliest = deadline;
      }
    }
    return earliest;
  }
  function invalidatedBeforeMs(snapshot, category) {
    const policy = snapshot.policy;
    const raw = policy?.settings?.invalidateGrantsBefore?.[category];
    if (!raw) return null;
    const parsed = Date.parse(raw);
    return Number.isFinite(parsed) ? parsed : null;
  }
  function permitsRequirement(requirement, permissions) {
    switch (requirement) {
      case "necessary":
      case "analytics":
      case "marketing":
      case "functionality":
      case "experience":
        return Boolean(permissions[requirement]);
      default:
        return requirement.and.every((category) => permissions[category]);
    }
  }
  var OPTIONAL_CATEGORIES = [
    "analytics",
    "marketing",
    "functionality",
    "experience"
  ];
  function nextWordPressExpiry(snapshot, now = Date.now()) {
    let earliest = null;
    const consider = (candidate) => {
      if (candidate !== null && candidate !== void 0 && Number.isFinite(candidate) && candidate > now && (earliest === null || candidate < earliest)) {
        earliest = candidate;
      }
    };
    for (const category of OPTIONAL_CATEGORIES) {
      const decision = snapshot.explicitChoice?.categories[category];
      if (!decision || decision.value !== true) continue;
      consider(decision.expiresAt);
      if (snapshot.contract === 2) {
        consider(earliestConsentMaxDeadline(snapshot, decision.confirmedAt));
      } else if (snapshot.resolution.status === "matched") {
        const choiceMs = snapshot.resolution.policy.validity?.choiceMs;
        if (choiceMs !== void 0 && Number.isFinite(choiceMs)) {
          consider(decision.confirmedAt + choiceMs);
        }
      }
    }
    return earliest;
  }
  function wordPressPermissions(snapshot, now = Date.now()) {
    const result = { ...snapshot.effectivePermissions };
    if (snapshot.contract === 2) {
      for (const category of OPTIONAL_CATEGORIES) {
        const decision = snapshot.explicitChoice?.categories[category];
        const cutoff = invalidatedBeforeMs(snapshot, category);
        const deadline = decision !== void 0 ? earliestConsentMaxDeadline(snapshot, decision.confirmedAt) : null;
        const expired = decision !== void 0 && (decision.expiresAt !== void 0 && now >= decision.expiresAt || cutoff !== null && decision.confirmedAt <= cutoff || deadline !== null && now >= deadline);
        result[category] = !snapshot.policyPending && Boolean(snapshot.effectivePermissions[category]) && decision?.value === true && !expired;
      }
      return result;
    }
    const evaluation = evaluate_evaluateConsentRecord({
      policy: snapshot.evaluationPolicy,
      choice: snapshot.explicitChoice,
      noticeDismissal: snapshot.noticeDismissal,
      optOut: snapshot.optOut,
      gpc: snapshot.privacySignals.gpc.active,
      now
    });
    for (const category of OPTIONAL_CATEGORIES) {
      result[category] = !snapshot.policyPending && Boolean(snapshot.effectivePermissions[category]) && evaluation.categories[category].permitted && evaluation.categories[category].source === "grant";
    }
    return result;
  }

  // integrations.ts
  function integration({
    vendor,
    values
  }) {
    const definition = integrationCatalogue.find((entry2) => entry2.key === vendor);
    const factory = Object.entries(integrationFactories).find(
      ([key]) => key === vendor
    )?.[1];
    if (!definition || !factory) return;
    const entry = {
      category: integrationRequirement(definition, values),
      cleanup: definition.cleanup,
      script: factory(values)
    };
    if (vendor === "gtag") entry.measurementId = String(values.id);
    return entry;
  }
  function matchesStorage(pattern, name) {
    return pattern.endsWith("*") ? name.startsWith(pattern.slice(0, -1)) : name === pattern;
  }
  function storageNames(storage) {
    try {
      if (storage === "cookies")
        return document.cookie.split(";").flatMap((cookie) => {
          const separator = cookie.indexOf("=");
          return separator < 0 ? [] : [cookie.slice(0, separator).trim()];
        });
      const source = window[storage];
      return Array.from(
        { length: source.length },
        (_, index) => source.key(index)
      ).filter((name) => name !== null);
    } catch {
      return [];
    }
  }
  function permitsIntegration(entry, client, snapshot, permissions) {
    if (!permitsRequirement(entry.category, permissions)) return false;
    if (snapshot.contract === 2 && client.isVendorAllowed) {
      const service = entry.script.service ?? entry.script.vendor;
      if (service && !client.isVendorAllowed(service)) return false;
    }
    return true;
  }
  function clearIntegrationStorage(kernel, client, snapshot, entries, permissions) {
    const allowed = entries.filter(
      (entry) => permitsIntegration(entry, client, snapshot, permissions)
    );
    const config = {};
    for (const entry of entries) {
      if (permitsIntegration(entry, client, snapshot, permissions)) continue;
      const targets = {};
      for (const storage of [
        "cookies",
        "localStorage",
        "sessionStorage"
      ]) {
        const protectedPatterns = allowed.flatMap(
          (owner) => owner.cleanup[storage] ?? []
        );
        const protectedName = (name) => protectedPatterns.some((pattern) => matchesStorage(pattern, name));
        targets[storage] = (entry.cleanup[storage] ?? []).flatMap(
          (pattern) => pattern.endsWith("*") ? storageNames(storage).filter(
            (name) => matchesStorage(pattern, name) && !protectedName(name)
          ) : protectedName(pattern) ? [] : [pattern]
        );
      }
      let categories;
      switch (entry.category) {
        case "necessary":
        case "analytics":
        case "marketing":
        case "functionality":
        case "experience":
          categories = [entry.category];
          break;
        default:
          categories = entry.category.and;
      }
      for (const category of categories) {
        if (category === "necessary") continue;
        const current = config[category] ?? (config[category] = {});
        for (const storage of [
          "cookies",
          "localStorage",
          "sessionStorage"
        ]) {
          current[storage] = [
            ...current[storage] ?? [],
            ...targets[storage] ?? []
          ];
        }
      }
    }
    const deniedCategories = Object.keys(config);
    if (deniedCategories.length === 0) return;
    const cleanupPermissions = { ...permissions };
    for (const category of deniedCategories) {
      if (category === "analytics" || category === "marketing" || category === "functionality" || category === "experience") {
        cleanupPermissions[category] = false;
      }
    }
    const cleanupKernel = {
      ...kernel,
      getSnapshot: () => ({
        ...kernel.getSnapshot(),
        contract: void 0,
        nextDeadline: null,
        effectivePermissions: cleanupPermissions
      })
    };
    createClearOnRevocation({ kernel: cleanupKernel, config }).dispose();
  }
  function callbackInfo(info, entry, client) {
    const snapshot = client.getSnapshot();
    const consents = wordPressPermissions(snapshot);
    const result = {
      ...info,
      consents,
      hasConsent: info.hasConsent && permitsIntegration(entry, client, snapshot, consents)
    };
    for (const key of [
      "registration",
      "replacing",
      "afterReplacement"
    ]) {
      const descriptor = Object.getOwnPropertyDescriptor(info, key);
      if (descriptor) Object.defineProperty(result, key, descriptor);
    }
    const currentConsent = info.getCurrentConsent;
    if (currentConsent) {
      Object.defineProperty(result, "getCurrentConsent", {
        value: () => callbackInfo(currentConsent(), entry, client)
      });
    }
    return result;
  }
  function explicitCallbacks(entry, client) {
    const result = {
      ...entry.script,
      attributes: {
        ...entry.script.attributes,
        "data-no-optimize": "1",
        "data-noptimize": "1",
        "data-cfasync": "false"
      }
    };
    for (const name of [
      "onBeforeLoad",
      "onLoad",
      "onConsentChange",
      "onDispose",
      "onError"
    ]) {
      const callback = entry.script[name];
      if (callback) {
        result[name] = (info) => callback(callbackInfo(info, entry, client));
      }
    }
    return result;
  }
  function explicitSnapshot(snapshot) {
    return {
      ...snapshot,
      contract: void 0,
      nextDeadline: null,
      effectivePermissions: wordPressPermissions(snapshot)
    };
  }
  function wordPressLoaderKernel(kernel) {
    return {
      ...kernel,
      getSnapshot: () => explicitSnapshot(kernel.getSnapshot()),
      subscribe: (listener) => kernel.subscribe((snapshot) => listener(explicitSnapshot(snapshot)))
    };
  }
  var MAX_TIMEOUT_MS = 2147483647;
  function start(client, entries, nonce) {
    const configured = entries.map((entry) => ({
      ...entry,
      script: explicitCallbacks(entry, client)
    }));
    const loaderKernel = wordPressLoaderKernel(client.kernel);
    const loader = script_loader_createScriptLoader({
      kernel: loaderKernel,
      scripts: [],
      nonce
    });
    let active2 = [];
    let expiryTimer = null;
    const clearExpiryTimer = () => {
      if (expiryTimer !== null) {
        window.clearTimeout?.(expiryTimer);
        expiryTimer = null;
      }
    };
    const reconcile = (snapshot, now) => {
      const permissions = wordPressPermissions(snapshot, now);
      for (const entry of configured) {
        if (entry.measurementId) {
          window[`ga-disable-${entry.measurementId}`] = !permitsIntegration(
            entry,
            client,
            snapshot,
            permissions
          );
        }
      }
      const next = configured.filter(
        (entry) => permitsIntegration(entry, client, snapshot, permissions)
      );
      if (active2.length === next.length && active2.every((entry, index) => entry === next[index]))
        return;
      const expired = active2.filter(
        (entry) => !permitsIntegration(entry, client, snapshot, permissions) && permitsRequirement(entry.category, snapshot.effectivePermissions)
      );
      for (const entry of expired) {
        entry.script.onConsentChange?.({
          id: entry.script.id,
          elementId: "",
          hasConsent: false,
          consents: permissions
        });
      }
      active2 = next;
      loader.updateScripts(next.map((entry) => entry.script));
      if (expired.length > 0) window.location.reload();
    };
    let lastCleanupPermissions = "";
    const update = (snapshot) => {
      clearExpiryTimer();
      const now = Date.now();
      reconcile(snapshot, now);
      const deadline = nextWordPressExpiry(snapshot, now);
      if (deadline !== null) {
        const delay = Math.min(Math.max(1, deadline - now), MAX_TIMEOUT_MS);
        expiryTimer = window.setTimeout?.(() => {
          expiryTimer = null;
          update(client.getSnapshot());
        }, delay) ?? null;
      }
      if (snapshot.policyPending || snapshot.userConsentPending === true || snapshot.session?.held === true) {
        return;
      }
      const permissions = wordPressPermissions(snapshot, now);
      const allowedKeys = configured.filter(
        (entry) => permitsIntegration(entry, client, snapshot, permissions)
      ).map((entry) => entry.script.id);
      const signature = JSON.stringify([
        permissions,
        snapshot.effectivePermissions,
        allowedKeys
      ]);
      if (signature === lastCleanupPermissions) return;
      lastCleanupPermissions = signature;
      clearIntegrationStorage(
        loaderKernel,
        client,
        snapshot,
        configured,
        permissions
      );
    };
    client.subscribe(update);
    update(client.getSnapshot());
  }
  function boot() {
    if (window.inthConsentIntegrationsStarted) return;
    window.inthConsentIntegrationsStarted = true;
    const seen = /* @__PURE__ */ new Set();
    const entries = (window.inthConsentIntegrations ?? []).flatMap((settings) => {
      if (!settings.enabled || seen.has(settings.vendor)) return [];
      seen.add(settings.vendor);
      const entry = integration(settings);
      return entry ? [entry] : [];
    });
    for (const entry of entries) {
      if (entry.measurementId) window[`ga-disable-${entry.measurementId}`] = true;
    }
    const nonce = document.currentScript instanceof HTMLScriptElement ? document.currentScript.nonce : "";
    connectInthGlobal({
      host: window,
      config: {
        scripts: [],
        vendors: entries.map(({ script, category }) => ({
          id: script.vendor,
          category,
          ...script.vendorDetails
        }))
      },
      onInit: (client) => {
        if ("kernel" in client) {
          start(client, entries, nonce);
        }
      }
    });
  }
  boot();
})();
