"use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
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

  // wordpress-global:@wordpress/element
  var require_element = __commonJS({
    "wordpress-global:@wordpress/element"(exports, module) {
      "use strict";
      module.exports = window.wp.element;
    }
  });

  // wordpress-global:@wordpress/components
  var require_components = __commonJS({
    "wordpress-global:@wordpress/components"(exports, module) {
      "use strict";
      module.exports = window.wp.components;
    }
  });

  // wordpress-global:@wordpress/i18n
  var require_i18n = __commonJS({
    "wordpress-global:@wordpress/i18n"(exports, module) {
      "use strict";
      module.exports = window.wp.i18n;
    }
  });

  // admin/main.tsx
  var import_element6 = __toESM(require_element(), 1);

  // admin/app.tsx
  var import_element5 = __toESM(require_element(), 1);

  // admin/dashboard.tsx
  var import_components2 = __toESM(require_components(), 1);
  var import_i18n2 = __toESM(require_i18n(), 1);

  // admin/model.ts
  function vendorRequirement(vendor, values) {
    if (vendor.key !== "gtag") return vendor.category;
    const id = String(values.id ?? "").trim().toUpperCase();
    if (!id) return "either";
    return id.startsWith("G-") ? "analytics" : "marketing";
  }
  function categoryLabel(requirement, labels) {
    if (requirement === "either") return labels.either;
    if (requirement instanceof Object)
      return requirement.and.map((category) => labels[category]).join(labels.and);
    return labels[requirement];
  }
  function fieldDefault(field) {
    if (field.defaultValue !== void 0) return field.defaultValue;
    return field.kind === "toggle" ? false : "";
  }
  function initialValues(vendor, saved, draft) {
    const source = draft?.vendor === vendor.key ? draft.values : saved?.values ?? {};
    return Object.fromEntries(
      vendor.fields.map((field) => [
        field.name,
        source[field.name] ?? fieldDefault(field)
      ])
    );
  }
  function normalizeText(field, value) {
    const trimmed = value.trim();
    return field.uppercase ? trimmed.toUpperCase() : trimmed;
  }
  function isHttpsUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" && !url.username && !url.password;
    } catch {
      return false;
    }
  }
  function validateField(field, value) {
    if (field.kind !== "text") return "";
    const text = normalizeText(field, String(value));
    if (!text) {
      return field.required === false ? "" : field.emptyError ?? "Enter a value.";
    }
    const formatError = field.formatError ?? "Check this value.";
    if (text.length > (field.maxLength ?? 512)) return formatError;
    if (field.htmlPattern && !new RegExp(`^(?:${field.htmlPattern})$`, "u").test(text))
      return formatError;
    if (field.format === "url" && !isHttpsUrl(text)) return formatError;
    return "";
  }
  function needsConfirmation(vendor, values, saved) {
    if (!saved) return true;
    return vendor.fields.some((field) => {
      if (!field.identifies) return false;
      const current = field.kind === "text" ? normalizeText(field, String(values[field.name] ?? "")) : String(values[field.name] ?? "");
      return current !== String(saved.values[field.name] ?? "");
    });
  }
  function summarize(vendor, values) {
    const parts = [];
    for (const field of vendor.fields) {
      const value = values[field.name];
      if (value === void 0 || value === true || value === false || value === "")
        continue;
      if (field.kind === "text" && field.identifies) parts.push(value);
      if (field.kind === "choice") {
        parts.push(
          field.options?.find((option) => option.value === value)?.label ?? value
        );
      }
    }
    return parts.join(" \xB7 ");
  }
  function integrationTone(integration, bannerEnabled, siteChanged = false) {
    if (!integration.enabled) return "off";
    if (siteChanged) return "paused";
    return bannerEnabled ? "on" : "waiting";
  }
  function filterVendors(vendors, query, describe) {
    const needle = query.trim().toLocaleLowerCase();
    if (!needle) return vendors;
    return vendors.filter(
      (vendor) => `${vendor.label} ${describe(vendor)}`.toLocaleLowerCase().includes(needle)
    );
  }
  function submittedValues(vendor, values) {
    const entries = [];
    for (const field of vendor.fields) {
      const value = values[field.name];
      if (field.kind === "toggle") {
        if (value === true) entries.push([`values[${field.name}]`, "1"]);
        continue;
      }
      const text = String(value ?? "");
      entries.push([
        `values[${field.name}]`,
        field.kind === "text" ? normalizeText(field, text) : text
      ]);
    }
    return entries;
  }
  function editorErrors(vendor, values, confirmationError) {
    const errors = {};
    for (const field of vendor.fields) {
      const message = validateField(field, values[field.name] ?? "");
      if (message) errors[field.name] = message;
    }
    if (confirmationError) errors.tracker_confirmed = confirmationError;
    return errors;
  }
  function editorFields(vendor, values, enabled, confirmed) {
    const fields = [
      ["vendor", vendor.key],
      ...submittedValues(vendor, values)
    ];
    if (enabled) fields.push(["enabled", "1"]);
    if (confirmed) fields.push(["tracker_confirmed", "1"]);
    return fields;
  }

  // admin/shared.tsx
  var import_components = __toESM(require_components(), 1);
  var import_element2 = __toESM(require_element(), 1);
  var import_i18n = __toESM(require_i18n(), 1);

  // admin/jsx-runtime.ts
  var import_element = __toESM(require_element(), 1);
  function jsx(type, props, key) {
    return (0, import_element.createElement)(type, key === void 0 ? props : { ...props, key });
  }
  function jsxs(type, props, key) {
    const { children, ...rest } = props;
    const config = key === void 0 ? rest : { ...rest, key };
    return Array.isArray(children) ? (0, import_element.createElement)(type, config, ...children) : (0, import_element.createElement)(type, config, children);
  }

  // admin/shared.tsx
  var AdminContext = (0, import_element2.createContext)(null);
  function useAdmin() {
    const data = (0, import_element2.useContext)(AdminContext);
    if (!data) throw new Error("Inth admin data is missing.");
    return data;
  }
  function ActionForm({
    action,
    children,
    label,
    className,
    fields = [],
    onSubmit,
    busy,
    noValidate,
    formRef
  }) {
    const { urls, nonces } = useAdmin();
    return /* @__PURE__ */ jsxs(
      "form",
      {
        ref: formRef,
        method: "post",
        action: urls.adminPost,
        "aria-label": label,
        className,
        "aria-busy": busy ? "true" : void 0,
        noValidate,
        onSubmit,
        children: [
          /* @__PURE__ */ jsx("input", { type: "hidden", name: "action", value: `inth_consent_${action}` }),
          /* @__PURE__ */ jsx("input", { type: "hidden", name: "_wpnonce", value: nonces[action] }),
          fields.map(([name, value]) => /* @__PURE__ */ jsx("input", { type: "hidden", name, value }, name)),
          children
        ]
      }
    );
  }
  function ActionButton({
    action,
    children,
    variant = "secondary",
    isDestructive
  }) {
    return /* @__PURE__ */ jsx(ActionForm, { action, children: /* @__PURE__ */ jsx(
      import_components.Button,
      {
        variant,
        type: "submit",
        isDestructive,
        __next40pxDefaultSize: true,
        children
      }
    ) });
  }
  function StatusIcon({ tone }) {
    const glyph = tone === "done" || tone === "on" ? /* @__PURE__ */ jsx("path", { d: "M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm-1.2 11.4L5.3 9.9l1.2-1.2 2.3 2.3 4.7-4.7 1.2 1.2-5.9 5.9Z" }) : tone === "urgent" ? /* @__PURE__ */ jsx("path", { d: "M10 2.5 1.5 17.5h17L10 2.5Zm.9 12.6H9.1v-1.8h1.8v1.8Zm0-3.2H9.1V7.6h1.8v4.3Z" }) : tone === "todo" || tone === "waiting" || tone === "paused" ? /* @__PURE__ */ jsx("path", { d: "M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 14.4a6.4 6.4 0 1 1 0-12.8 6.4 6.4 0 0 1 0 12.8Zm.8-10.4H9.2v4.7l3.6 2.2.8-1.3-2.8-1.7V6Z" }) : tone === "off" ? /* @__PURE__ */ jsx(
      "path",
      {
        fillRule: "evenodd",
        d: "M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm-4 7.1v1.8h8V9.1H6Z"
      }
    ) : /* @__PURE__ */ jsx("path", { d: "M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm.9 12.2H9.1V9.1h1.8v5.1Zm0-6.6H9.1V5.8h1.8v1.8Z" });
    return /* @__PURE__ */ jsx(
      "svg",
      {
        viewBox: "0 0 20 20",
        width: "18",
        height: "18",
        "aria-hidden": "true",
        focusable: "false",
        children: glyph
      }
    );
  }
  function connectionStatus(data) {
    if (data.siteChanged) return ["urgent", (0, import_i18n.__)("Address changed", "inth-com")];
    if (data.connected) return ["on", (0, import_i18n.__)("Connected", "inth-com")];
    return ["off", (0, import_i18n.__)("Account disconnected", "inth-com")];
  }
  function integrationStatusLabel(tone) {
    if (tone === "on") return (0, import_i18n.__)("On", "inth-com");
    if (tone === "off") return (0, import_i18n.__)("Off", "inth-com");
    if (tone === "paused") return (0, import_i18n.__)("Paused until you reconnect", "inth-com");
    return (0, import_i18n.__)("Banner off", "inth-com");
  }
  function Status({ tone, children }) {
    return /* @__PURE__ */ jsxs("span", { className: "inth-status", "data-tone": tone, children: [
      /* @__PURE__ */ jsx(StatusIcon, { tone }),
      /* @__PURE__ */ jsx("span", { children })
    ] });
  }
  function Panel({
    id,
    title,
    aside,
    className = "",
    children
  }) {
    return /* @__PURE__ */ jsx("section", { "aria-labelledby": id, className: `inth-card ${className}`, children: /* @__PURE__ */ jsxs(import_components.Card, { children: [
      /* @__PURE__ */ jsxs(import_components.CardHeader, { children: [
        /* @__PURE__ */ jsx("h2", { id, className: "inth-card-title", children: title }),
        aside
      ] }),
      /* @__PURE__ */ jsx(import_components.CardBody, { children })
    ] }) });
  }
  function ActionNotice({
    notice,
    onDismiss
  }) {
    const ref = (0, import_element2.useRef)(null);
    (0, import_element2.useEffect)(() => {
      if (notice.undo) ref.current?.focus();
    }, [notice.undo]);
    return /* @__PURE__ */ jsx(
      "div",
      {
        ref,
        tabIndex: notice.undo ? -1 : void 0,
        role: notice.error ? "alert" : "status",
        className: "inth-action-notice",
        children: /* @__PURE__ */ jsxs(
          import_components.Notice,
          {
            status: notice.error ? "error" : "success",
            onRemove: onDismiss,
            politeness: notice.error ? "assertive" : "polite",
            children: [
              /* @__PURE__ */ jsx("p", { children: notice.message }),
              notice.undo && /* @__PURE__ */ jsx(
                ActionForm,
                {
                  action: "undo_integration",
                  fields: [["undo", notice.undo]],
                  children: /* @__PURE__ */ jsx(import_components.Button, { variant: "secondary", type: "submit", size: "compact", children: (0, import_i18n.__)("Undo", "inth-com") })
                }
              )
            ]
          }
        )
      }
    );
  }
  function Footer() {
    return /* @__PURE__ */ jsxs("footer", { className: "inth-footer", children: [
      /* @__PURE__ */ jsx("p", { children: (0, import_i18n.__)(
        "An Inth account is required; service plan limits and charges may apply.",
        "inth-com"
      ) }),
      /* @__PURE__ */ jsxs("p", { children: [
        /* @__PURE__ */ jsx("a", { href: "https://inth.com/legals/privacy-policy", children: (0, import_i18n.__)("Inth privacy policy", "inth-com") }),
        " \xB7 ",
        /* @__PURE__ */ jsx("a", { href: "https://inth.com/legals/terms-and-conditions", children: (0, import_i18n.__)("Inth terms", "inth-com") })
      ] })
    ] });
  }

  // admin/dashboard.tsx
  function GetStarted() {
    return /* @__PURE__ */ jsxs(
      Panel,
      {
        id: "inth-connection-heading",
        title: (0, import_i18n2.__)("Get started with Inth", "inth-com"),
        className: "inth-welcome",
        children: [
          /* @__PURE__ */ jsx("p", { className: "inth-lede", children: (0, import_i18n2.__)(
            "Sign in or create an Inth account, choose a project, then return here to enable your banner.",
            "inth-com"
          ) }),
          /* @__PURE__ */ jsxs("ol", { className: "inth-steps", children: [
            /* @__PURE__ */ jsxs("li", { "data-state": "current", children: [
              /* @__PURE__ */ jsx("strong", { children: (0, import_i18n2.__)("Connect your Inth project", "inth-com") }),
              /* @__PURE__ */ jsx("span", { children: (0, import_i18n2.__)("Inth registers this website address for you.", "inth-com") })
            ] }),
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("strong", { children: (0, import_i18n2.__)("Review consent and integration settings", "inth-com") }),
              /* @__PURE__ */ jsx("span", { children: (0, import_i18n2.__)(
                "Turn on the banner and add the tools your site uses.",
                "inth-com"
              ) })
            ] }),
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("strong", { children: (0, import_i18n2.__)("Test a visitor choice", "inth-com") }),
              /* @__PURE__ */ jsx("span", { children: (0, import_i18n2.__)(
                "Make a choice on your website and find its saved record in Inth.",
                "inth-com"
              ) })
            ] })
          ] }),
          /* @__PURE__ */ jsx(ActionButton, { action: "connect", variant: "primary", children: (0, import_i18n2.__)("Connect to Inth", "inth-com") })
        ]
      }
    );
  }
  function setupSteps(data, projectName) {
    const { settings, integrations, urls } = data;
    const count = integrations.length;
    return [
      data.siteChanged ? {
        tone: "urgent",
        label: (0, import_i18n2.__)("Action needed", "inth-com"),
        text: (0, import_i18n2.__)(
          "Your website address has changed. Reconnect to Inth.",
          "inth-com"
        )
      } : {
        tone: "done",
        label: (0, import_i18n2.__)("Done", "inth-com"),
        text: data.connected ? (
          /* translators: %s: Inth project name */
          (0, import_i18n2.sprintf)((0, import_i18n2.__)("Connected to %s.", "inth-com"), projectName)
        ) : (
          /* translators: %s: Inth project name */
          (0, import_i18n2.sprintf)(
            (0, import_i18n2.__)(
              "Set up with %s. The account is disconnected, so saved settings stay in use.",
              "inth-com"
            ),
            projectName
          )
        )
      },
      data.siteChanged && settings.enabled ? {
        tone: "paused",
        label: (0, import_i18n2.__)("Paused", "inth-com"),
        text: (0, import_i18n2.__)(
          "The consent banner is paused until you reconnect this address.",
          "inth-com"
        )
      } : settings.enabled ? {
        tone: "done",
        label: (0, import_i18n2.__)("Done", "inth-com"),
        text: (0, import_i18n2.__)("The consent banner is on.", "inth-com")
      } : {
        tone: "todo",
        label: (0, import_i18n2.__)("To do", "inth-com"),
        text: (0, import_i18n2.__)(
          "Turn on the consent banner so visitors can make a choice.",
          "inth-com"
        ),
        action: [urls.settings, (0, import_i18n2.__)("Open Settings", "inth-com")]
      },
      count ? {
        tone: "done",
        label: (0, import_i18n2.__)("Done", "inth-com"),
        text: (0, import_i18n2.sprintf)(
          /* translators: %d: Number of added integrations */
          (0, import_i18n2._n)(
            "%d integration waits for consent.",
            "%d integrations wait for consent.",
            count,
            "inth-com"
          ),
          count
        )
      } : {
        tone: "optional",
        label: (0, import_i18n2.__)("Optional", "inth-com"),
        text: (0, import_i18n2.__)(
          "Add the analytics and ad tools your site uses so they wait for consent.",
          "inth-com"
        ),
        action: [
          `${urls.integrations}&add-integration=1`,
          (0, import_i18n2.__)("Add integration", "inth-com")
        ]
      },
      {
        tone: "check",
        label: (0, import_i18n2.__)("Check", "inth-com"),
        text: (0, import_i18n2.__)(
          "Test reject, accept and withdrawal on your website, then find the record in Inth.",
          "inth-com"
        ),
        action: [urls.home, (0, import_i18n2.__)("Visit site", "inth-com")]
      }
    ];
  }
  function DashboardPage() {
    const data = useAdmin();
    const { project, settings, integrations, catalogue, urls } = data;
    if (!project) return /* @__PURE__ */ jsx(GetStarted, {});
    const count = integrations.length;
    const steps = setupSteps(data, project.projectName);
    const done = steps.slice(0, 3).filter((step) => step.tone === "done").length;
    const status = connectionStatus(data);
    return /* @__PURE__ */ jsxs("div", { className: "inth-grid", children: [
      /* @__PURE__ */ jsxs(
        Panel,
        {
          id: "inth-progress-heading",
          title: (0, import_i18n2.__)("Setup", "inth-com"),
          className: "inth-span-8",
          aside: /* @__PURE__ */ jsx("span", {
            className: "inth-count",
            /* translators: 1: Completed setup steps. 2: Total setup steps. */
            children: (0, import_i18n2.sprintf)((0, import_i18n2.__)("%1$d of %2$d done", "inth-com"), done, 3)
          }),
          children: [
            /* @__PURE__ */ jsx(
              "div",
              {
                className: "inth-meter",
                role: "progressbar",
                "aria-valuemin": 0,
                "aria-valuemax": 3,
                "aria-valuenow": done,
                "aria-label": (0, import_i18n2.__)("Setup progress", "inth-com"),
                children: /* @__PURE__ */ jsx("span", { style: { width: `${done / 3 * 100}%` } })
              }
            ),
            /* @__PURE__ */ jsx("ul", { className: "inth-tasks", children: steps.map((step) => /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx(Status, { tone: step.tone, children: step.label }),
              /* @__PURE__ */ jsx("span", { className: "inth-task-text", children: step.text }),
              step.action && /* @__PURE__ */ jsx(import_components2.Button, { variant: "link", href: step.action[0], children: step.action[1] })
            ] }, step.text)) })
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        Panel,
        {
          id: "inth-connection-heading",
          title: (0, import_i18n2.__)("Connection", "inth-com"),
          className: "inth-span-4",
          aside: /* @__PURE__ */ jsx(Status, { tone: status[0], children: status[1] }),
          children: [
            data.siteChanged && /* @__PURE__ */ jsx("div", { role: "alert", children: /* @__PURE__ */ jsxs(import_components2.Notice, { status: "error", isDismissible: false, children: [
              /* @__PURE__ */ jsx("p", { children: (0, import_i18n2.__)(
                "Your website address has changed. Consent controls and configured integrations will stay off here until you reconnect to Inth.",
                "inth-com"
              ) }),
              /* @__PURE__ */ jsxs("p", { children: [
                (0, import_i18n2.__)("Current website:", "inth-com"),
                " ",
                /* @__PURE__ */ jsx("code", { children: data.currentSiteUrl })
              ] })
            ] }) }),
            /* @__PURE__ */ jsxs("dl", { className: "inth-facts", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("dt", { children: (0, import_i18n2.__)("Website", "inth-com") }),
                /* @__PURE__ */ jsx("dd", { children: project.siteUrl })
              ] }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("dt", { children: (0, import_i18n2.__)("Inth project", "inth-com") }),
                /* @__PURE__ */ jsx("dd", { children: project.projectName })
              ] })
            ] }),
            !data.siteChanged && /* @__PURE__ */ jsx("p", { className: "inth-help", children: data.connected ? (0, import_i18n2.__)(
              "Check connection verifies account access. It does not test the visitor banner.",
              "inth-com"
            ) : (0, import_i18n2.__)(
              "Your saved consent settings remain available. Reconnect to update the project configuration.",
              "inth-com"
            ) }),
            data.connected && !data.siteChanged ? /* @__PURE__ */ jsx(ActionButton, { action: "refresh", children: (0, import_i18n2.__)("Check connection", "inth-com") }) : /* @__PURE__ */ jsx(
              ActionButton,
              {
                action: "connect",
                variant: data.siteChanged ? "primary" : "secondary",
                children: (0, import_i18n2.__)("Reconnect to Inth", "inth-com")
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        Panel,
        {
          id: "inth-integrations-summary-heading",
          title: (0, import_i18n2.__)("Integrations", "inth-com"),
          className: "inth-span-6",
          aside: /* @__PURE__ */ jsx("span", { className: "inth-count", children: (0, import_i18n2.sprintf)(
            /* translators: %d: Number of added integrations */
            (0, import_i18n2._n)("%d added", "%d added", count, "inth-com"),
            count
          ) }),
          children: [
            !settings.enabled && count > 0 && /* @__PURE__ */ jsx(import_components2.Notice, { status: "warning", isDismissible: false, children: (0, import_i18n2.__)(
              "Integrations stay off until you enable the banner in Settings.",
              "inth-com"
            ) }),
            count ? /* @__PURE__ */ jsx("ul", { className: "inth-rows", children: integrations.map((integration) => {
              const tone = integrationTone(
                integration,
                settings.enabled,
                data.siteChanged
              );
              return /* @__PURE__ */ jsxs("li", { children: [
                /* @__PURE__ */ jsx("span", { className: "inth-row-name", children: catalogue[integration.vendor]?.label ?? integration.vendor }),
                /* @__PURE__ */ jsx(Status, { tone, children: integrationStatusLabel(tone) })
              ] }, integration.vendor);
            }) }) : /* @__PURE__ */ jsx("p", { className: "inth-empty", children: (0, import_i18n2.__)(
              "No integrations yet. Add analytics, ads and chat tools so they load only after visitors agree.",
              "inth-com"
            ) }),
            /* @__PURE__ */ jsx(
              import_components2.Button,
              {
                variant: "secondary",
                href: urls.integrations,
                __next40pxDefaultSize: true,
                children: (0, import_i18n2.__)("Manage integrations", "inth-com")
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        Panel,
        {
          id: "inth-verify-heading",
          title: (0, import_i18n2.__)("Verify your setup", "inth-com"),
          className: "inth-span-6",
          children: [
            /* @__PURE__ */ jsxs("ol", { className: "inth-checklist", children: [
              /* @__PURE__ */ jsx("li", { children: (0, import_i18n2.__)("Save settings and purge your page cache.", "inth-com") }),
              /* @__PURE__ */ jsx("li", { children: (0, import_i18n2.__)(
                "Visit your site in a private window. Test reject, accept and withdrawal.",
                "inth-com"
              ) }),
              /* @__PURE__ */ jsx("li", { children: (0, import_i18n2.__)(
                "Check that visitors can reopen choices via the footer Privacy settings link or a custom #inth-preferences menu link.",
                "inth-com"
              ) }),
              /* @__PURE__ */ jsx("li", { children: (0, import_i18n2.__)(
                "Open Inth and check that the visitor choice was saved.",
                "inth-com"
              ) })
            ] }),
            /* @__PURE__ */ jsx("p", { className: "inth-help", children: (0, import_i18n2.__)(
              "Exclude Inth scripts and consent-gated tags from JavaScript delay, combination and optimization.",
              "inth-com"
            ) })
          ]
        }
      )
    ] });
  }

  // admin/integrations.tsx
  var import_components3 = __toESM(require_components(), 1);
  var import_element3 = __toESM(require_element(), 1);
  var import_i18n3 = __toESM(require_i18n(), 1);
  var coarsePointer = () => window.matchMedia("(pointer: coarse)").matches;
  function categoryLabels() {
    return {
      necessary: (0, import_i18n3.__)("Consent sync", "inth-com"),
      analytics: (0, import_i18n3.__)("Analytics", "inth-com"),
      marketing: (0, import_i18n3.__)("Marketing", "inth-com"),
      functionality: (0, import_i18n3.__)("Functionality", "inth-com"),
      experience: (0, import_i18n3.__)("Experience", "inth-com"),
      either: (0, import_i18n3.__)("Analytics or Marketing", "inth-com"),
      and: (0, import_i18n3.__)(" and ", "inth-com")
    };
  }
  function vendorCategory(vendor, values = {}) {
    return categoryLabel(vendorRequirement(vendor, values), categoryLabels());
  }
  function syncUrl(editing, picking) {
    const url = new URL(window.location.href);
    for (const key of [
      "integration",
      "add-integration",
      "add",
      "focus-integration"
    ])
      url.searchParams.delete(key);
    if (editing) url.searchParams.set("integration", editing);
    else if (picking) url.searchParams.set("add-integration", "1");
    window.history.replaceState(window.history.state, "", url);
  }
  function focusById(id) {
    window.requestAnimationFrame(() => document.getElementById(id)?.focus());
  }
  function fieldId(vendor, field) {
    return `inth-field-${vendor.key}-${field.name}`;
  }
  function FieldControl({
    vendor,
    field,
    value,
    error,
    readOnly,
    onChange,
    onBlur
  }) {
    const id = fieldId(vendor, field);
    const errorText = error ? /* @__PURE__ */ jsx("p", { id: `${id}-error`, className: "inth-field-error", "data-inth-error": true, children: error }) : null;
    if (field.kind === "toggle") {
      return /* @__PURE__ */ jsx("div", { className: "inth-field", children: /* @__PURE__ */ jsx(
        import_components3.ToggleControl,
        {
          __nextHasNoMarginBottom: true,
          label: field.label,
          help: field.help,
          checked: value === true,
          disabled: readOnly,
          onChange: (checked) => onChange(checked)
        }
      ) });
    }
    if (field.kind === "choice") {
      return /* @__PURE__ */ jsxs("div", { className: "inth-field", children: [
        /* @__PURE__ */ jsx(
          import_components3.RadioControl,
          {
            label: field.label,
            help: field.help,
            selected: String(value),
            options: (field.options ?? []).map((option) => ({
              label: option.label,
              value: option.value
            })),
            disabled: readOnly,
            onChange: (next) => onChange(next)
          }
        ),
        errorText
      ] });
    }
    return /* @__PURE__ */ jsxs("div", { className: "inth-field", children: [
      /* @__PURE__ */ jsx(
        import_components3.TextControl,
        {
          __nextHasNoMarginBottom: true,
          __next40pxDefaultSize: true,
          id,
          label: field.label,
          help: field.help,
          value: String(value),
          type: field.format === "url" ? "url" : "text",
          inputMode: field.format === "integer" ? "numeric" : void 0,
          placeholder: field.placeholder,
          required: field.required !== false,
          pattern: field.htmlPattern,
          maxLength: field.maxLength ?? 512,
          autoComplete: "off",
          autoCapitalize: "off",
          spellCheck: false,
          readOnly,
          "aria-invalid": error ? "true" : "false",
          "aria-describedby": `${error ? `${id}-error ` : ""}${id}__help`,
          onChange: (next) => onChange(next),
          onBlur
        }
      ),
      errorText
    ] });
  }
  function editorCopy(vendor, saved) {
    const sync = vendor.role === "consent-sync";
    return {
      title: saved ? (
        /* translators: %s: Name of the integration */
        (0, import_i18n3.sprintf)((0, import_i18n3.__)("Edit %s", "inth-com"), vendor.label)
      ) : (
        /* translators: %s: Name of the integration */
        (0, import_i18n3.sprintf)((0, import_i18n3.__)("Add %s", "inth-com"), vendor.label)
      ),
      load: sync ? (
        /* translators: %s: Name of the consent platform */
        (0, import_i18n3.sprintf)((0, import_i18n3.__)("Sync choices with %s", "inth-com"), vendor.label)
      ) : (
        /* translators: %s: Name of the integration */
        (0, import_i18n3.sprintf)((0, import_i18n3.__)("Load %s", "inth-com"), vendor.label)
      ),
      loadHelp: sync ? (0, import_i18n3.__)(
        "Turn off to stop syncing choices. Your existing Zaraz installation still follows its own configuration.",
        "inth-com"
      ) : (0, import_i18n3.__)("Turn off to keep these settings without loading it.", "inth-com"),
      confirmation: sync ? (0, import_i18n3.__)(
        "I mapped optional tools to their consent purposes and disabled automatic pageviews in my existing Zaraz installation.",
        "inth-com"
      ) : (
        /* translators: %s: Name of the integration */
        (0, import_i18n3.sprintf)(
          (0, import_i18n3.__)(
            "I removed any other %s code from my theme, plugins and tag manager.",
            "inth-com"
          ),
          vendor.label
        )
      ),
      confirmationHelp: sync ? (0, import_i18n3.__)(
        "Keep Zaraz installed. This bridge forwards visitor choices to the purposes you configured there.",
        "inth-com"
      ) : void 0,
      confirmationError: sync ? (0, import_i18n3.__)(
        "Confirm the purpose mapping and automatic pageview settings in Zaraz.",
        "inth-com"
      ) : (0, import_i18n3.__)("Confirm that you removed the other installation.", "inth-com")
    };
  }
  function ConfirmationField({
    label,
    help,
    error,
    checked,
    disabled,
    onChange
  }) {
    return /* @__PURE__ */ jsxs("div", { className: "inth-field inth-confirmation", children: [
      /* @__PURE__ */ jsx(
        import_components3.CheckboxControl,
        {
          __nextHasNoMarginBottom: true,
          label,
          checked,
          disabled,
          required: true,
          "aria-invalid": error ? "true" : "false",
          "aria-describedby": [help ? "inth-confirm-help" : "", error ? "inth-confirm-error" : ""].filter(Boolean).join(" ") || void 0,
          onChange
        }
      ),
      help && /* @__PURE__ */ jsx("p", { id: "inth-confirm-help", className: "inth-help", children: help }),
      error && /* @__PURE__ */ jsx("p", { id: "inth-confirm-error", className: "inth-field-error", "data-inth-error": true, children: error })
    ] });
  }
  function IntegrationEditor({
    vendor,
    saved,
    draft,
    onCancel
  }) {
    const ownDraft = draft?.vendor === vendor.key ? draft : null;
    const [values, setValues] = (0, import_element3.useState)(
      () => initialValues(vendor, saved, ownDraft)
    );
    const [enabled, setEnabled] = (0, import_element3.useState)(
      ownDraft ? ownDraft.enabled : saved?.enabled ?? true
    );
    const [confirmed, setConfirmed] = (0, import_element3.useState)(false);
    const [errors, setErrors] = (0, import_element3.useState)(
      ownDraft?.errors ?? {}
    );
    const [submitting, setSubmitting] = (0, import_element3.useState)(false);
    const formRef = (0, import_element3.useRef)(null);
    const copy = editorCopy(vendor, Boolean(saved));
    const confirm = needsConfirmation(vendor, values, saved);
    (0, import_element3.useEffect)(() => {
      const form = formRef.current;
      if (!form) return;
      const invalid = form.querySelector('[aria-invalid="true"]');
      const first = form.querySelector(
        'input[type="text"], input[type="url"]'
      );
      const target = invalid ?? (coarsePointer() ? document.getElementById(`inth-name-${vendor.key}`) : first);
      target?.focus();
    }, [vendor.key]);
    (0, import_element3.useEffect)(() => {
      const onPageShow = (event) => {
        if (event.persisted && submitting) window.location.reload();
      };
      window.addEventListener("pageshow", onPageShow);
      return () => window.removeEventListener("pageshow", onPageShow);
    }, [submitting]);
    const setValue = (field, value) => {
      setValues((current) => ({ ...current, [field.name]: value }));
      if (errors[field.name]) {
        setErrors((current) => ({
          ...current,
          [field.name]: validateField(field, value)
        }));
      }
    };
    const blur = (field) => {
      if (field.kind !== "text") return;
      const value = normalizeText(field, String(values[field.name] ?? ""));
      setValues((current) => ({ ...current, [field.name]: value }));
      if (value)
        setErrors((current) => ({
          ...current,
          [field.name]: validateField(field, value)
        }));
    };
    const submit = (event) => {
      if (submitting) {
        event.preventDefault();
        return;
      }
      const next = editorErrors(
        vendor,
        values,
        confirm && !confirmed ? copy.confirmationError : ""
      );
      setErrors(next);
      if (Object.keys(next).length) {
        event.preventDefault();
        window.requestAnimationFrame(
          () => formRef.current?.querySelector('[aria-invalid="true"]')?.focus()
        );
        return;
      }
      setSubmitting(true);
    };
    const hidden = editorFields(vendor, values, enabled, confirm && confirmed);
    return /* @__PURE__ */ jsxs("div", { className: "inth-editor", children: [
      /* @__PURE__ */ jsxs(
        ActionForm,
        {
          action: "save_integration",
          label: copy.title,
          fields: hidden,
          onSubmit: submit,
          busy: submitting,
          noValidate: true,
          formRef,
          className: "inth-editor-form",
          children: [
            /* @__PURE__ */ jsx("p", { className: "inth-help", children: vendor.hint }),
            errors.form && /* @__PURE__ */ jsx("div", { role: "alert", children: /* @__PURE__ */ jsx(import_components3.Notice, { status: "error", isDismissible: false, children: errors.form }) }),
            vendor.fields.map((field) => /* @__PURE__ */ jsx(
              FieldControl,
              {
                vendor,
                field,
                value: values[field.name] ?? "",
                error: errors[field.name] ?? "",
                readOnly: submitting,
                onChange: (value) => setValue(field, value),
                onBlur: () => blur(field)
              },
              field.name
            )),
            /* @__PURE__ */ jsxs("div", { className: "inth-category", children: [
              /* @__PURE__ */ jsxs("p", { children: [
                /* @__PURE__ */ jsx("strong", { children: (0, import_i18n3.__)("Consent category:", "inth-com") }),
                " ",
                /* @__PURE__ */ jsx("span", { children: vendorCategory(vendor, values) })
              ] }),
              /* @__PURE__ */ jsx("p", { className: "inth-help", children: vendor.loadNote })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "inth-field", children: /* @__PURE__ */ jsx(
              import_components3.ToggleControl,
              {
                __nextHasNoMarginBottom: true,
                label: copy.load,
                help: copy.loadHelp,
                checked: enabled,
                disabled: submitting,
                onChange: setEnabled
              }
            ) }),
            confirm && /* @__PURE__ */ jsx(
              ConfirmationField,
              {
                label: copy.confirmation,
                help: copy.confirmationHelp,
                error: errors.tracker_confirmed ?? "",
                checked: confirmed,
                disabled: submitting,
                onChange: (checked) => {
                  setConfirmed(checked);
                  if (checked)
                    setErrors((current) => ({
                      ...current,
                      tracker_confirmed: ""
                    }));
                }
              }
            ),
            /* @__PURE__ */ jsxs("div", { className: "inth-form-actions", children: [
              /* @__PURE__ */ jsx(
                import_components3.Button,
                {
                  variant: "primary",
                  type: "submit",
                  disabled: submitting,
                  accessibleWhenDisabled: true,
                  __next40pxDefaultSize: true,
                  children: submitting ? (0, import_i18n3.__)("Saving\u2026", "inth-com") : saved ? (0, import_i18n3.__)("Save changes", "inth-com") : copy.title
                }
              ),
              /* @__PURE__ */ jsx(
                import_components3.Button,
                {
                  variant: "secondary",
                  disabled: submitting,
                  onClick: onCancel,
                  __next40pxDefaultSize: true,
                  children: (0, import_i18n3.__)("Cancel", "inth-com")
                }
              )
            ] })
          ]
        }
      ),
      saved && /* @__PURE__ */ jsx(
        ActionForm,
        {
          action: "remove_integration",
          fields: [["vendor", vendor.key]],
          className: "inth-remove-form",
          children: /* @__PURE__ */ jsx(
            import_components3.Button,
            {
              variant: "link",
              isDestructive: true,
              type: "submit",
              disabled: submitting,
              "aria-label": (
                /* translators: %s: Name of the integration */
                (0, import_i18n3.sprintf)((0, import_i18n3.__)("Remove %s", "inth-com"), vendor.label)
              ),
              children: (0, import_i18n3.__)("Remove", "inth-com")
            }
          )
        }
      )
    ] });
  }
  function VendorPicker({
    vendors,
    configured,
    onChoose,
    onClose
  }) {
    const [query, setQuery] = (0, import_element3.useState)("");
    const ref = (0, import_element3.useRef)(null);
    const matches = filterVendors(
      vendors,
      query,
      (vendor) => `${vendor.hint} ${vendorCategory(vendor)}`
    );
    (0, import_element3.useEffect)(() => {
      const target = coarsePointer() ? document.getElementById("inth-picker-heading") : ref.current?.querySelector('input[type="search"]');
      target?.focus();
    }, []);
    const keydown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      const root = ref.current;
      if (!root) return;
      const search = root.querySelector('input[type="search"]');
      const tools = [
        ...root.querySelectorAll(
          '[data-inth-tool]:not([aria-disabled="true"])'
        )
      ];
      if (!tools.length) return;
      event.preventDefault();
      const index = tools.findIndex((tool) => tool === document.activeElement);
      if (event.key === "ArrowDown")
        tools[Math.min(index + 1, tools.length - 1)]?.focus();
      else if (index <= 0) search?.focus();
      else tools[index - 1]?.focus();
    };
    return /* @__PURE__ */ jsxs(
      "div",
      {
        ref,
        className: "inth-picker",
        role: "group",
        "aria-labelledby": "inth-picker-heading",
        onKeyDown: keydown,
        children: [
          /* @__PURE__ */ jsx("h3", { id: "inth-picker-heading", tabIndex: -1, children: (0, import_i18n3.__)("Add an integration", "inth-com") }),
          /* @__PURE__ */ jsx(
            import_components3.SearchControl,
            {
              __nextHasNoMarginBottom: true,
              label: (0, import_i18n3.__)("Search tools", "inth-com"),
              value: query,
              onChange: setQuery
            }
          ),
          /* @__PURE__ */ jsx("p", { className: "inth-help", "aria-live": "polite", "data-inth-count": true, children: matches.length === 0 ? (0, import_i18n3.__)(
            "No tools match your search. Try a different name or category.",
            "inth-com"
          ) : (0, import_i18n3.sprintf)(
            /* translators: %d: Number of tools matching the search */
            (0, import_i18n3._n)("%d tool", "%d tools", matches.length, "inth-com"),
            matches.length
          ) }),
          matches.length > 0 && /* @__PURE__ */ jsx("ul", { className: "inth-tools", "aria-label": (0, import_i18n3.__)("Tools", "inth-com"), children: matches.map((vendor) => {
            const added = configured.has(vendor.key);
            return /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(
              import_components3.Button,
              {
                className: "inth-tool",
                "data-inth-tool": true,
                disabled: added,
                accessibleWhenDisabled: true,
                onClick: () => onChoose(vendor.key),
                children: [
                  /* @__PURE__ */ jsx("span", { className: "inth-tool-name", children: vendor.label }),
                  /* @__PURE__ */ jsxs("span", { className: "inth-help", children: [
                    vendor.hint,
                    " \xB7 ",
                    vendorCategory(vendor)
                  ] }),
                  added && /* @__PURE__ */ jsx("span", { className: "inth-tool-added", children: (0, import_i18n3.__)("Added", "inth-com") })
                ]
              }
            ) }, vendor.key);
          }) }),
          /* @__PURE__ */ jsx("p", { className: "inth-help", children: (0, import_i18n3.__)(
            "Inth does not control tools that are not listed here. Remove them from your site, or make sure they wait for consent another way.",
            "inth-com"
          ) }),
          /* @__PURE__ */ jsx(import_components3.Button, { variant: "secondary", onClick: onClose, __next40pxDefaultSize: true, children: (0, import_i18n3.__)("Close", "inth-com") })
        ]
      }
    );
  }
  function IntegrationRow({
    vendor,
    integration,
    bannerEnabled,
    siteChanged,
    canEdit,
    open,
    onEdit
  }) {
    const tone = integration ? integrationTone(integration, bannerEnabled, siteChanged) : "off";
    return /* @__PURE__ */ jsxs("div", { className: "inth-integration-row", children: [
      /* @__PURE__ */ jsxs("div", { className: "inth-integration-summary", children: [
        /* @__PURE__ */ jsx("h3", { id: `inth-name-${vendor.key}`, tabIndex: -1, children: vendor.label }),
        /* @__PURE__ */ jsxs("p", { className: "inth-help", children: [
          vendorCategory(vendor, integration?.values),
          " \xB7",
          " ",
          integration && summarize(vendor, integration.values) || (0, import_i18n3.__)("Not saved yet", "inth-com")
        ] })
      ] }),
      /* @__PURE__ */ jsx(Status, { tone, children: integration ? integrationStatusLabel(tone) : (0, import_i18n3.__)("New", "inth-com") }),
      integration && /* @__PURE__ */ jsx(
        import_components3.Button,
        {
          id: `inth-edit-${vendor.key}`,
          variant: "secondary",
          size: "compact",
          disabled: !canEdit,
          accessibleWhenDisabled: true,
          "aria-expanded": open,
          "aria-label": (
            /* translators: %s: Name of the integration */
            (0, import_i18n3.sprintf)((0, import_i18n3.__)("Edit %s", "inth-com"), vendor.label)
          ),
          onClick: onEdit,
          children: (0, import_i18n3.__)("Edit", "inth-com")
        }
      )
    ] });
  }
  function initialEditing(data) {
    if (data.catalogue[data.view.editing]) return data.view.editing;
    if (data.draft && data.catalogue[data.draft.vendor]) return data.draft.vendor;
    return "";
  }
  function IntegrationsPage() {
    const data = useAdmin();
    const { catalogue, integrations, settings, view, draft, urls } = data;
    const [editing, setEditing] = (0, import_element3.useState)(() => initialEditing(data));
    const [picking, setPicking] = (0, import_element3.useState)(
      () => !initialEditing(data) && view.picking
    );
    const vendors = Object.values(catalogue).sort(
      (a, b) => a.label.localeCompare(b.label)
    );
    const configured = new Set(integrations.map((item) => item.vendor));
    const byVendor = new Map(integrations.map((item) => [item.vendor, item]));
    (0, import_element3.useEffect)(() => {
      if (view.focus === "add") focusById("inth-add-integration");
      else if (view.focus) focusById(`inth-edit-${view.focus}`);
    }, [view.focus]);
    (0, import_element3.useEffect)(() => syncUrl(editing, picking), [editing, picking]);
    if (!data.project) {
      return /* @__PURE__ */ jsx("div", { className: "inth-grid", children: /* @__PURE__ */ jsxs(
        Panel,
        {
          id: "inth-integrations-heading",
          title: (0, import_i18n3.__)("Integrations", "inth-com"),
          className: "inth-span-12",
          children: [
            /* @__PURE__ */ jsx("p", { children: (0, import_i18n3.__)("Connect to Inth before adding an integration.", "inth-com") }),
            /* @__PURE__ */ jsx(import_components3.Button, { variant: "primary", href: urls.dashboard, __next40pxDefaultSize: true, children: (0, import_i18n3.__)("Go to Dashboard", "inth-com") })
          ]
        }
      ) });
    }
    const closeEditor = () => {
      const key = editing;
      setEditing("");
      focusById(byVendor.has(key) ? `inth-edit-${key}` : "inth-add-integration");
    };
    const newVendor = editing && !byVendor.has(editing) ? catalogue[editing] : void 0;
    return /* @__PURE__ */ jsxs("div", { className: "inth-grid", children: [
      /* @__PURE__ */ jsxs(
        Panel,
        {
          id: "inth-integrations-heading",
          title: (0, import_i18n3.__)("Integrations", "inth-com"),
          className: "inth-span-8 inth-integrations",
          children: [
            /* @__PURE__ */ jsx("p", { className: "inth-lede", children: (0, import_i18n3.__)(
              "Add analytics, ads, chat and personalization tools here. Tracking tools load only after visitors allow their consent categories.",
              "inth-com"
            ) }),
            !settings.enabled && integrations.length > 0 && /* @__PURE__ */ jsxs(import_components3.Notice, { status: "warning", isDismissible: false, children: [
              (0, import_i18n3.__)(
                "Integrations stay off until you enable the banner in Consent settings.",
                "inth-com"
              ),
              " ",
              /* @__PURE__ */ jsx("a", { href: urls.settings, children: (0, import_i18n3.__)("Open Settings", "inth-com") })
            ] }),
            integrations.length === 0 && !newVendor ? /* @__PURE__ */ jsxs("p", { className: "inth-empty", children: [
              /* @__PURE__ */ jsx("strong", { children: (0, import_i18n3.__)("No integrations yet.", "inth-com") }),
              " ",
              (0, import_i18n3.__)(
                "Add a tool so it loads only after visitors agree.",
                "inth-com"
              )
            ] }) : /* @__PURE__ */ jsxs(
              "ul",
              {
                className: "inth-integration-list",
                "aria-label": (0, import_i18n3.__)("Added integrations", "inth-com"),
                children: [
                  integrations.map((integration) => {
                    const vendor = catalogue[integration.vendor];
                    if (!vendor) return null;
                    const open = editing === vendor.key;
                    return /* @__PURE__ */ jsxs("li", { children: [
                      /* @__PURE__ */ jsx(
                        IntegrationRow,
                        {
                          vendor,
                          integration,
                          bannerEnabled: settings.enabled,
                          siteChanged: data.siteChanged,
                          canEdit: !editing && !picking,
                          open,
                          onEdit: () => setEditing(vendor.key)
                        }
                      ),
                      open && /* @__PURE__ */ jsx(
                        IntegrationEditor,
                        {
                          vendor,
                          saved: integration,
                          draft,
                          onCancel: closeEditor
                        }
                      )
                    ] }, vendor.key);
                  }),
                  newVendor && /* @__PURE__ */ jsxs("li", { children: [
                    /* @__PURE__ */ jsx(
                      IntegrationRow,
                      {
                        vendor: newVendor,
                        bannerEnabled: settings.enabled,
                        siteChanged: data.siteChanged,
                        canEdit: false,
                        open: true,
                        onEdit: () => void 0
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      IntegrationEditor,
                      {
                        vendor: newVendor,
                        draft,
                        onCancel: closeEditor
                      }
                    )
                  ] })
                ]
              }
            ),
            picking ? /* @__PURE__ */ jsx(
              VendorPicker,
              {
                vendors,
                configured,
                onChoose: (key) => {
                  setPicking(false);
                  setEditing(key);
                },
                onClose: () => {
                  setPicking(false);
                  focusById("inth-add-integration");
                }
              }
            ) : editing ? /* @__PURE__ */ jsx("p", { className: "inth-help", children: (0, import_i18n3.__)(
              "Save or cancel this integration before editing another.",
              "inth-com"
            ) }) : /* @__PURE__ */ jsx(
              import_components3.Button,
              {
                id: "inth-add-integration",
                variant: "secondary",
                onClick: () => setPicking(true),
                __next40pxDefaultSize: true,
                children: (0, import_i18n3.__)("Add integration", "inth-com")
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsx(IntegrationsAside, {})
    ] });
  }
  function IntegrationsAside() {
    const { settings, siteChanged, urls } = useAdmin();
    return /* @__PURE__ */ jsxs(
      "aside",
      {
        className: "inth-span-4 inth-aside",
        "aria-label": (0, import_i18n3.__)("About integrations", "inth-com"),
        children: [
          /* @__PURE__ */ jsxs(
            Panel,
            {
              id: "inth-banner-status-heading",
              title: (0, import_i18n3.__)("Consent banner", "inth-com"),
              aside: siteChanged ? /* @__PURE__ */ jsx(Status, { tone: "paused", children: (0, import_i18n3.__)("Paused", "inth-com") }) : /* @__PURE__ */ jsx(Status, { tone: settings.enabled ? "on" : "off", children: settings.enabled ? (0, import_i18n3.__)("On", "inth-com") : (0, import_i18n3.__)("Off", "inth-com") }),
              children: [
                /* @__PURE__ */ jsx("p", { className: "inth-help", children: siteChanged ? (0, import_i18n3.__)(
                  "Your website address has changed. Integrations stay off until you reconnect on the Dashboard.",
                  "inth-com"
                ) : settings.enabled ? (0, import_i18n3.__)(
                  "Integrations load after visitors allow their consent categories.",
                  "inth-com"
                ) : (0, import_i18n3.__)(
                  "Integrations stay off until you enable the banner.",
                  "inth-com"
                ) }),
                /* @__PURE__ */ jsx(
                  import_components3.Button,
                  {
                    variant: "secondary",
                    href: siteChanged ? urls.dashboard : urls.settings,
                    __next40pxDefaultSize: true,
                    children: siteChanged ? (0, import_i18n3.__)("Open Dashboard", "inth-com") : (0, import_i18n3.__)("Open Settings", "inth-com")
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsx(
            Panel,
            {
              id: "inth-integration-tips-heading",
              title: (0, import_i18n3.__)("Before you add a tool", "inth-com"),
              children: /* @__PURE__ */ jsxs("ul", { className: "inth-checklist", children: [
                /* @__PURE__ */ jsx("li", { children: (0, import_i18n3.__)(
                  "Remove the same tool from your theme, other plugins or tag manager. Scripts added there keep running.",
                  "inth-com"
                ) }),
                /* @__PURE__ */ jsx("li", { children: (0, import_i18n3.__)(
                  "Inth does not control tools that are not listed. Make sure they wait for consent another way.",
                  "inth-com"
                ) }),
                /* @__PURE__ */ jsx("li", { children: (0, import_i18n3.__)(
                  "Purge your page cache after each change, then test in a private window.",
                  "inth-com"
                ) })
              ] })
            }
          )
        ]
      }
    );
  }

  // admin/settings.tsx
  var import_components4 = __toESM(require_components(), 1);
  var import_element4 = __toESM(require_element(), 1);
  var import_i18n4 = __toESM(require_i18n(), 1);
  function SettingsPage() {
    const data = useAdmin();
    const [enabled, setEnabled] = (0, import_element4.useState)(data.settings.enabled);
    const [footerLink, setFooterLink] = (0, import_element4.useState)(data.settings.footerLink);
    const [creditLink, setCreditLink] = (0, import_element4.useState)(data.settings.showCreditLink);
    if (!data.project) {
      return /* @__PURE__ */ jsx("div", { className: "inth-grid", children: /* @__PURE__ */ jsxs(
        Panel,
        {
          id: "inth-settings-heading",
          title: (0, import_i18n4.__)("Consent settings", "inth-com"),
          className: "inth-span-12",
          children: [
            /* @__PURE__ */ jsx("p", { children: (0, import_i18n4.__)("Connect to Inth before enabling the banner.", "inth-com") }),
            /* @__PURE__ */ jsx(
              import_components4.Button,
              {
                variant: "primary",
                href: data.urls.dashboard,
                __next40pxDefaultSize: true,
                children: (0, import_i18n4.__)("Go to Dashboard", "inth-com")
              }
            )
          ]
        }
      ) });
    }
    const status = connectionStatus(data);
    const fields = [["footer_link_present", "1"]];
    if (enabled) fields.push(["enabled", "1"]);
    if (footerLink) fields.push(["footer_link", "1"]);
    if (creditLink) fields.push(["show_credit_link", "1"]);
    return /* @__PURE__ */ jsxs("div", { className: "inth-grid", children: [
      /* @__PURE__ */ jsx(
        Panel,
        {
          id: "inth-settings-heading",
          title: (0, import_i18n4.__)("Consent settings", "inth-com"),
          className: "inth-span-8",
          children: /* @__PURE__ */ jsxs(
            ActionForm,
            {
              action: "save",
              fields,
              className: "inth-settings-form",
              children: [
                /* @__PURE__ */ jsx(
                  import_components4.ToggleControl,
                  {
                    __nextHasNoMarginBottom: true,
                    label: (0, import_i18n4.__)(
                      "Enable the consent banner and privacy settings",
                      "inth-com"
                    ),
                    help: (0, import_i18n4.__)(
                      "Shows the banner to visitors and loads integrations only after they agree.",
                      "inth-com"
                    ),
                    checked: enabled,
                    onChange: setEnabled
                  }
                ),
                /* @__PURE__ */ jsx(
                  import_components4.ToggleControl,
                  {
                    __nextHasNoMarginBottom: true,
                    label: (0, import_i18n4.__)(
                      "Show a Privacy settings link in the site footer",
                      "inth-com"
                    ),
                    help: (0, import_i18n4.__)(
                      "Adds a #inth-preferences link so visitors can reopen choices at any time. Turn off if you add a #inth-preferences link to your own menu.",
                      "inth-com"
                    ),
                    checked: footerLink,
                    onChange: setFooterLink
                  }
                ),
                /* @__PURE__ */ jsx(
                  import_components4.ToggleControl,
                  {
                    __nextHasNoMarginBottom: true,
                    label: (0, import_i18n4.__)(
                      "Show the Inth credit link on the consent banner (optional)",
                      "inth-com"
                    ),
                    checked: creditLink,
                    onChange: setCreditLink
                  }
                ),
                /* @__PURE__ */ jsx("div", { className: "inth-form-actions", children: /* @__PURE__ */ jsx(import_components4.Button, { variant: "primary", type: "submit", __next40pxDefaultSize: true, children: (0, import_i18n4.__)("Save settings", "inth-com") }) })
              ]
            }
          )
        }
      ),
      /* @__PURE__ */ jsxs(
        Panel,
        {
          id: "inth-account-heading",
          title: (0, import_i18n4.__)("Connection", "inth-com"),
          className: "inth-span-4",
          aside: /* @__PURE__ */ jsx(Status, { tone: status[0], children: status[1] }),
          children: [
            /* @__PURE__ */ jsxs("dl", { className: "inth-facts inth-facts-stacked", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("dt", { children: (0, import_i18n4.__)("Website", "inth-com") }),
                /* @__PURE__ */ jsx("dd", { children: data.project.siteUrl })
              ] }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("dt", { children: (0, import_i18n4.__)("Inth project", "inth-com") }),
                /* @__PURE__ */ jsx("dd", { children: data.project.projectName })
              ] })
            ] }),
            /* @__PURE__ */ jsx("p", { className: "inth-help", children: data.siteChanged ? (0, import_i18n4.__)(
              "Your website address has changed. Visitor controls are paused until you reconnect this address.",
              "inth-com"
            ) : data.connected ? (0, import_i18n4.__)(
              "Disconnecting removes account access from WordPress. Saved consent settings and visitor controls remain available.",
              "inth-com"
            ) : (0, import_i18n4.__)(
              "Your saved consent settings remain available. Reconnect to update the project configuration.",
              "inth-com"
            ) }),
            /* @__PURE__ */ jsxs("div", { className: "inth-actions", children: [
              /* @__PURE__ */ jsx(ActionButton, { action: "connect", children: (0, import_i18n4.__)("Reconnect to Inth", "inth-com") }),
              data.connected && /* @__PURE__ */ jsx(ActionButton, { action: "disconnect", variant: "tertiary", isDestructive: true, children: (0, import_i18n4.__)("Disconnect account", "inth-com") })
            ] })
          ]
        }
      )
    ] });
  }

  // admin/app.tsx
  function AdminApp({ data }) {
    const [noticeDismissed, setNoticeDismissed] = (0, import_element5.useState)(false);
    return /* @__PURE__ */ jsxs(AdminContext.Provider, { value: data, children: [
      data.notice && !noticeDismissed && /* @__PURE__ */ jsx(
        ActionNotice,
        {
          notice: data.notice,
          onDismiss: () => setNoticeDismissed(true)
        }
      ),
      data.page === "dashboard" && /* @__PURE__ */ jsx(DashboardPage, {}),
      data.page === "settings" && /* @__PURE__ */ jsx(SettingsPage, {}),
      data.page === "integrations" && /* @__PURE__ */ jsx(IntegrationsPage, {}),
      /* @__PURE__ */ jsx(Footer, {})
    ] });
  }

  // admin/main.tsx
  function mount() {
    const root = document.getElementById("inth-consent-admin-app");
    const data = window.inthConsentAdmin;
    if (!root || !data) return;
    root.replaceChildren();
    (0, import_element6.createRoot)(root).render(/* @__PURE__ */ jsx(AdminApp, { data }));
  }
  mount();
})();
