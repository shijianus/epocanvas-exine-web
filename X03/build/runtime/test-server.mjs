import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { Readable } from "node:stream";
// shared/generated/validate-frame.js
var validate_frame_default = validate20;
var schema32 = {
	"type": "object",
	"properties": {
		"v": { "const": "ECIPC/1" },
		"type": { "const": "hello" },
		"nonce": { "$ref": "#/$defs/hex32" },
		"mode": { "enum": ["local-interactive", "metadata-only"] }
	},
	"required": [
		"v",
		"type",
		"nonce",
		"mode"
	],
	"additionalProperties": false,
	"x-direction": "client-to-core"
};
var pattern4 = /* @__PURE__ */ new RegExp("^[0-9a-f]{64}(?![\\s\\S])", "u");
function validate21(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
	let vErrors = null;
	let errors = 0;
	const evaluated0 = validate21.evaluated;
	if (evaluated0.dynamicProps) evaluated0.props = void 0;
	if (evaluated0.dynamicItems) evaluated0.items = void 0;
	if (data && typeof data == "object" && !Array.isArray(data)) {
		if (data.v === void 0) {
			const err0 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "v" },
				message: "must have required property 'v'"
			};
			if (vErrors === null) vErrors = [err0];
			else vErrors.push(err0);
			errors++;
		}
		if (data.type === void 0) {
			const err1 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "type" },
				message: "must have required property 'type'"
			};
			if (vErrors === null) vErrors = [err1];
			else vErrors.push(err1);
			errors++;
		}
		if (data.nonce === void 0) {
			const err2 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "nonce" },
				message: "must have required property 'nonce'"
			};
			if (vErrors === null) vErrors = [err2];
			else vErrors.push(err2);
			errors++;
		}
		if (data.mode === void 0) {
			const err3 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "mode" },
				message: "must have required property 'mode'"
			};
			if (vErrors === null) vErrors = [err3];
			else vErrors.push(err3);
			errors++;
		}
		for (const key0 in data) if (!(key0 === "v" || key0 === "type" || key0 === "nonce" || key0 === "mode")) {
			const err4 = {
				instancePath,
				schemaPath: "#/additionalProperties",
				keyword: "additionalProperties",
				params: { additionalProperty: key0 },
				message: "must NOT have additional properties"
			};
			if (vErrors === null) vErrors = [err4];
			else vErrors.push(err4);
			errors++;
		}
		if (data.v !== void 0) {
			if ("ECIPC/1" !== data.v) {
				const err5 = {
					instancePath: instancePath + "/v",
					schemaPath: "#/properties/v/const",
					keyword: "const",
					params: { allowedValue: "ECIPC/1" },
					message: "must be equal to constant"
				};
				if (vErrors === null) vErrors = [err5];
				else vErrors.push(err5);
				errors++;
			}
		}
		if (data.type !== void 0) {
			if ("hello" !== data.type) {
				const err6 = {
					instancePath: instancePath + "/type",
					schemaPath: "#/properties/type/const",
					keyword: "const",
					params: { allowedValue: "hello" },
					message: "must be equal to constant"
				};
				if (vErrors === null) vErrors = [err6];
				else vErrors.push(err6);
				errors++;
			}
		}
		if (data.nonce !== void 0) {
			let data2 = data.nonce;
			if (typeof data2 === "string") {
				if (!pattern4.test(data2)) {
					const err7 = {
						instancePath: instancePath + "/nonce",
						schemaPath: "#/$defs/hex32/pattern",
						keyword: "pattern",
						params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
						message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err7];
					else vErrors.push(err7);
					errors++;
				}
			} else {
				const err8 = {
					instancePath: instancePath + "/nonce",
					schemaPath: "#/$defs/hex32/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err8];
				else vErrors.push(err8);
				errors++;
			}
		}
		if (data.mode !== void 0) {
			let data3 = data.mode;
			if (!(data3 === "local-interactive" || data3 === "metadata-only")) {
				const err9 = {
					instancePath: instancePath + "/mode",
					schemaPath: "#/properties/mode/enum",
					keyword: "enum",
					params: { allowedValues: schema32.properties.mode.enum },
					message: "must be equal to one of the allowed values"
				};
				if (vErrors === null) vErrors = [err9];
				else vErrors.push(err9);
				errors++;
			}
		}
	} else {
		const err10 = {
			instancePath,
			schemaPath: "#/type",
			keyword: "type",
			params: { type: "object" },
			message: "must be object"
		};
		if (vErrors === null) vErrors = [err10];
		else vErrors.push(err10);
		errors++;
	}
	validate21.errors = vErrors;
	return errors === 0;
}
validate21.evaluated = {
	"props": true,
	"dynamicProps": false,
	"dynamicItems": false
};
var schema34 = {
	"type": "object",
	"properties": {
		"v": { "const": "ECIPC/1" },
		"ipc_session_id": { "$ref": "#/$defs/hex32" },
		"runtime_id": { "$ref": "#/$defs/uuid4" },
		"account_epoch": { "$ref": "#/$defs/u64" },
		"type": { "const": "hello-result" },
		"nonce": { "$ref": "#/$defs/hex32" },
		"mode": { "enum": ["local-interactive", "metadata-only"] }
	},
	"required": [
		"v",
		"ipc_session_id",
		"runtime_id",
		"account_epoch",
		"type",
		"nonce",
		"mode"
	],
	"additionalProperties": false,
	"x-direction": "core-to-client"
};
var pattern6 = /* @__PURE__ */ new RegExp("^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])", "u");
var pattern7 = /* @__PURE__ */ new RegExp("^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])", "u");
function validate23(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
	let vErrors = null;
	let errors = 0;
	const evaluated0 = validate23.evaluated;
	if (evaluated0.dynamicProps) evaluated0.props = void 0;
	if (evaluated0.dynamicItems) evaluated0.items = void 0;
	if (data && typeof data == "object" && !Array.isArray(data)) {
		if (data.v === void 0) {
			const err0 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "v" },
				message: "must have required property 'v'"
			};
			if (vErrors === null) vErrors = [err0];
			else vErrors.push(err0);
			errors++;
		}
		if (data.ipc_session_id === void 0) {
			const err1 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "ipc_session_id" },
				message: "must have required property 'ipc_session_id'"
			};
			if (vErrors === null) vErrors = [err1];
			else vErrors.push(err1);
			errors++;
		}
		if (data.runtime_id === void 0) {
			const err2 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "runtime_id" },
				message: "must have required property 'runtime_id'"
			};
			if (vErrors === null) vErrors = [err2];
			else vErrors.push(err2);
			errors++;
		}
		if (data.account_epoch === void 0) {
			const err3 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "account_epoch" },
				message: "must have required property 'account_epoch'"
			};
			if (vErrors === null) vErrors = [err3];
			else vErrors.push(err3);
			errors++;
		}
		if (data.type === void 0) {
			const err4 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "type" },
				message: "must have required property 'type'"
			};
			if (vErrors === null) vErrors = [err4];
			else vErrors.push(err4);
			errors++;
		}
		if (data.nonce === void 0) {
			const err5 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "nonce" },
				message: "must have required property 'nonce'"
			};
			if (vErrors === null) vErrors = [err5];
			else vErrors.push(err5);
			errors++;
		}
		if (data.mode === void 0) {
			const err6 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "mode" },
				message: "must have required property 'mode'"
			};
			if (vErrors === null) vErrors = [err6];
			else vErrors.push(err6);
			errors++;
		}
		for (const key0 in data) if (!(key0 === "v" || key0 === "ipc_session_id" || key0 === "runtime_id" || key0 === "account_epoch" || key0 === "type" || key0 === "nonce" || key0 === "mode")) {
			const err7 = {
				instancePath,
				schemaPath: "#/additionalProperties",
				keyword: "additionalProperties",
				params: { additionalProperty: key0 },
				message: "must NOT have additional properties"
			};
			if (vErrors === null) vErrors = [err7];
			else vErrors.push(err7);
			errors++;
		}
		if (data.v !== void 0) {
			if ("ECIPC/1" !== data.v) {
				const err8 = {
					instancePath: instancePath + "/v",
					schemaPath: "#/properties/v/const",
					keyword: "const",
					params: { allowedValue: "ECIPC/1" },
					message: "must be equal to constant"
				};
				if (vErrors === null) vErrors = [err8];
				else vErrors.push(err8);
				errors++;
			}
		}
		if (data.ipc_session_id !== void 0) {
			let data1 = data.ipc_session_id;
			if (typeof data1 === "string") {
				if (!pattern4.test(data1)) {
					const err9 = {
						instancePath: instancePath + "/ipc_session_id",
						schemaPath: "#/$defs/hex32/pattern",
						keyword: "pattern",
						params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
						message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err9];
					else vErrors.push(err9);
					errors++;
				}
			} else {
				const err10 = {
					instancePath: instancePath + "/ipc_session_id",
					schemaPath: "#/$defs/hex32/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err10];
				else vErrors.push(err10);
				errors++;
			}
		}
		if (data.runtime_id !== void 0) {
			let data2 = data.runtime_id;
			if (typeof data2 === "string") {
				if (!pattern6.test(data2)) {
					const err11 = {
						instancePath: instancePath + "/runtime_id",
						schemaPath: "#/$defs/uuid4/pattern",
						keyword: "pattern",
						params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])" },
						message: "must match pattern \"^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err11];
					else vErrors.push(err11);
					errors++;
				}
			} else {
				const err12 = {
					instancePath: instancePath + "/runtime_id",
					schemaPath: "#/$defs/uuid4/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err12];
				else vErrors.push(err12);
				errors++;
			}
		}
		if (data.account_epoch !== void 0) {
			let data3 = data.account_epoch;
			if (typeof data3 === "string") {
				if (!pattern7.test(data3)) {
					const err13 = {
						instancePath: instancePath + "/account_epoch",
						schemaPath: "#/$defs/u64/pattern",
						keyword: "pattern",
						params: { pattern: "^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])" },
						message: "must match pattern \"^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err13];
					else vErrors.push(err13);
					errors++;
				}
			} else {
				const err14 = {
					instancePath: instancePath + "/account_epoch",
					schemaPath: "#/$defs/u64/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err14];
				else vErrors.push(err14);
				errors++;
			}
		}
		if (data.type !== void 0) {
			if ("hello-result" !== data.type) {
				const err15 = {
					instancePath: instancePath + "/type",
					schemaPath: "#/properties/type/const",
					keyword: "const",
					params: { allowedValue: "hello-result" },
					message: "must be equal to constant"
				};
				if (vErrors === null) vErrors = [err15];
				else vErrors.push(err15);
				errors++;
			}
		}
		if (data.nonce !== void 0) {
			let data5 = data.nonce;
			if (typeof data5 === "string") {
				if (!pattern4.test(data5)) {
					const err16 = {
						instancePath: instancePath + "/nonce",
						schemaPath: "#/$defs/hex32/pattern",
						keyword: "pattern",
						params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
						message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err16];
					else vErrors.push(err16);
					errors++;
				}
			} else {
				const err17 = {
					instancePath: instancePath + "/nonce",
					schemaPath: "#/$defs/hex32/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err17];
				else vErrors.push(err17);
				errors++;
			}
		}
		if (data.mode !== void 0) {
			let data6 = data.mode;
			if (!(data6 === "local-interactive" || data6 === "metadata-only")) {
				const err18 = {
					instancePath: instancePath + "/mode",
					schemaPath: "#/properties/mode/enum",
					keyword: "enum",
					params: { allowedValues: schema34.properties.mode.enum },
					message: "must be equal to one of the allowed values"
				};
				if (vErrors === null) vErrors = [err18];
				else vErrors.push(err18);
				errors++;
			}
		}
	} else {
		const err19 = {
			instancePath,
			schemaPath: "#/type",
			keyword: "type",
			params: { type: "object" },
			message: "must be object"
		};
		if (vErrors === null) vErrors = [err19];
		else vErrors.push(err19);
		errors++;
	}
	validate23.errors = vErrors;
	return errors === 0;
}
validate23.evaluated = {
	"props": true,
	"dynamicProps": false,
	"dynamicItems": false
};
var schema39 = {
	"type": "object",
	"properties": {
		"v": { "const": "ECIPC/1" },
		"ipc_session_id": { "$ref": "#/$defs/hex32" },
		"runtime_id": { "$ref": "#/$defs/uuid4" },
		"account_epoch": { "$ref": "#/$defs/u64" },
		"type": { "const": "request" },
		"request_id": { "$ref": "#/$defs/request_id" },
		"method": { "enum": [
			"session.status",
			"account.login",
			"account.enroll",
			"account.recover",
			"account.unlock",
			"account.lock",
			"account.logout",
			"conversation.list",
			"message.read",
			"draft.save",
			"message.send",
			"operation.query",
			"operation.cancel",
			"attachment.import",
			"attachment.open",
			"attachment.export"
		] },
		"params": {}
	},
	"required": [
		"v",
		"ipc_session_id",
		"runtime_id",
		"account_epoch",
		"type",
		"request_id",
		"method",
		"params"
	],
	"additionalProperties": false,
	"oneOf": [
		{ "properties": {
			"method": { "const": "session.status" },
			"params": {
				"type": "object",
				"properties": {},
				"required": [],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "account.login" },
			"params": {
				"type": "object",
				"properties": {
					"source_origin": { "$ref": "#/$defs/origin" },
					"intent": { "enum": ["existing-device", "new-device"] }
				},
				"required": ["source_origin", "intent"],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "account.enroll" },
			"params": {
				"type": "object",
				"properties": { "login_handle": { "$ref": "#/$defs/hex32" } },
				"required": ["login_handle"],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "account.recover" },
			"params": {
				"type": "object",
				"properties": {
					"source_origin": { "$ref": "#/$defs/origin" },
					"recovery_mode": { "enum": ["full-material-import", "registered-recovery"] }
				},
				"required": ["source_origin", "recovery_mode"],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "account.unlock" },
			"params": {
				"type": "object",
				"properties": {},
				"required": [],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "account.lock" },
			"params": {
				"type": "object",
				"properties": {},
				"required": [],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "account.logout" },
			"params": {
				"type": "object",
				"properties": {},
				"required": [],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "conversation.list" },
			"params": {
				"type": "object",
				"properties": {
					"cursor": { "anyOf": [{
						"type": "string",
						"minLength": 1,
						"maxLength": 512
					}, { "type": "null" }] },
					"limit": {
						"type": "integer",
						"minimum": 1,
						"maximum": 100
					}
				},
				"required": ["cursor", "limit"],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "message.read" },
			"params": {
				"type": "object",
				"properties": {
					"conversation_handle": { "$ref": "#/$defs/hex32" },
					"message_handle": { "$ref": "#/$defs/hex32" }
				},
				"required": ["conversation_handle", "message_handle"],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "draft.save" },
			"params": {
				"type": "object",
				"properties": {
					"conversation_handle": { "$ref": "#/$defs/hex32" },
					"draft_handle": { "anyOf": [{ "$ref": "#/$defs/hex32" }, { "type": "null" }] },
					"expected_revision": { "anyOf": [{ "$ref": "#/$defs/u64" }, { "type": "null" }] },
					"text": {
						"type": "string",
						"maxLength": 8192,
						"x-maxUtf8Bytes": 8192,
						"description": "At most 8192 Unicode scalar values AND at most 8192 bytes in strict UTF-8 before JCS escaping; reject invalid Unicode. The UTF-8 byte bound is a mandatory runtime constraint, not a JSON Schema maxLength guarantee. Preflight before IPC writing; for an already parsed bounded current-channel request, only this size excess returns V25_IPC_LIMIT and consumes request_id without closing the channel. Never truncate, silently split or auto-send the draft. 8192 one-byte control characters expand to at most 49152 JCS payload bytes, leaving the fixed envelope and four-byte prefix below the unchanged 65536-byte request limit."
					}
				},
				"required": [
					"conversation_handle",
					"draft_handle",
					"expected_revision",
					"text"
				],
				"additionalProperties": false,
				"allOf": [{
					"if": { "properties": { "draft_handle": { "type": "null" } } },
					"then": { "properties": { "expected_revision": { "type": "null" } } },
					"else": { "properties": { "expected_revision": { "$ref": "#/$defs/u64" } } }
				}]
			}
		} },
		{ "properties": {
			"method": { "const": "message.send" },
			"params": {
				"type": "object",
				"properties": {
					"draft_handle": { "$ref": "#/$defs/hex32" },
					"draft_revision": { "$ref": "#/$defs/u64" },
					"client_operation_id": { "$ref": "#/$defs/uuid4" }
				},
				"required": [
					"draft_handle",
					"draft_revision",
					"client_operation_id"
				],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "operation.query" },
			"params": {
				"type": "object",
				"properties": { "operation_handle": { "$ref": "#/$defs/hex32" } },
				"required": ["operation_handle"],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "operation.cancel" },
			"params": {
				"type": "object",
				"properties": { "operation_handle": { "$ref": "#/$defs/hex32" } },
				"required": ["operation_handle"],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "attachment.import" },
			"params": {
				"type": "object",
				"properties": {
					"conversation_handle": { "$ref": "#/$defs/hex32" },
					"client_operation_id": { "$ref": "#/$defs/uuid4" }
				},
				"required": ["conversation_handle", "client_operation_id"],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "attachment.open" },
			"params": {
				"type": "object",
				"properties": { "attachment_handle": { "$ref": "#/$defs/hex32" } },
				"required": ["attachment_handle"],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "attachment.export" },
			"params": {
				"type": "object",
				"properties": {
					"attachment_handle": { "$ref": "#/$defs/hex32" },
					"client_operation_id": { "$ref": "#/$defs/uuid4" }
				},
				"required": ["attachment_handle", "client_operation_id"],
				"additionalProperties": false
			}
		} }
	],
	"x-direction": "client-to-core",
	"description": "Consume the next current-channel request_id after bounded framing/JCS/JSON syntax and envelope/channel validation, before outstanding-count, aggregate-queue, field-size or owner admission. At 32 outstanding requests, a valid next request refused with V25_IPC_LIMIT is still consumed; a later request uses the subsequent ID. No request is executed merely because its ID was consumed. A valid bounded envelope whose only parameter failure is a known field/UTF-8 size cap receives V25_IPC_LIMIT without channel termination; wrong types/unknown fields are not reclassified as resource limits."
};
var func1 = (function ucs2length(str) {
	const len = str.length;
	let length = 0;
	let pos = 0;
	let value;
	while (pos < len) {
		length++;
		value = str.charCodeAt(pos++);
		if (value >= 55296 && value <= 56319 && pos < len) {
			value = str.charCodeAt(pos);
			if ((value & 64512) === 56320) pos++;
		}
	}
	return length;
});
var pattern9 = /* @__PURE__ */ new RegExp("^https://[^/?#@\\s]+(?![\\s\\S])", "u");
function validate26(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
	let vErrors = null;
	let errors = 0;
	const evaluated0 = validate26.evaluated;
	if (evaluated0.dynamicProps) evaluated0.props = void 0;
	if (evaluated0.dynamicItems) evaluated0.items = void 0;
	if (typeof data === "string") {
		if (!pattern7.test(data)) {
			const err0 = {
				instancePath,
				schemaPath: "#/$defs/u64/pattern",
				keyword: "pattern",
				params: { pattern: "^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])" },
				message: "must match pattern \"^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])\""
			};
			if (vErrors === null) vErrors = [err0];
			else vErrors.push(err0);
			errors++;
		}
	} else {
		const err1 = {
			instancePath,
			schemaPath: "#/$defs/u64/type",
			keyword: "type",
			params: { type: "string" },
			message: "must be string"
		};
		if (vErrors === null) vErrors = [err1];
		else vErrors.push(err1);
		errors++;
	}
	const _errs4 = errors;
	const _errs5 = errors;
	if ("0" !== data) {
		const err2 = {};
		if (vErrors === null) vErrors = [err2];
		else vErrors.push(err2);
		errors++;
	}
	if (_errs5 === errors) {
		const err3 = {
			instancePath,
			schemaPath: "#/allOf/1/not",
			keyword: "not",
			params: {},
			message: "must NOT be valid"
		};
		if (vErrors === null) vErrors = [err3];
		else vErrors.push(err3);
		errors++;
	} else {
		errors = _errs4;
		if (vErrors !== null) {
			if (_errs4) vErrors.length = _errs4;
			else vErrors = null;
		}
	}
	validate26.errors = vErrors;
	return errors === 0;
}
validate26.evaluated = {
	"dynamicProps": false,
	"dynamicItems": false
};
function validate25(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
	let vErrors = null;
	let errors = 0;
	const evaluated0 = validate25.evaluated;
	if (evaluated0.dynamicProps) evaluated0.props = void 0;
	if (evaluated0.dynamicItems) evaluated0.items = void 0;
	const _errs1 = errors;
	let valid0 = false;
	let passing0 = null;
	const _errs2 = errors;
	if (data && typeof data == "object" && !Array.isArray(data)) {
		if (data.method !== void 0) {
			if ("session.status" !== data.method) {
				const err0 = {
					instancePath: instancePath + "/method",
					schemaPath: "#/oneOf/0/properties/method/const",
					keyword: "const",
					params: { allowedValue: "session.status" },
					message: "must be equal to constant"
				};
				if (vErrors === null) vErrors = [err0];
				else vErrors.push(err0);
				errors++;
			}
		}
		if (data.params !== void 0) {
			let data1 = data.params;
			if (data1 && typeof data1 == "object" && !Array.isArray(data1)) for (const key0 in data1) {
				const err1 = {
					instancePath: instancePath + "/params",
					schemaPath: "#/oneOf/0/properties/params/additionalProperties",
					keyword: "additionalProperties",
					params: { additionalProperty: key0 },
					message: "must NOT have additional properties"
				};
				if (vErrors === null) vErrors = [err1];
				else vErrors.push(err1);
				errors++;
			}
			else {
				const err2 = {
					instancePath: instancePath + "/params",
					schemaPath: "#/oneOf/0/properties/params/type",
					keyword: "type",
					params: { type: "object" },
					message: "must be object"
				};
				if (vErrors === null) vErrors = [err2];
				else vErrors.push(err2);
				errors++;
			}
		}
	}
	var _valid0 = _errs2 === errors;
	if (_valid0) {
		valid0 = true;
		passing0 = 0;
		var props0 = {};
		props0.method = true;
		props0.params = true;
	}
	const _errs7 = errors;
	if (data && typeof data == "object" && !Array.isArray(data)) {
		if (data.method !== void 0) {
			if ("account.login" !== data.method) {
				const err3 = {
					instancePath: instancePath + "/method",
					schemaPath: "#/oneOf/1/properties/method/const",
					keyword: "const",
					params: { allowedValue: "account.login" },
					message: "must be equal to constant"
				};
				if (vErrors === null) vErrors = [err3];
				else vErrors.push(err3);
				errors++;
			}
		}
		if (data.params !== void 0) {
			let data3 = data.params;
			if (data3 && typeof data3 == "object" && !Array.isArray(data3)) {
				if (data3.source_origin === void 0) {
					const err4 = {
						instancePath: instancePath + "/params",
						schemaPath: "#/oneOf/1/properties/params/required",
						keyword: "required",
						params: { missingProperty: "source_origin" },
						message: "must have required property 'source_origin'"
					};
					if (vErrors === null) vErrors = [err4];
					else vErrors.push(err4);
					errors++;
				}
				if (data3.intent === void 0) {
					const err5 = {
						instancePath: instancePath + "/params",
						schemaPath: "#/oneOf/1/properties/params/required",
						keyword: "required",
						params: { missingProperty: "intent" },
						message: "must have required property 'intent'"
					};
					if (vErrors === null) vErrors = [err5];
					else vErrors.push(err5);
					errors++;
				}
				for (const key1 in data3) if (!(key1 === "source_origin" || key1 === "intent")) {
					const err6 = {
						instancePath: instancePath + "/params",
						schemaPath: "#/oneOf/1/properties/params/additionalProperties",
						keyword: "additionalProperties",
						params: { additionalProperty: key1 },
						message: "must NOT have additional properties"
					};
					if (vErrors === null) vErrors = [err6];
					else vErrors.push(err6);
					errors++;
				}
				if (data3.source_origin !== void 0) {
					let data4 = data3.source_origin;
					if (typeof data4 === "string") {
						if (func1(data4) > 2048) {
							const err7 = {
								instancePath: instancePath + "/params/source_origin",
								schemaPath: "#/$defs/origin/maxLength",
								keyword: "maxLength",
								params: { limit: 2048 },
								message: "must NOT have more than 2048 characters"
							};
							if (vErrors === null) vErrors = [err7];
							else vErrors.push(err7);
							errors++;
						}
						if (func1(data4) < 9) {
							const err8 = {
								instancePath: instancePath + "/params/source_origin",
								schemaPath: "#/$defs/origin/minLength",
								keyword: "minLength",
								params: { limit: 9 },
								message: "must NOT have fewer than 9 characters"
							};
							if (vErrors === null) vErrors = [err8];
							else vErrors.push(err8);
							errors++;
						}
						if (!pattern9.test(data4)) {
							const err9 = {
								instancePath: instancePath + "/params/source_origin",
								schemaPath: "#/$defs/origin/pattern",
								keyword: "pattern",
								params: { pattern: "^https://[^/?#@\\s]+(?![\\s\\S])" },
								message: "must match pattern \"^https://[^/?#@\\s]+(?![\\s\\S])\""
							};
							if (vErrors === null) vErrors = [err9];
							else vErrors.push(err9);
							errors++;
						}
					} else {
						const err10 = {
							instancePath: instancePath + "/params/source_origin",
							schemaPath: "#/$defs/origin/type",
							keyword: "type",
							params: { type: "string" },
							message: "must be string"
						};
						if (vErrors === null) vErrors = [err10];
						else vErrors.push(err10);
						errors++;
					}
				}
				if (data3.intent !== void 0) {
					let data5 = data3.intent;
					if (!(data5 === "existing-device" || data5 === "new-device")) {
						const err11 = {
							instancePath: instancePath + "/params/intent",
							schemaPath: "#/oneOf/1/properties/params/properties/intent/enum",
							keyword: "enum",
							params: { allowedValues: schema39.oneOf[1].properties.params.properties.intent.enum },
							message: "must be equal to one of the allowed values"
						};
						if (vErrors === null) vErrors = [err11];
						else vErrors.push(err11);
						errors++;
					}
				}
			} else {
				const err12 = {
					instancePath: instancePath + "/params",
					schemaPath: "#/oneOf/1/properties/params/type",
					keyword: "type",
					params: { type: "object" },
					message: "must be object"
				};
				if (vErrors === null) vErrors = [err12];
				else vErrors.push(err12);
				errors++;
			}
		}
	}
	var _valid0 = _errs7 === errors;
	if (_valid0 && valid0) {
		valid0 = false;
		passing0 = [passing0, 1];
	} else {
		if (_valid0) {
			valid0 = true;
			passing0 = 1;
			if (props0 !== true) {
				props0 = props0 || {};
				props0.method = true;
				props0.params = true;
			}
		}
		const _errs16 = errors;
		if (data && typeof data == "object" && !Array.isArray(data)) {
			if (data.method !== void 0) {
				if ("account.enroll" !== data.method) {
					const err13 = {
						instancePath: instancePath + "/method",
						schemaPath: "#/oneOf/2/properties/method/const",
						keyword: "const",
						params: { allowedValue: "account.enroll" },
						message: "must be equal to constant"
					};
					if (vErrors === null) vErrors = [err13];
					else vErrors.push(err13);
					errors++;
				}
			}
			if (data.params !== void 0) {
				let data7 = data.params;
				if (data7 && typeof data7 == "object" && !Array.isArray(data7)) {
					if (data7.login_handle === void 0) {
						const err14 = {
							instancePath: instancePath + "/params",
							schemaPath: "#/oneOf/2/properties/params/required",
							keyword: "required",
							params: { missingProperty: "login_handle" },
							message: "must have required property 'login_handle'"
						};
						if (vErrors === null) vErrors = [err14];
						else vErrors.push(err14);
						errors++;
					}
					for (const key2 in data7) if (!(key2 === "login_handle")) {
						const err15 = {
							instancePath: instancePath + "/params",
							schemaPath: "#/oneOf/2/properties/params/additionalProperties",
							keyword: "additionalProperties",
							params: { additionalProperty: key2 },
							message: "must NOT have additional properties"
						};
						if (vErrors === null) vErrors = [err15];
						else vErrors.push(err15);
						errors++;
					}
					if (data7.login_handle !== void 0) {
						let data8 = data7.login_handle;
						if (typeof data8 === "string") {
							if (!pattern4.test(data8)) {
								const err16 = {
									instancePath: instancePath + "/params/login_handle",
									schemaPath: "#/$defs/hex32/pattern",
									keyword: "pattern",
									params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
									message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
								};
								if (vErrors === null) vErrors = [err16];
								else vErrors.push(err16);
								errors++;
							}
						} else {
							const err17 = {
								instancePath: instancePath + "/params/login_handle",
								schemaPath: "#/$defs/hex32/type",
								keyword: "type",
								params: { type: "string" },
								message: "must be string"
							};
							if (vErrors === null) vErrors = [err17];
							else vErrors.push(err17);
							errors++;
						}
					}
				} else {
					const err18 = {
						instancePath: instancePath + "/params",
						schemaPath: "#/oneOf/2/properties/params/type",
						keyword: "type",
						params: { type: "object" },
						message: "must be object"
					};
					if (vErrors === null) vErrors = [err18];
					else vErrors.push(err18);
					errors++;
				}
			}
		}
		var _valid0 = _errs16 === errors;
		if (_valid0 && valid0) {
			valid0 = false;
			passing0 = [passing0, 2];
		} else {
			if (_valid0) {
				valid0 = true;
				passing0 = 2;
				if (props0 !== true) {
					props0 = props0 || {};
					props0.method = true;
					props0.params = true;
				}
			}
			const _errs24 = errors;
			if (data && typeof data == "object" && !Array.isArray(data)) {
				if (data.method !== void 0) {
					if ("account.recover" !== data.method) {
						const err19 = {
							instancePath: instancePath + "/method",
							schemaPath: "#/oneOf/3/properties/method/const",
							keyword: "const",
							params: { allowedValue: "account.recover" },
							message: "must be equal to constant"
						};
						if (vErrors === null) vErrors = [err19];
						else vErrors.push(err19);
						errors++;
					}
				}
				if (data.params !== void 0) {
					let data10 = data.params;
					if (data10 && typeof data10 == "object" && !Array.isArray(data10)) {
						if (data10.source_origin === void 0) {
							const err20 = {
								instancePath: instancePath + "/params",
								schemaPath: "#/oneOf/3/properties/params/required",
								keyword: "required",
								params: { missingProperty: "source_origin" },
								message: "must have required property 'source_origin'"
							};
							if (vErrors === null) vErrors = [err20];
							else vErrors.push(err20);
							errors++;
						}
						if (data10.recovery_mode === void 0) {
							const err21 = {
								instancePath: instancePath + "/params",
								schemaPath: "#/oneOf/3/properties/params/required",
								keyword: "required",
								params: { missingProperty: "recovery_mode" },
								message: "must have required property 'recovery_mode'"
							};
							if (vErrors === null) vErrors = [err21];
							else vErrors.push(err21);
							errors++;
						}
						for (const key3 in data10) if (!(key3 === "source_origin" || key3 === "recovery_mode")) {
							const err22 = {
								instancePath: instancePath + "/params",
								schemaPath: "#/oneOf/3/properties/params/additionalProperties",
								keyword: "additionalProperties",
								params: { additionalProperty: key3 },
								message: "must NOT have additional properties"
							};
							if (vErrors === null) vErrors = [err22];
							else vErrors.push(err22);
							errors++;
						}
						if (data10.source_origin !== void 0) {
							let data11 = data10.source_origin;
							if (typeof data11 === "string") {
								if (func1(data11) > 2048) {
									const err23 = {
										instancePath: instancePath + "/params/source_origin",
										schemaPath: "#/$defs/origin/maxLength",
										keyword: "maxLength",
										params: { limit: 2048 },
										message: "must NOT have more than 2048 characters"
									};
									if (vErrors === null) vErrors = [err23];
									else vErrors.push(err23);
									errors++;
								}
								if (func1(data11) < 9) {
									const err24 = {
										instancePath: instancePath + "/params/source_origin",
										schemaPath: "#/$defs/origin/minLength",
										keyword: "minLength",
										params: { limit: 9 },
										message: "must NOT have fewer than 9 characters"
									};
									if (vErrors === null) vErrors = [err24];
									else vErrors.push(err24);
									errors++;
								}
								if (!pattern9.test(data11)) {
									const err25 = {
										instancePath: instancePath + "/params/source_origin",
										schemaPath: "#/$defs/origin/pattern",
										keyword: "pattern",
										params: { pattern: "^https://[^/?#@\\s]+(?![\\s\\S])" },
										message: "must match pattern \"^https://[^/?#@\\s]+(?![\\s\\S])\""
									};
									if (vErrors === null) vErrors = [err25];
									else vErrors.push(err25);
									errors++;
								}
							} else {
								const err26 = {
									instancePath: instancePath + "/params/source_origin",
									schemaPath: "#/$defs/origin/type",
									keyword: "type",
									params: { type: "string" },
									message: "must be string"
								};
								if (vErrors === null) vErrors = [err26];
								else vErrors.push(err26);
								errors++;
							}
						}
						if (data10.recovery_mode !== void 0) {
							let data12 = data10.recovery_mode;
							if (!(data12 === "full-material-import" || data12 === "registered-recovery")) {
								const err27 = {
									instancePath: instancePath + "/params/recovery_mode",
									schemaPath: "#/oneOf/3/properties/params/properties/recovery_mode/enum",
									keyword: "enum",
									params: { allowedValues: schema39.oneOf[3].properties.params.properties.recovery_mode.enum },
									message: "must be equal to one of the allowed values"
								};
								if (vErrors === null) vErrors = [err27];
								else vErrors.push(err27);
								errors++;
							}
						}
					} else {
						const err28 = {
							instancePath: instancePath + "/params",
							schemaPath: "#/oneOf/3/properties/params/type",
							keyword: "type",
							params: { type: "object" },
							message: "must be object"
						};
						if (vErrors === null) vErrors = [err28];
						else vErrors.push(err28);
						errors++;
					}
				}
			}
			var _valid0 = _errs24 === errors;
			if (_valid0 && valid0) {
				valid0 = false;
				passing0 = [passing0, 3];
			} else {
				if (_valid0) {
					valid0 = true;
					passing0 = 3;
					if (props0 !== true) {
						props0 = props0 || {};
						props0.method = true;
						props0.params = true;
					}
				}
				const _errs33 = errors;
				if (data && typeof data == "object" && !Array.isArray(data)) {
					if (data.method !== void 0) {
						if ("account.unlock" !== data.method) {
							const err29 = {
								instancePath: instancePath + "/method",
								schemaPath: "#/oneOf/4/properties/method/const",
								keyword: "const",
								params: { allowedValue: "account.unlock" },
								message: "must be equal to constant"
							};
							if (vErrors === null) vErrors = [err29];
							else vErrors.push(err29);
							errors++;
						}
					}
					if (data.params !== void 0) {
						let data14 = data.params;
						if (data14 && typeof data14 == "object" && !Array.isArray(data14)) for (const key4 in data14) {
							const err30 = {
								instancePath: instancePath + "/params",
								schemaPath: "#/oneOf/4/properties/params/additionalProperties",
								keyword: "additionalProperties",
								params: { additionalProperty: key4 },
								message: "must NOT have additional properties"
							};
							if (vErrors === null) vErrors = [err30];
							else vErrors.push(err30);
							errors++;
						}
						else {
							const err31 = {
								instancePath: instancePath + "/params",
								schemaPath: "#/oneOf/4/properties/params/type",
								keyword: "type",
								params: { type: "object" },
								message: "must be object"
							};
							if (vErrors === null) vErrors = [err31];
							else vErrors.push(err31);
							errors++;
						}
					}
				}
				var _valid0 = _errs33 === errors;
				if (_valid0 && valid0) {
					valid0 = false;
					passing0 = [passing0, 4];
				} else {
					if (_valid0) {
						valid0 = true;
						passing0 = 4;
						if (props0 !== true) {
							props0 = props0 || {};
							props0.method = true;
							props0.params = true;
						}
					}
					const _errs38 = errors;
					if (data && typeof data == "object" && !Array.isArray(data)) {
						if (data.method !== void 0) {
							if ("account.lock" !== data.method) {
								const err32 = {
									instancePath: instancePath + "/method",
									schemaPath: "#/oneOf/5/properties/method/const",
									keyword: "const",
									params: { allowedValue: "account.lock" },
									message: "must be equal to constant"
								};
								if (vErrors === null) vErrors = [err32];
								else vErrors.push(err32);
								errors++;
							}
						}
						if (data.params !== void 0) {
							let data16 = data.params;
							if (data16 && typeof data16 == "object" && !Array.isArray(data16)) for (const key5 in data16) {
								const err33 = {
									instancePath: instancePath + "/params",
									schemaPath: "#/oneOf/5/properties/params/additionalProperties",
									keyword: "additionalProperties",
									params: { additionalProperty: key5 },
									message: "must NOT have additional properties"
								};
								if (vErrors === null) vErrors = [err33];
								else vErrors.push(err33);
								errors++;
							}
							else {
								const err34 = {
									instancePath: instancePath + "/params",
									schemaPath: "#/oneOf/5/properties/params/type",
									keyword: "type",
									params: { type: "object" },
									message: "must be object"
								};
								if (vErrors === null) vErrors = [err34];
								else vErrors.push(err34);
								errors++;
							}
						}
					}
					var _valid0 = _errs38 === errors;
					if (_valid0 && valid0) {
						valid0 = false;
						passing0 = [passing0, 5];
					} else {
						if (_valid0) {
							valid0 = true;
							passing0 = 5;
							if (props0 !== true) {
								props0 = props0 || {};
								props0.method = true;
								props0.params = true;
							}
						}
						const _errs43 = errors;
						if (data && typeof data == "object" && !Array.isArray(data)) {
							if (data.method !== void 0) {
								if ("account.logout" !== data.method) {
									const err35 = {
										instancePath: instancePath + "/method",
										schemaPath: "#/oneOf/6/properties/method/const",
										keyword: "const",
										params: { allowedValue: "account.logout" },
										message: "must be equal to constant"
									};
									if (vErrors === null) vErrors = [err35];
									else vErrors.push(err35);
									errors++;
								}
							}
							if (data.params !== void 0) {
								let data18 = data.params;
								if (data18 && typeof data18 == "object" && !Array.isArray(data18)) for (const key6 in data18) {
									const err36 = {
										instancePath: instancePath + "/params",
										schemaPath: "#/oneOf/6/properties/params/additionalProperties",
										keyword: "additionalProperties",
										params: { additionalProperty: key6 },
										message: "must NOT have additional properties"
									};
									if (vErrors === null) vErrors = [err36];
									else vErrors.push(err36);
									errors++;
								}
								else {
									const err37 = {
										instancePath: instancePath + "/params",
										schemaPath: "#/oneOf/6/properties/params/type",
										keyword: "type",
										params: { type: "object" },
										message: "must be object"
									};
									if (vErrors === null) vErrors = [err37];
									else vErrors.push(err37);
									errors++;
								}
							}
						}
						var _valid0 = _errs43 === errors;
						if (_valid0 && valid0) {
							valid0 = false;
							passing0 = [passing0, 6];
						} else {
							if (_valid0) {
								valid0 = true;
								passing0 = 6;
								if (props0 !== true) {
									props0 = props0 || {};
									props0.method = true;
									props0.params = true;
								}
							}
							const _errs48 = errors;
							if (data && typeof data == "object" && !Array.isArray(data)) {
								if (data.method !== void 0) {
									if ("conversation.list" !== data.method) {
										const err38 = {
											instancePath: instancePath + "/method",
											schemaPath: "#/oneOf/7/properties/method/const",
											keyword: "const",
											params: { allowedValue: "conversation.list" },
											message: "must be equal to constant"
										};
										if (vErrors === null) vErrors = [err38];
										else vErrors.push(err38);
										errors++;
									}
								}
								if (data.params !== void 0) {
									let data20 = data.params;
									if (data20 && typeof data20 == "object" && !Array.isArray(data20)) {
										if (data20.cursor === void 0) {
											const err39 = {
												instancePath: instancePath + "/params",
												schemaPath: "#/oneOf/7/properties/params/required",
												keyword: "required",
												params: { missingProperty: "cursor" },
												message: "must have required property 'cursor'"
											};
											if (vErrors === null) vErrors = [err39];
											else vErrors.push(err39);
											errors++;
										}
										if (data20.limit === void 0) {
											const err40 = {
												instancePath: instancePath + "/params",
												schemaPath: "#/oneOf/7/properties/params/required",
												keyword: "required",
												params: { missingProperty: "limit" },
												message: "must have required property 'limit'"
											};
											if (vErrors === null) vErrors = [err40];
											else vErrors.push(err40);
											errors++;
										}
										for (const key7 in data20) if (!(key7 === "cursor" || key7 === "limit")) {
											const err41 = {
												instancePath: instancePath + "/params",
												schemaPath: "#/oneOf/7/properties/params/additionalProperties",
												keyword: "additionalProperties",
												params: { additionalProperty: key7 },
												message: "must NOT have additional properties"
											};
											if (vErrors === null) vErrors = [err41];
											else vErrors.push(err41);
											errors++;
										}
										if (data20.cursor !== void 0) {
											let data21 = data20.cursor;
											const _errs54 = errors;
											let valid16 = false;
											const _errs55 = errors;
											if (typeof data21 === "string") {
												if (func1(data21) > 512) {
													const err42 = {
														instancePath: instancePath + "/params/cursor",
														schemaPath: "#/oneOf/7/properties/params/properties/cursor/anyOf/0/maxLength",
														keyword: "maxLength",
														params: { limit: 512 },
														message: "must NOT have more than 512 characters"
													};
													if (vErrors === null) vErrors = [err42];
													else vErrors.push(err42);
													errors++;
												}
												if (func1(data21) < 1) {
													const err43 = {
														instancePath: instancePath + "/params/cursor",
														schemaPath: "#/oneOf/7/properties/params/properties/cursor/anyOf/0/minLength",
														keyword: "minLength",
														params: { limit: 1 },
														message: "must NOT have fewer than 1 characters"
													};
													if (vErrors === null) vErrors = [err43];
													else vErrors.push(err43);
													errors++;
												}
											} else {
												const err44 = {
													instancePath: instancePath + "/params/cursor",
													schemaPath: "#/oneOf/7/properties/params/properties/cursor/anyOf/0/type",
													keyword: "type",
													params: { type: "string" },
													message: "must be string"
												};
												if (vErrors === null) vErrors = [err44];
												else vErrors.push(err44);
												errors++;
											}
											var _valid1 = _errs55 === errors;
											valid16 = valid16 || _valid1;
											const _errs57 = errors;
											if (data21 !== null) {
												const err45 = {
													instancePath: instancePath + "/params/cursor",
													schemaPath: "#/oneOf/7/properties/params/properties/cursor/anyOf/1/type",
													keyword: "type",
													params: { type: "null" },
													message: "must be null"
												};
												if (vErrors === null) vErrors = [err45];
												else vErrors.push(err45);
												errors++;
											}
											var _valid1 = _errs57 === errors;
											valid16 = valid16 || _valid1;
											if (!valid16) {
												const err46 = {
													instancePath: instancePath + "/params/cursor",
													schemaPath: "#/oneOf/7/properties/params/properties/cursor/anyOf",
													keyword: "anyOf",
													params: {},
													message: "must match a schema in anyOf"
												};
												if (vErrors === null) vErrors = [err46];
												else vErrors.push(err46);
												errors++;
											} else {
												errors = _errs54;
												if (vErrors !== null) {
													if (_errs54) vErrors.length = _errs54;
													else vErrors = null;
												}
											}
										}
										if (data20.limit !== void 0) {
											let data22 = data20.limit;
											if (!(typeof data22 == "number" && !(data22 % 1) && !isNaN(data22))) {
												const err47 = {
													instancePath: instancePath + "/params/limit",
													schemaPath: "#/oneOf/7/properties/params/properties/limit/type",
													keyword: "type",
													params: { type: "integer" },
													message: "must be integer"
												};
												if (vErrors === null) vErrors = [err47];
												else vErrors.push(err47);
												errors++;
											}
											if (typeof data22 == "number") {
												if (data22 > 100 || isNaN(data22)) {
													const err48 = {
														instancePath: instancePath + "/params/limit",
														schemaPath: "#/oneOf/7/properties/params/properties/limit/maximum",
														keyword: "maximum",
														params: {
															comparison: "<=",
															limit: 100
														},
														message: "must be <= 100"
													};
													if (vErrors === null) vErrors = [err48];
													else vErrors.push(err48);
													errors++;
												}
												if (data22 < 1 || isNaN(data22)) {
													const err49 = {
														instancePath: instancePath + "/params/limit",
														schemaPath: "#/oneOf/7/properties/params/properties/limit/minimum",
														keyword: "minimum",
														params: {
															comparison: ">=",
															limit: 1
														},
														message: "must be >= 1"
													};
													if (vErrors === null) vErrors = [err49];
													else vErrors.push(err49);
													errors++;
												}
											}
										}
									} else {
										const err50 = {
											instancePath: instancePath + "/params",
											schemaPath: "#/oneOf/7/properties/params/type",
											keyword: "type",
											params: { type: "object" },
											message: "must be object"
										};
										if (vErrors === null) vErrors = [err50];
										else vErrors.push(err50);
										errors++;
									}
								}
							}
							var _valid0 = _errs48 === errors;
							if (_valid0 && valid0) {
								valid0 = false;
								passing0 = [passing0, 7];
							} else {
								if (_valid0) {
									valid0 = true;
									passing0 = 7;
									if (props0 !== true) {
										props0 = props0 || {};
										props0.method = true;
										props0.params = true;
									}
								}
								const _errs61 = errors;
								if (data && typeof data == "object" && !Array.isArray(data)) {
									if (data.method !== void 0) {
										if ("message.read" !== data.method) {
											const err51 = {
												instancePath: instancePath + "/method",
												schemaPath: "#/oneOf/8/properties/method/const",
												keyword: "const",
												params: { allowedValue: "message.read" },
												message: "must be equal to constant"
											};
											if (vErrors === null) vErrors = [err51];
											else vErrors.push(err51);
											errors++;
										}
									}
									if (data.params !== void 0) {
										let data24 = data.params;
										if (data24 && typeof data24 == "object" && !Array.isArray(data24)) {
											if (data24.conversation_handle === void 0) {
												const err52 = {
													instancePath: instancePath + "/params",
													schemaPath: "#/oneOf/8/properties/params/required",
													keyword: "required",
													params: { missingProperty: "conversation_handle" },
													message: "must have required property 'conversation_handle'"
												};
												if (vErrors === null) vErrors = [err52];
												else vErrors.push(err52);
												errors++;
											}
											if (data24.message_handle === void 0) {
												const err53 = {
													instancePath: instancePath + "/params",
													schemaPath: "#/oneOf/8/properties/params/required",
													keyword: "required",
													params: { missingProperty: "message_handle" },
													message: "must have required property 'message_handle'"
												};
												if (vErrors === null) vErrors = [err53];
												else vErrors.push(err53);
												errors++;
											}
											for (const key8 in data24) if (!(key8 === "conversation_handle" || key8 === "message_handle")) {
												const err54 = {
													instancePath: instancePath + "/params",
													schemaPath: "#/oneOf/8/properties/params/additionalProperties",
													keyword: "additionalProperties",
													params: { additionalProperty: key8 },
													message: "must NOT have additional properties"
												};
												if (vErrors === null) vErrors = [err54];
												else vErrors.push(err54);
												errors++;
											}
											if (data24.conversation_handle !== void 0) {
												let data25 = data24.conversation_handle;
												if (typeof data25 === "string") {
													if (!pattern4.test(data25)) {
														const err55 = {
															instancePath: instancePath + "/params/conversation_handle",
															schemaPath: "#/$defs/hex32/pattern",
															keyword: "pattern",
															params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
															message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
														};
														if (vErrors === null) vErrors = [err55];
														else vErrors.push(err55);
														errors++;
													}
												} else {
													const err56 = {
														instancePath: instancePath + "/params/conversation_handle",
														schemaPath: "#/$defs/hex32/type",
														keyword: "type",
														params: { type: "string" },
														message: "must be string"
													};
													if (vErrors === null) vErrors = [err56];
													else vErrors.push(err56);
													errors++;
												}
											}
											if (data24.message_handle !== void 0) {
												let data26 = data24.message_handle;
												if (typeof data26 === "string") {
													if (!pattern4.test(data26)) {
														const err57 = {
															instancePath: instancePath + "/params/message_handle",
															schemaPath: "#/$defs/hex32/pattern",
															keyword: "pattern",
															params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
															message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
														};
														if (vErrors === null) vErrors = [err57];
														else vErrors.push(err57);
														errors++;
													}
												} else {
													const err58 = {
														instancePath: instancePath + "/params/message_handle",
														schemaPath: "#/$defs/hex32/type",
														keyword: "type",
														params: { type: "string" },
														message: "must be string"
													};
													if (vErrors === null) vErrors = [err58];
													else vErrors.push(err58);
													errors++;
												}
											}
										} else {
											const err59 = {
												instancePath: instancePath + "/params",
												schemaPath: "#/oneOf/8/properties/params/type",
												keyword: "type",
												params: { type: "object" },
												message: "must be object"
											};
											if (vErrors === null) vErrors = [err59];
											else vErrors.push(err59);
											errors++;
										}
									}
								}
								var _valid0 = _errs61 === errors;
								if (_valid0 && valid0) {
									valid0 = false;
									passing0 = [passing0, 8];
								} else {
									if (_valid0) {
										valid0 = true;
										passing0 = 8;
										if (props0 !== true) {
											props0 = props0 || {};
											props0.method = true;
											props0.params = true;
										}
									}
									const _errs72 = errors;
									if (data && typeof data == "object" && !Array.isArray(data)) {
										if (data.method !== void 0) {
											if ("draft.save" !== data.method) {
												const err60 = {
													instancePath: instancePath + "/method",
													schemaPath: "#/oneOf/9/properties/method/const",
													keyword: "const",
													params: { allowedValue: "draft.save" },
													message: "must be equal to constant"
												};
												if (vErrors === null) vErrors = [err60];
												else vErrors.push(err60);
												errors++;
											}
										}
										if (data.params !== void 0) {
											let data28 = data.params;
											const _errs77 = errors;
											let valid23 = true;
											const _errs78 = errors;
											if (data28 && typeof data28 == "object" && !Array.isArray(data28)) {
												if (data28.draft_handle !== void 0) {
													if (data28.draft_handle !== null) {
														const err61 = {};
														if (vErrors === null) vErrors = [err61];
														else vErrors.push(err61);
														errors++;
													}
												}
											}
											var _valid2 = _errs78 === errors;
											errors = _errs77;
											if (vErrors !== null) {
												if (_errs77) vErrors.length = _errs77;
												else vErrors = null;
											}
											let ifClause0;
											if (_valid2) {
												const _errs81 = errors;
												if (data28 && typeof data28 == "object" && !Array.isArray(data28)) {
													if (data28.expected_revision !== void 0) {
														if (data28.expected_revision !== null) {
															const err62 = {
																instancePath: instancePath + "/params/expected_revision",
																schemaPath: "#/oneOf/9/properties/params/allOf/0/then/properties/expected_revision/type",
																keyword: "type",
																params: { type: "null" },
																message: "must be null"
															};
															if (vErrors === null) vErrors = [err62];
															else vErrors.push(err62);
															errors++;
														}
													}
												}
												var _valid2 = _errs81 === errors;
												valid23 = _valid2;
												if (valid23) {
													var props1 = {};
													props1.expected_revision = true;
													props1.draft_handle = true;
												}
												ifClause0 = "then";
											} else {
												const _errs84 = errors;
												if (data28 && typeof data28 == "object" && !Array.isArray(data28)) {
													if (data28.expected_revision !== void 0) {
														let data31 = data28.expected_revision;
														if (typeof data31 === "string") {
															if (!pattern7.test(data31)) {
																const err63 = {
																	instancePath: instancePath + "/params/expected_revision",
																	schemaPath: "#/$defs/u64/pattern",
																	keyword: "pattern",
																	params: { pattern: "^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])" },
																	message: "must match pattern \"^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])\""
																};
																if (vErrors === null) vErrors = [err63];
																else vErrors.push(err63);
																errors++;
															}
														} else {
															const err64 = {
																instancePath: instancePath + "/params/expected_revision",
																schemaPath: "#/$defs/u64/type",
																keyword: "type",
																params: { type: "string" },
																message: "must be string"
															};
															if (vErrors === null) vErrors = [err64];
															else vErrors.push(err64);
															errors++;
														}
													}
												}
												var _valid2 = _errs84 === errors;
												valid23 = _valid2;
												if (valid23) {
													if (props1 !== true) {
														props1 = props1 || {};
														props1.expected_revision = true;
													}
												}
												ifClause0 = "else";
											}
											if (!valid23) {
												const err65 = {
													instancePath: instancePath + "/params",
													schemaPath: "#/oneOf/9/properties/params/allOf/0/if",
													keyword: "if",
													params: { failingKeyword: ifClause0 },
													message: "must match \"" + ifClause0 + "\" schema"
												};
												if (vErrors === null) vErrors = [err65];
												else vErrors.push(err65);
												errors++;
											}
											if (data28 && typeof data28 == "object" && !Array.isArray(data28)) {
												if (data28.conversation_handle === void 0) {
													const err66 = {
														instancePath: instancePath + "/params",
														schemaPath: "#/oneOf/9/properties/params/required",
														keyword: "required",
														params: { missingProperty: "conversation_handle" },
														message: "must have required property 'conversation_handle'"
													};
													if (vErrors === null) vErrors = [err66];
													else vErrors.push(err66);
													errors++;
												}
												if (data28.draft_handle === void 0) {
													const err67 = {
														instancePath: instancePath + "/params",
														schemaPath: "#/oneOf/9/properties/params/required",
														keyword: "required",
														params: { missingProperty: "draft_handle" },
														message: "must have required property 'draft_handle'"
													};
													if (vErrors === null) vErrors = [err67];
													else vErrors.push(err67);
													errors++;
												}
												if (data28.expected_revision === void 0) {
													const err68 = {
														instancePath: instancePath + "/params",
														schemaPath: "#/oneOf/9/properties/params/required",
														keyword: "required",
														params: { missingProperty: "expected_revision" },
														message: "must have required property 'expected_revision'"
													};
													if (vErrors === null) vErrors = [err68];
													else vErrors.push(err68);
													errors++;
												}
												if (data28.text === void 0) {
													const err69 = {
														instancePath: instancePath + "/params",
														schemaPath: "#/oneOf/9/properties/params/required",
														keyword: "required",
														params: { missingProperty: "text" },
														message: "must have required property 'text'"
													};
													if (vErrors === null) vErrors = [err69];
													else vErrors.push(err69);
													errors++;
												}
												for (const key9 in data28) if (!(key9 === "conversation_handle" || key9 === "draft_handle" || key9 === "expected_revision" || key9 === "text")) {
													const err70 = {
														instancePath: instancePath + "/params",
														schemaPath: "#/oneOf/9/properties/params/additionalProperties",
														keyword: "additionalProperties",
														params: { additionalProperty: key9 },
														message: "must NOT have additional properties"
													};
													if (vErrors === null) vErrors = [err70];
													else vErrors.push(err70);
													errors++;
												}
												if (data28.conversation_handle !== void 0) {
													let data32 = data28.conversation_handle;
													if (typeof data32 === "string") {
														if (!pattern4.test(data32)) {
															const err71 = {
																instancePath: instancePath + "/params/conversation_handle",
																schemaPath: "#/$defs/hex32/pattern",
																keyword: "pattern",
																params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
																message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
															};
															if (vErrors === null) vErrors = [err71];
															else vErrors.push(err71);
															errors++;
														}
													} else {
														const err72 = {
															instancePath: instancePath + "/params/conversation_handle",
															schemaPath: "#/$defs/hex32/type",
															keyword: "type",
															params: { type: "string" },
															message: "must be string"
														};
														if (vErrors === null) vErrors = [err72];
														else vErrors.push(err72);
														errors++;
													}
												}
												if (data28.draft_handle !== void 0) {
													let data33 = data28.draft_handle;
													const _errs93 = errors;
													let valid30 = false;
													const _errs94 = errors;
													if (typeof data33 === "string") {
														if (!pattern4.test(data33)) {
															const err73 = {
																instancePath: instancePath + "/params/draft_handle",
																schemaPath: "#/$defs/hex32/pattern",
																keyword: "pattern",
																params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
																message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
															};
															if (vErrors === null) vErrors = [err73];
															else vErrors.push(err73);
															errors++;
														}
													} else {
														const err74 = {
															instancePath: instancePath + "/params/draft_handle",
															schemaPath: "#/$defs/hex32/type",
															keyword: "type",
															params: { type: "string" },
															message: "must be string"
														};
														if (vErrors === null) vErrors = [err74];
														else vErrors.push(err74);
														errors++;
													}
													var _valid3 = _errs94 === errors;
													valid30 = valid30 || _valid3;
													const _errs97 = errors;
													if (data33 !== null) {
														const err75 = {
															instancePath: instancePath + "/params/draft_handle",
															schemaPath: "#/oneOf/9/properties/params/properties/draft_handle/anyOf/1/type",
															keyword: "type",
															params: { type: "null" },
															message: "must be null"
														};
														if (vErrors === null) vErrors = [err75];
														else vErrors.push(err75);
														errors++;
													}
													var _valid3 = _errs97 === errors;
													valid30 = valid30 || _valid3;
													if (!valid30) {
														const err76 = {
															instancePath: instancePath + "/params/draft_handle",
															schemaPath: "#/oneOf/9/properties/params/properties/draft_handle/anyOf",
															keyword: "anyOf",
															params: {},
															message: "must match a schema in anyOf"
														};
														if (vErrors === null) vErrors = [err76];
														else vErrors.push(err76);
														errors++;
													} else {
														errors = _errs93;
														if (vErrors !== null) {
															if (_errs93) vErrors.length = _errs93;
															else vErrors = null;
														}
													}
												}
												if (data28.expected_revision !== void 0) {
													let data34 = data28.expected_revision;
													const _errs100 = errors;
													let valid32 = false;
													const _errs101 = errors;
													if (typeof data34 === "string") {
														if (!pattern7.test(data34)) {
															const err77 = {
																instancePath: instancePath + "/params/expected_revision",
																schemaPath: "#/$defs/u64/pattern",
																keyword: "pattern",
																params: { pattern: "^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])" },
																message: "must match pattern \"^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])\""
															};
															if (vErrors === null) vErrors = [err77];
															else vErrors.push(err77);
															errors++;
														}
													} else {
														const err78 = {
															instancePath: instancePath + "/params/expected_revision",
															schemaPath: "#/$defs/u64/type",
															keyword: "type",
															params: { type: "string" },
															message: "must be string"
														};
														if (vErrors === null) vErrors = [err78];
														else vErrors.push(err78);
														errors++;
													}
													var _valid4 = _errs101 === errors;
													valid32 = valid32 || _valid4;
													const _errs104 = errors;
													if (data34 !== null) {
														const err79 = {
															instancePath: instancePath + "/params/expected_revision",
															schemaPath: "#/oneOf/9/properties/params/properties/expected_revision/anyOf/1/type",
															keyword: "type",
															params: { type: "null" },
															message: "must be null"
														};
														if (vErrors === null) vErrors = [err79];
														else vErrors.push(err79);
														errors++;
													}
													var _valid4 = _errs104 === errors;
													valid32 = valid32 || _valid4;
													if (!valid32) {
														const err80 = {
															instancePath: instancePath + "/params/expected_revision",
															schemaPath: "#/oneOf/9/properties/params/properties/expected_revision/anyOf",
															keyword: "anyOf",
															params: {},
															message: "must match a schema in anyOf"
														};
														if (vErrors === null) vErrors = [err80];
														else vErrors.push(err80);
														errors++;
													} else {
														errors = _errs100;
														if (vErrors !== null) {
															if (_errs100) vErrors.length = _errs100;
															else vErrors = null;
														}
													}
												}
												if (data28.text !== void 0) {
													let data35 = data28.text;
													if (typeof data35 === "string") {
														if (func1(data35) > 8192) {
															const err81 = {
																instancePath: instancePath + "/params/text",
																schemaPath: "#/oneOf/9/properties/params/properties/text/maxLength",
																keyword: "maxLength",
																params: { limit: 8192 },
																message: "must NOT have more than 8192 characters"
															};
															if (vErrors === null) vErrors = [err81];
															else vErrors.push(err81);
															errors++;
														}
													} else {
														const err82 = {
															instancePath: instancePath + "/params/text",
															schemaPath: "#/oneOf/9/properties/params/properties/text/type",
															keyword: "type",
															params: { type: "string" },
															message: "must be string"
														};
														if (vErrors === null) vErrors = [err82];
														else vErrors.push(err82);
														errors++;
													}
												}
											} else {
												const err83 = {
													instancePath: instancePath + "/params",
													schemaPath: "#/oneOf/9/properties/params/type",
													keyword: "type",
													params: { type: "object" },
													message: "must be object"
												};
												if (vErrors === null) vErrors = [err83];
												else vErrors.push(err83);
												errors++;
											}
										}
									}
									var _valid0 = _errs72 === errors;
									if (_valid0 && valid0) {
										valid0 = false;
										passing0 = [passing0, 9];
									} else {
										if (_valid0) {
											valid0 = true;
											passing0 = 9;
											if (props0 !== true) {
												props0 = props0 || {};
												props0.method = true;
												props0.params = true;
											}
										}
										const _errs108 = errors;
										if (data && typeof data == "object" && !Array.isArray(data)) {
											if (data.method !== void 0) {
												if ("message.send" !== data.method) {
													const err84 = {
														instancePath: instancePath + "/method",
														schemaPath: "#/oneOf/10/properties/method/const",
														keyword: "const",
														params: { allowedValue: "message.send" },
														message: "must be equal to constant"
													};
													if (vErrors === null) vErrors = [err84];
													else vErrors.push(err84);
													errors++;
												}
											}
											if (data.params !== void 0) {
												let data37 = data.params;
												if (data37 && typeof data37 == "object" && !Array.isArray(data37)) {
													if (data37.draft_handle === void 0) {
														const err85 = {
															instancePath: instancePath + "/params",
															schemaPath: "#/oneOf/10/properties/params/required",
															keyword: "required",
															params: { missingProperty: "draft_handle" },
															message: "must have required property 'draft_handle'"
														};
														if (vErrors === null) vErrors = [err85];
														else vErrors.push(err85);
														errors++;
													}
													if (data37.draft_revision === void 0) {
														const err86 = {
															instancePath: instancePath + "/params",
															schemaPath: "#/oneOf/10/properties/params/required",
															keyword: "required",
															params: { missingProperty: "draft_revision" },
															message: "must have required property 'draft_revision'"
														};
														if (vErrors === null) vErrors = [err86];
														else vErrors.push(err86);
														errors++;
													}
													if (data37.client_operation_id === void 0) {
														const err87 = {
															instancePath: instancePath + "/params",
															schemaPath: "#/oneOf/10/properties/params/required",
															keyword: "required",
															params: { missingProperty: "client_operation_id" },
															message: "must have required property 'client_operation_id'"
														};
														if (vErrors === null) vErrors = [err87];
														else vErrors.push(err87);
														errors++;
													}
													for (const key10 in data37) if (!(key10 === "draft_handle" || key10 === "draft_revision" || key10 === "client_operation_id")) {
														const err88 = {
															instancePath: instancePath + "/params",
															schemaPath: "#/oneOf/10/properties/params/additionalProperties",
															keyword: "additionalProperties",
															params: { additionalProperty: key10 },
															message: "must NOT have additional properties"
														};
														if (vErrors === null) vErrors = [err88];
														else vErrors.push(err88);
														errors++;
													}
													if (data37.draft_handle !== void 0) {
														let data38 = data37.draft_handle;
														if (typeof data38 === "string") {
															if (!pattern4.test(data38)) {
																const err89 = {
																	instancePath: instancePath + "/params/draft_handle",
																	schemaPath: "#/$defs/hex32/pattern",
																	keyword: "pattern",
																	params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
																	message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
																};
																if (vErrors === null) vErrors = [err89];
																else vErrors.push(err89);
																errors++;
															}
														} else {
															const err90 = {
																instancePath: instancePath + "/params/draft_handle",
																schemaPath: "#/$defs/hex32/type",
																keyword: "type",
																params: { type: "string" },
																message: "must be string"
															};
															if (vErrors === null) vErrors = [err90];
															else vErrors.push(err90);
															errors++;
														}
													}
													if (data37.draft_revision !== void 0) {
														let data39 = data37.draft_revision;
														if (typeof data39 === "string") {
															if (!pattern7.test(data39)) {
																const err91 = {
																	instancePath: instancePath + "/params/draft_revision",
																	schemaPath: "#/$defs/u64/pattern",
																	keyword: "pattern",
																	params: { pattern: "^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])" },
																	message: "must match pattern \"^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])\""
																};
																if (vErrors === null) vErrors = [err91];
																else vErrors.push(err91);
																errors++;
															}
														} else {
															const err92 = {
																instancePath: instancePath + "/params/draft_revision",
																schemaPath: "#/$defs/u64/type",
																keyword: "type",
																params: { type: "string" },
																message: "must be string"
															};
															if (vErrors === null) vErrors = [err92];
															else vErrors.push(err92);
															errors++;
														}
													}
													if (data37.client_operation_id !== void 0) {
														let data40 = data37.client_operation_id;
														if (typeof data40 === "string") {
															if (!pattern6.test(data40)) {
																const err93 = {
																	instancePath: instancePath + "/params/client_operation_id",
																	schemaPath: "#/$defs/uuid4/pattern",
																	keyword: "pattern",
																	params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])" },
																	message: "must match pattern \"^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])\""
																};
																if (vErrors === null) vErrors = [err93];
																else vErrors.push(err93);
																errors++;
															}
														} else {
															const err94 = {
																instancePath: instancePath + "/params/client_operation_id",
																schemaPath: "#/$defs/uuid4/type",
																keyword: "type",
																params: { type: "string" },
																message: "must be string"
															};
															if (vErrors === null) vErrors = [err94];
															else vErrors.push(err94);
															errors++;
														}
													}
												} else {
													const err95 = {
														instancePath: instancePath + "/params",
														schemaPath: "#/oneOf/10/properties/params/type",
														keyword: "type",
														params: { type: "object" },
														message: "must be object"
													};
													if (vErrors === null) vErrors = [err95];
													else vErrors.push(err95);
													errors++;
												}
											}
										}
										var _valid0 = _errs108 === errors;
										if (_valid0 && valid0) {
											valid0 = false;
											passing0 = [passing0, 10];
										} else {
											if (_valid0) {
												valid0 = true;
												passing0 = 10;
												if (props0 !== true) {
													props0 = props0 || {};
													props0.method = true;
													props0.params = true;
												}
											}
											const _errs122 = errors;
											if (data && typeof data == "object" && !Array.isArray(data)) {
												if (data.method !== void 0) {
													if ("operation.query" !== data.method) {
														const err96 = {
															instancePath: instancePath + "/method",
															schemaPath: "#/oneOf/11/properties/method/const",
															keyword: "const",
															params: { allowedValue: "operation.query" },
															message: "must be equal to constant"
														};
														if (vErrors === null) vErrors = [err96];
														else vErrors.push(err96);
														errors++;
													}
												}
												if (data.params !== void 0) {
													let data42 = data.params;
													if (data42 && typeof data42 == "object" && !Array.isArray(data42)) {
														if (data42.operation_handle === void 0) {
															const err97 = {
																instancePath: instancePath + "/params",
																schemaPath: "#/oneOf/11/properties/params/required",
																keyword: "required",
																params: { missingProperty: "operation_handle" },
																message: "must have required property 'operation_handle'"
															};
															if (vErrors === null) vErrors = [err97];
															else vErrors.push(err97);
															errors++;
														}
														for (const key11 in data42) if (!(key11 === "operation_handle")) {
															const err98 = {
																instancePath: instancePath + "/params",
																schemaPath: "#/oneOf/11/properties/params/additionalProperties",
																keyword: "additionalProperties",
																params: { additionalProperty: key11 },
																message: "must NOT have additional properties"
															};
															if (vErrors === null) vErrors = [err98];
															else vErrors.push(err98);
															errors++;
														}
														if (data42.operation_handle !== void 0) {
															let data43 = data42.operation_handle;
															if (typeof data43 === "string") {
																if (!pattern4.test(data43)) {
																	const err99 = {
																		instancePath: instancePath + "/params/operation_handle",
																		schemaPath: "#/$defs/hex32/pattern",
																		keyword: "pattern",
																		params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
																		message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
																	};
																	if (vErrors === null) vErrors = [err99];
																	else vErrors.push(err99);
																	errors++;
																}
															} else {
																const err100 = {
																	instancePath: instancePath + "/params/operation_handle",
																	schemaPath: "#/$defs/hex32/type",
																	keyword: "type",
																	params: { type: "string" },
																	message: "must be string"
																};
																if (vErrors === null) vErrors = [err100];
																else vErrors.push(err100);
																errors++;
															}
														}
													} else {
														const err101 = {
															instancePath: instancePath + "/params",
															schemaPath: "#/oneOf/11/properties/params/type",
															keyword: "type",
															params: { type: "object" },
															message: "must be object"
														};
														if (vErrors === null) vErrors = [err101];
														else vErrors.push(err101);
														errors++;
													}
												}
											}
											var _valid0 = _errs122 === errors;
											if (_valid0 && valid0) {
												valid0 = false;
												passing0 = [passing0, 11];
											} else {
												if (_valid0) {
													valid0 = true;
													passing0 = 11;
													if (props0 !== true) {
														props0 = props0 || {};
														props0.method = true;
														props0.params = true;
													}
												}
												const _errs130 = errors;
												if (data && typeof data == "object" && !Array.isArray(data)) {
													if (data.method !== void 0) {
														if ("operation.cancel" !== data.method) {
															const err102 = {
																instancePath: instancePath + "/method",
																schemaPath: "#/oneOf/12/properties/method/const",
																keyword: "const",
																params: { allowedValue: "operation.cancel" },
																message: "must be equal to constant"
															};
															if (vErrors === null) vErrors = [err102];
															else vErrors.push(err102);
															errors++;
														}
													}
													if (data.params !== void 0) {
														let data45 = data.params;
														if (data45 && typeof data45 == "object" && !Array.isArray(data45)) {
															if (data45.operation_handle === void 0) {
																const err103 = {
																	instancePath: instancePath + "/params",
																	schemaPath: "#/oneOf/12/properties/params/required",
																	keyword: "required",
																	params: { missingProperty: "operation_handle" },
																	message: "must have required property 'operation_handle'"
																};
																if (vErrors === null) vErrors = [err103];
																else vErrors.push(err103);
																errors++;
															}
															for (const key12 in data45) if (!(key12 === "operation_handle")) {
																const err104 = {
																	instancePath: instancePath + "/params",
																	schemaPath: "#/oneOf/12/properties/params/additionalProperties",
																	keyword: "additionalProperties",
																	params: { additionalProperty: key12 },
																	message: "must NOT have additional properties"
																};
																if (vErrors === null) vErrors = [err104];
																else vErrors.push(err104);
																errors++;
															}
															if (data45.operation_handle !== void 0) {
																let data46 = data45.operation_handle;
																if (typeof data46 === "string") {
																	if (!pattern4.test(data46)) {
																		const err105 = {
																			instancePath: instancePath + "/params/operation_handle",
																			schemaPath: "#/$defs/hex32/pattern",
																			keyword: "pattern",
																			params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
																			message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
																		};
																		if (vErrors === null) vErrors = [err105];
																		else vErrors.push(err105);
																		errors++;
																	}
																} else {
																	const err106 = {
																		instancePath: instancePath + "/params/operation_handle",
																		schemaPath: "#/$defs/hex32/type",
																		keyword: "type",
																		params: { type: "string" },
																		message: "must be string"
																	};
																	if (vErrors === null) vErrors = [err106];
																	else vErrors.push(err106);
																	errors++;
																}
															}
														} else {
															const err107 = {
																instancePath: instancePath + "/params",
																schemaPath: "#/oneOf/12/properties/params/type",
																keyword: "type",
																params: { type: "object" },
																message: "must be object"
															};
															if (vErrors === null) vErrors = [err107];
															else vErrors.push(err107);
															errors++;
														}
													}
												}
												var _valid0 = _errs130 === errors;
												if (_valid0 && valid0) {
													valid0 = false;
													passing0 = [passing0, 12];
												} else {
													if (_valid0) {
														valid0 = true;
														passing0 = 12;
														if (props0 !== true) {
															props0 = props0 || {};
															props0.method = true;
															props0.params = true;
														}
													}
													const _errs138 = errors;
													if (data && typeof data == "object" && !Array.isArray(data)) {
														if (data.method !== void 0) {
															if ("attachment.import" !== data.method) {
																const err108 = {
																	instancePath: instancePath + "/method",
																	schemaPath: "#/oneOf/13/properties/method/const",
																	keyword: "const",
																	params: { allowedValue: "attachment.import" },
																	message: "must be equal to constant"
																};
																if (vErrors === null) vErrors = [err108];
																else vErrors.push(err108);
																errors++;
															}
														}
														if (data.params !== void 0) {
															let data48 = data.params;
															if (data48 && typeof data48 == "object" && !Array.isArray(data48)) {
																if (data48.conversation_handle === void 0) {
																	const err109 = {
																		instancePath: instancePath + "/params",
																		schemaPath: "#/oneOf/13/properties/params/required",
																		keyword: "required",
																		params: { missingProperty: "conversation_handle" },
																		message: "must have required property 'conversation_handle'"
																	};
																	if (vErrors === null) vErrors = [err109];
																	else vErrors.push(err109);
																	errors++;
																}
																if (data48.client_operation_id === void 0) {
																	const err110 = {
																		instancePath: instancePath + "/params",
																		schemaPath: "#/oneOf/13/properties/params/required",
																		keyword: "required",
																		params: { missingProperty: "client_operation_id" },
																		message: "must have required property 'client_operation_id'"
																	};
																	if (vErrors === null) vErrors = [err110];
																	else vErrors.push(err110);
																	errors++;
																}
																for (const key13 in data48) if (!(key13 === "conversation_handle" || key13 === "client_operation_id")) {
																	const err111 = {
																		instancePath: instancePath + "/params",
																		schemaPath: "#/oneOf/13/properties/params/additionalProperties",
																		keyword: "additionalProperties",
																		params: { additionalProperty: key13 },
																		message: "must NOT have additional properties"
																	};
																	if (vErrors === null) vErrors = [err111];
																	else vErrors.push(err111);
																	errors++;
																}
																if (data48.conversation_handle !== void 0) {
																	let data49 = data48.conversation_handle;
																	if (typeof data49 === "string") {
																		if (!pattern4.test(data49)) {
																			const err112 = {
																				instancePath: instancePath + "/params/conversation_handle",
																				schemaPath: "#/$defs/hex32/pattern",
																				keyword: "pattern",
																				params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
																				message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
																			};
																			if (vErrors === null) vErrors = [err112];
																			else vErrors.push(err112);
																			errors++;
																		}
																	} else {
																		const err113 = {
																			instancePath: instancePath + "/params/conversation_handle",
																			schemaPath: "#/$defs/hex32/type",
																			keyword: "type",
																			params: { type: "string" },
																			message: "must be string"
																		};
																		if (vErrors === null) vErrors = [err113];
																		else vErrors.push(err113);
																		errors++;
																	}
																}
																if (data48.client_operation_id !== void 0) {
																	let data50 = data48.client_operation_id;
																	if (typeof data50 === "string") {
																		if (!pattern6.test(data50)) {
																			const err114 = {
																				instancePath: instancePath + "/params/client_operation_id",
																				schemaPath: "#/$defs/uuid4/pattern",
																				keyword: "pattern",
																				params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])" },
																				message: "must match pattern \"^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])\""
																			};
																			if (vErrors === null) vErrors = [err114];
																			else vErrors.push(err114);
																			errors++;
																		}
																	} else {
																		const err115 = {
																			instancePath: instancePath + "/params/client_operation_id",
																			schemaPath: "#/$defs/uuid4/type",
																			keyword: "type",
																			params: { type: "string" },
																			message: "must be string"
																		};
																		if (vErrors === null) vErrors = [err115];
																		else vErrors.push(err115);
																		errors++;
																	}
																}
															} else {
																const err116 = {
																	instancePath: instancePath + "/params",
																	schemaPath: "#/oneOf/13/properties/params/type",
																	keyword: "type",
																	params: { type: "object" },
																	message: "must be object"
																};
																if (vErrors === null) vErrors = [err116];
																else vErrors.push(err116);
																errors++;
															}
														}
													}
													var _valid0 = _errs138 === errors;
													if (_valid0 && valid0) {
														valid0 = false;
														passing0 = [passing0, 13];
													} else {
														if (_valid0) {
															valid0 = true;
															passing0 = 13;
															if (props0 !== true) {
																props0 = props0 || {};
																props0.method = true;
																props0.params = true;
															}
														}
														const _errs149 = errors;
														if (data && typeof data == "object" && !Array.isArray(data)) {
															if (data.method !== void 0) {
																if ("attachment.open" !== data.method) {
																	const err117 = {
																		instancePath: instancePath + "/method",
																		schemaPath: "#/oneOf/14/properties/method/const",
																		keyword: "const",
																		params: { allowedValue: "attachment.open" },
																		message: "must be equal to constant"
																	};
																	if (vErrors === null) vErrors = [err117];
																	else vErrors.push(err117);
																	errors++;
																}
															}
															if (data.params !== void 0) {
																let data52 = data.params;
																if (data52 && typeof data52 == "object" && !Array.isArray(data52)) {
																	if (data52.attachment_handle === void 0) {
																		const err118 = {
																			instancePath: instancePath + "/params",
																			schemaPath: "#/oneOf/14/properties/params/required",
																			keyword: "required",
																			params: { missingProperty: "attachment_handle" },
																			message: "must have required property 'attachment_handle'"
																		};
																		if (vErrors === null) vErrors = [err118];
																		else vErrors.push(err118);
																		errors++;
																	}
																	for (const key14 in data52) if (!(key14 === "attachment_handle")) {
																		const err119 = {
																			instancePath: instancePath + "/params",
																			schemaPath: "#/oneOf/14/properties/params/additionalProperties",
																			keyword: "additionalProperties",
																			params: { additionalProperty: key14 },
																			message: "must NOT have additional properties"
																		};
																		if (vErrors === null) vErrors = [err119];
																		else vErrors.push(err119);
																		errors++;
																	}
																	if (data52.attachment_handle !== void 0) {
																		let data53 = data52.attachment_handle;
																		if (typeof data53 === "string") {
																			if (!pattern4.test(data53)) {
																				const err120 = {
																					instancePath: instancePath + "/params/attachment_handle",
																					schemaPath: "#/$defs/hex32/pattern",
																					keyword: "pattern",
																					params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
																					message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
																				};
																				if (vErrors === null) vErrors = [err120];
																				else vErrors.push(err120);
																				errors++;
																			}
																		} else {
																			const err121 = {
																				instancePath: instancePath + "/params/attachment_handle",
																				schemaPath: "#/$defs/hex32/type",
																				keyword: "type",
																				params: { type: "string" },
																				message: "must be string"
																			};
																			if (vErrors === null) vErrors = [err121];
																			else vErrors.push(err121);
																			errors++;
																		}
																	}
																} else {
																	const err122 = {
																		instancePath: instancePath + "/params",
																		schemaPath: "#/oneOf/14/properties/params/type",
																		keyword: "type",
																		params: { type: "object" },
																		message: "must be object"
																	};
																	if (vErrors === null) vErrors = [err122];
																	else vErrors.push(err122);
																	errors++;
																}
															}
														}
														var _valid0 = _errs149 === errors;
														if (_valid0 && valid0) {
															valid0 = false;
															passing0 = [passing0, 14];
														} else {
															if (_valid0) {
																valid0 = true;
																passing0 = 14;
																if (props0 !== true) {
																	props0 = props0 || {};
																	props0.method = true;
																	props0.params = true;
																}
															}
															const _errs157 = errors;
															if (data && typeof data == "object" && !Array.isArray(data)) {
																if (data.method !== void 0) {
																	if ("attachment.export" !== data.method) {
																		const err123 = {
																			instancePath: instancePath + "/method",
																			schemaPath: "#/oneOf/15/properties/method/const",
																			keyword: "const",
																			params: { allowedValue: "attachment.export" },
																			message: "must be equal to constant"
																		};
																		if (vErrors === null) vErrors = [err123];
																		else vErrors.push(err123);
																		errors++;
																	}
																}
																if (data.params !== void 0) {
																	let data55 = data.params;
																	if (data55 && typeof data55 == "object" && !Array.isArray(data55)) {
																		if (data55.attachment_handle === void 0) {
																			const err124 = {
																				instancePath: instancePath + "/params",
																				schemaPath: "#/oneOf/15/properties/params/required",
																				keyword: "required",
																				params: { missingProperty: "attachment_handle" },
																				message: "must have required property 'attachment_handle'"
																			};
																			if (vErrors === null) vErrors = [err124];
																			else vErrors.push(err124);
																			errors++;
																		}
																		if (data55.client_operation_id === void 0) {
																			const err125 = {
																				instancePath: instancePath + "/params",
																				schemaPath: "#/oneOf/15/properties/params/required",
																				keyword: "required",
																				params: { missingProperty: "client_operation_id" },
																				message: "must have required property 'client_operation_id'"
																			};
																			if (vErrors === null) vErrors = [err125];
																			else vErrors.push(err125);
																			errors++;
																		}
																		for (const key15 in data55) if (!(key15 === "attachment_handle" || key15 === "client_operation_id")) {
																			const err126 = {
																				instancePath: instancePath + "/params",
																				schemaPath: "#/oneOf/15/properties/params/additionalProperties",
																				keyword: "additionalProperties",
																				params: { additionalProperty: key15 },
																				message: "must NOT have additional properties"
																			};
																			if (vErrors === null) vErrors = [err126];
																			else vErrors.push(err126);
																			errors++;
																		}
																		if (data55.attachment_handle !== void 0) {
																			let data56 = data55.attachment_handle;
																			if (typeof data56 === "string") {
																				if (!pattern4.test(data56)) {
																					const err127 = {
																						instancePath: instancePath + "/params/attachment_handle",
																						schemaPath: "#/$defs/hex32/pattern",
																						keyword: "pattern",
																						params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
																						message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
																					};
																					if (vErrors === null) vErrors = [err127];
																					else vErrors.push(err127);
																					errors++;
																				}
																			} else {
																				const err128 = {
																					instancePath: instancePath + "/params/attachment_handle",
																					schemaPath: "#/$defs/hex32/type",
																					keyword: "type",
																					params: { type: "string" },
																					message: "must be string"
																				};
																				if (vErrors === null) vErrors = [err128];
																				else vErrors.push(err128);
																				errors++;
																			}
																		}
																		if (data55.client_operation_id !== void 0) {
																			let data57 = data55.client_operation_id;
																			if (typeof data57 === "string") {
																				if (!pattern6.test(data57)) {
																					const err129 = {
																						instancePath: instancePath + "/params/client_operation_id",
																						schemaPath: "#/$defs/uuid4/pattern",
																						keyword: "pattern",
																						params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])" },
																						message: "must match pattern \"^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])\""
																					};
																					if (vErrors === null) vErrors = [err129];
																					else vErrors.push(err129);
																					errors++;
																				}
																			} else {
																				const err130 = {
																					instancePath: instancePath + "/params/client_operation_id",
																					schemaPath: "#/$defs/uuid4/type",
																					keyword: "type",
																					params: { type: "string" },
																					message: "must be string"
																				};
																				if (vErrors === null) vErrors = [err130];
																				else vErrors.push(err130);
																				errors++;
																			}
																		}
																	} else {
																		const err131 = {
																			instancePath: instancePath + "/params",
																			schemaPath: "#/oneOf/15/properties/params/type",
																			keyword: "type",
																			params: { type: "object" },
																			message: "must be object"
																		};
																		if (vErrors === null) vErrors = [err131];
																		else vErrors.push(err131);
																		errors++;
																	}
																}
															}
															var _valid0 = _errs157 === errors;
															if (_valid0 && valid0) {
																valid0 = false;
																passing0 = [passing0, 15];
															} else if (_valid0) {
																valid0 = true;
																passing0 = 15;
																if (props0 !== true) {
																	props0 = props0 || {};
																	props0.method = true;
																	props0.params = true;
																}
															}
														}
													}
												}
											}
										}
									}
								}
							}
						}
					}
				}
			}
		}
	}
	if (!valid0) {
		const err132 = {
			instancePath,
			schemaPath: "#/oneOf",
			keyword: "oneOf",
			params: { passingSchemas: passing0 },
			message: "must match exactly one schema in oneOf"
		};
		if (vErrors === null) vErrors = [err132];
		else vErrors.push(err132);
		errors++;
	} else {
		errors = _errs1;
		if (vErrors !== null) {
			if (_errs1) vErrors.length = _errs1;
			else vErrors = null;
		}
	}
	if (data && typeof data == "object" && !Array.isArray(data)) {
		if (data.v === void 0) {
			const err133 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "v" },
				message: "must have required property 'v'"
			};
			if (vErrors === null) vErrors = [err133];
			else vErrors.push(err133);
			errors++;
		}
		if (data.ipc_session_id === void 0) {
			const err134 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "ipc_session_id" },
				message: "must have required property 'ipc_session_id'"
			};
			if (vErrors === null) vErrors = [err134];
			else vErrors.push(err134);
			errors++;
		}
		if (data.runtime_id === void 0) {
			const err135 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "runtime_id" },
				message: "must have required property 'runtime_id'"
			};
			if (vErrors === null) vErrors = [err135];
			else vErrors.push(err135);
			errors++;
		}
		if (data.account_epoch === void 0) {
			const err136 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "account_epoch" },
				message: "must have required property 'account_epoch'"
			};
			if (vErrors === null) vErrors = [err136];
			else vErrors.push(err136);
			errors++;
		}
		if (data.type === void 0) {
			const err137 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "type" },
				message: "must have required property 'type'"
			};
			if (vErrors === null) vErrors = [err137];
			else vErrors.push(err137);
			errors++;
		}
		if (data.request_id === void 0) {
			const err138 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "request_id" },
				message: "must have required property 'request_id'"
			};
			if (vErrors === null) vErrors = [err138];
			else vErrors.push(err138);
			errors++;
		}
		if (data.method === void 0) {
			const err139 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "method" },
				message: "must have required property 'method'"
			};
			if (vErrors === null) vErrors = [err139];
			else vErrors.push(err139);
			errors++;
		}
		if (data.params === void 0) {
			const err140 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "params" },
				message: "must have required property 'params'"
			};
			if (vErrors === null) vErrors = [err140];
			else vErrors.push(err140);
			errors++;
		}
		for (const key16 in data) if (!(key16 === "v" || key16 === "ipc_session_id" || key16 === "runtime_id" || key16 === "account_epoch" || key16 === "type" || key16 === "request_id" || key16 === "method" || key16 === "params")) {
			const err141 = {
				instancePath,
				schemaPath: "#/additionalProperties",
				keyword: "additionalProperties",
				params: { additionalProperty: key16 },
				message: "must NOT have additional properties"
			};
			if (vErrors === null) vErrors = [err141];
			else vErrors.push(err141);
			errors++;
		}
		if (data.v !== void 0) {
			if ("ECIPC/1" !== data.v) {
				const err142 = {
					instancePath: instancePath + "/v",
					schemaPath: "#/properties/v/const",
					keyword: "const",
					params: { allowedValue: "ECIPC/1" },
					message: "must be equal to constant"
				};
				if (vErrors === null) vErrors = [err142];
				else vErrors.push(err142);
				errors++;
			}
		}
		if (data.ipc_session_id !== void 0) {
			let data59 = data.ipc_session_id;
			if (typeof data59 === "string") {
				if (!pattern4.test(data59)) {
					const err143 = {
						instancePath: instancePath + "/ipc_session_id",
						schemaPath: "#/$defs/hex32/pattern",
						keyword: "pattern",
						params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
						message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err143];
					else vErrors.push(err143);
					errors++;
				}
			} else {
				const err144 = {
					instancePath: instancePath + "/ipc_session_id",
					schemaPath: "#/$defs/hex32/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err144];
				else vErrors.push(err144);
				errors++;
			}
		}
		if (data.runtime_id !== void 0) {
			let data60 = data.runtime_id;
			if (typeof data60 === "string") {
				if (!pattern6.test(data60)) {
					const err145 = {
						instancePath: instancePath + "/runtime_id",
						schemaPath: "#/$defs/uuid4/pattern",
						keyword: "pattern",
						params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])" },
						message: "must match pattern \"^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err145];
					else vErrors.push(err145);
					errors++;
				}
			} else {
				const err146 = {
					instancePath: instancePath + "/runtime_id",
					schemaPath: "#/$defs/uuid4/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err146];
				else vErrors.push(err146);
				errors++;
			}
		}
		if (data.account_epoch !== void 0) {
			let data61 = data.account_epoch;
			if (typeof data61 === "string") {
				if (!pattern7.test(data61)) {
					const err147 = {
						instancePath: instancePath + "/account_epoch",
						schemaPath: "#/$defs/u64/pattern",
						keyword: "pattern",
						params: { pattern: "^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])" },
						message: "must match pattern \"^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err147];
					else vErrors.push(err147);
					errors++;
				}
			} else {
				const err148 = {
					instancePath: instancePath + "/account_epoch",
					schemaPath: "#/$defs/u64/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err148];
				else vErrors.push(err148);
				errors++;
			}
		}
		if (data.type !== void 0) {
			if ("request" !== data.type) {
				const err149 = {
					instancePath: instancePath + "/type",
					schemaPath: "#/properties/type/const",
					keyword: "const",
					params: { allowedValue: "request" },
					message: "must be equal to constant"
				};
				if (vErrors === null) vErrors = [err149];
				else vErrors.push(err149);
				errors++;
			}
		}
		if (data.request_id !== void 0) {
			if (!validate26(data.request_id, {
				instancePath: instancePath + "/request_id",
				parentData: data,
				parentDataProperty: "request_id",
				rootData,
				dynamicAnchors
			})) {
				vErrors = vErrors === null ? validate26.errors : vErrors.concat(validate26.errors);
				errors = vErrors.length;
			}
		}
		if (data.method !== void 0) {
			let data64 = data.method;
			if (!(data64 === "session.status" || data64 === "account.login" || data64 === "account.enroll" || data64 === "account.recover" || data64 === "account.unlock" || data64 === "account.lock" || data64 === "account.logout" || data64 === "conversation.list" || data64 === "message.read" || data64 === "draft.save" || data64 === "message.send" || data64 === "operation.query" || data64 === "operation.cancel" || data64 === "attachment.import" || data64 === "attachment.open" || data64 === "attachment.export")) {
				const err150 = {
					instancePath: instancePath + "/method",
					schemaPath: "#/properties/method/enum",
					keyword: "enum",
					params: { allowedValues: schema39.properties.method.enum },
					message: "must be equal to one of the allowed values"
				};
				if (vErrors === null) vErrors = [err150];
				else vErrors.push(err150);
				errors++;
			}
		}
	} else {
		const err151 = {
			instancePath,
			schemaPath: "#/type",
			keyword: "type",
			params: { type: "object" },
			message: "must be object"
		};
		if (vErrors === null) vErrors = [err151];
		else vErrors.push(err151);
		errors++;
	}
	validate25.errors = vErrors;
	return errors === 0;
}
validate25.evaluated = {
	"props": true,
	"dynamicProps": false,
	"dynamicItems": false
};
var schema64 = {
	"type": "object",
	"properties": {
		"v": { "const": "ECIPC/1" },
		"ipc_session_id": { "$ref": "#/$defs/hex32" },
		"runtime_id": { "$ref": "#/$defs/uuid4" },
		"account_epoch": { "$ref": "#/$defs/u64" },
		"type": { "const": "result" },
		"request_id": { "$ref": "#/$defs/request_id" },
		"method": { "enum": [
			"session.status",
			"account.login",
			"account.enroll",
			"account.recover",
			"account.unlock",
			"account.lock",
			"account.logout",
			"conversation.list",
			"message.read",
			"draft.save",
			"message.send",
			"operation.query",
			"operation.cancel",
			"attachment.import",
			"attachment.open",
			"attachment.export"
		] },
		"result": {}
	},
	"required": [
		"v",
		"ipc_session_id",
		"runtime_id",
		"account_epoch",
		"type",
		"request_id",
		"method",
		"result"
	],
	"additionalProperties": false,
	"oneOf": [
		{ "properties": {
			"method": { "const": "session.status" },
			"result": {
				"type": "object",
				"properties": {
					"state": { "enum": [
						"locked",
						"unlocked-online",
						"unlocked-offline",
						"recovery-required"
					] },
					"account_handle": { "anyOf": [{ "$ref": "#/$defs/hex32" }, { "type": "null" }] },
					"capabilities": {
						"type": "array",
						"items": { "enum": [
							"login",
							"local-read",
							"draft-save",
							"send",
							"preview-text",
							"export"
						] },
						"maxItems": 6,
						"uniqueItems": true
					},
					"final_authorization": { "const": false }
				},
				"required": [
					"state",
					"account_handle",
					"capabilities",
					"final_authorization"
				],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "account.login" },
			"result": {
				"type": "object",
				"properties": {
					"login_handle": { "$ref": "#/$defs/hex32" },
					"state": { "enum": [
						"layer1-complete",
						"session-ready",
						"enrollment-required"
					] },
					"expires_at_ms": { "$ref": "#/$defs/time" }
				},
				"required": [
					"login_handle",
					"state",
					"expires_at_ms"
				],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "account.enroll" },
			"result": {
				"type": "object",
				"properties": {
					"state": { "const": "device-registered" },
					"device_handle": { "$ref": "#/$defs/hex32" }
				},
				"required": ["state", "device_handle"],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "account.recover" },
			"result": {
				"type": "object",
				"properties": {
					"state": { "const": "recovery-completed" },
					"account_handle": { "$ref": "#/$defs/hex32" }
				},
				"required": ["state", "account_handle"],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "account.unlock" },
			"result": {
				"type": "object",
				"properties": {
					"state": { "const": "unlocked" },
					"account_handle": { "$ref": "#/$defs/hex32" }
				},
				"required": ["state", "account_handle"],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "account.lock" },
			"result": {
				"type": "object",
				"properties": { "state": { "const": "locked" } },
				"required": ["state"],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "account.logout" },
			"result": {
				"type": "object",
				"properties": { "state": { "const": "logged-out" } },
				"required": ["state"],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "conversation.list" },
			"result": {
				"type": "object",
				"properties": {
					"items": {
						"type": "array",
						"maxItems": 100,
						"items": {
							"type": "object",
							"properties": {
								"conversation_handle": { "$ref": "#/$defs/hex32" },
								"label": {
									"type": "string",
									"maxLength": 256
								},
								"last_message_at_ms": { "anyOf": [{ "$ref": "#/$defs/time" }, { "type": "null" }] }
							},
							"required": [
								"conversation_handle",
								"label",
								"last_message_at_ms"
							],
							"additionalProperties": false
						}
					},
					"next_cursor": { "anyOf": [{
						"type": "string",
						"minLength": 1,
						"maxLength": 512
					}, { "type": "null" }] }
				},
				"required": ["items", "next_cursor"],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "message.read" },
			"result": {
				"type": "object",
				"properties": {
					"stream_id": { "$ref": "#/$defs/uuid4" },
					"total_bytes": { "$ref": "#/$defs/u64" },
					"content_kind": { "const": "inert-text" }
				},
				"required": [
					"stream_id",
					"total_bytes",
					"content_kind"
				],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "draft.save" },
			"result": {
				"type": "object",
				"properties": {
					"draft_handle": { "$ref": "#/$defs/hex32" },
					"revision": { "$ref": "#/$defs/u64" }
				},
				"required": ["draft_handle", "revision"],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "message.send" },
			"result": {
				"type": "object",
				"properties": {
					"operation_handle": { "$ref": "#/$defs/hex32" },
					"state": { "enum": [
						"pending",
						"committed",
						"abandoned",
						"failed-closed",
						"unknown"
					] },
					"delivery_state": { "const": "not-asserted" }
				},
				"required": [
					"operation_handle",
					"state",
					"delivery_state"
				],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "operation.query" },
			"result": {
				"type": "object",
				"properties": {
					"operation_handle": { "$ref": "#/$defs/hex32" },
					"state": { "enum": [
						"pending",
						"committed",
						"abandoned",
						"failed-closed",
						"unknown"
					] },
					"delivery_state": { "const": "not-asserted" }
				},
				"required": [
					"operation_handle",
					"state",
					"delivery_state"
				],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "operation.cancel" },
			"result": {
				"type": "object",
				"properties": {
					"operation_handle": { "$ref": "#/$defs/hex32" },
					"state": { "enum": [
						"pending",
						"committed",
						"abandoned",
						"failed-closed",
						"unknown"
					] },
					"delivery_state": { "const": "not-asserted" }
				},
				"required": [
					"operation_handle",
					"state",
					"delivery_state"
				],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "attachment.import" },
			"result": {
				"type": "object",
				"properties": {
					"operation_handle": { "$ref": "#/$defs/hex32" },
					"attachment_handle": { "$ref": "#/$defs/hex32" },
					"bytes": { "$ref": "#/$defs/u64" }
				},
				"required": [
					"operation_handle",
					"attachment_handle",
					"bytes"
				],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "attachment.open" },
			"result": {
				"type": "object",
				"properties": {
					"stream_id": { "$ref": "#/$defs/uuid4" },
					"total_bytes": { "$ref": "#/$defs/u64" },
					"content_kind": { "const": "inert-text" }
				},
				"required": [
					"stream_id",
					"total_bytes",
					"content_kind"
				],
				"additionalProperties": false
			}
		} },
		{ "properties": {
			"method": { "const": "attachment.export" },
			"result": {
				"type": "object",
				"properties": {
					"operation_handle": { "$ref": "#/$defs/hex32" },
					"state": { "const": "exported" },
					"receipt_handle": { "$ref": "#/$defs/hex32" }
				},
				"required": [
					"operation_handle",
					"state",
					"receipt_handle"
				],
				"additionalProperties": false
			}
		} }
	],
	"x-direction": "core-to-client"
};
var func0 = (function equal(a, b) {
	if (a === b) return true;
	if (a && b && typeof a == "object" && typeof b == "object") {
		if (a.constructor !== b.constructor) return false;
		var length, i, keys;
		if (Array.isArray(a)) {
			length = a.length;
			if (length != b.length) return false;
			for (i = length; i-- !== 0;) if (!equal(a[i], b[i])) return false;
			return true;
		}
		if (a.constructor === RegExp) return a.source === b.source && a.flags === b.flags;
		if (a.valueOf !== Object.prototype.valueOf) return a.valueOf() === b.valueOf();
		if (a.toString !== Object.prototype.toString) return a.toString() === b.toString();
		keys = Object.keys(a);
		length = keys.length;
		if (length !== Object.keys(b).length) return false;
		for (i = length; i-- !== 0;) if (!Object.prototype.hasOwnProperty.call(b, keys[i])) return false;
		for (i = length; i-- !== 0;) {
			var key = keys[i];
			if (!equal(a[key], b[key])) return false;
		}
		return true;
	}
	return a !== a && b !== b;
});
function validate29(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
	let vErrors = null;
	let errors = 0;
	const evaluated0 = validate29.evaluated;
	if (evaluated0.dynamicProps) evaluated0.props = void 0;
	if (evaluated0.dynamicItems) evaluated0.items = void 0;
	const _errs1 = errors;
	let valid0 = false;
	let passing0 = null;
	const _errs2 = errors;
	if (data && typeof data == "object" && !Array.isArray(data)) {
		if (data.method !== void 0) {
			if ("session.status" !== data.method) {
				const err0 = {
					instancePath: instancePath + "/method",
					schemaPath: "#/oneOf/0/properties/method/const",
					keyword: "const",
					params: { allowedValue: "session.status" },
					message: "must be equal to constant"
				};
				if (vErrors === null) vErrors = [err0];
				else vErrors.push(err0);
				errors++;
			}
		}
		if (data.result !== void 0) {
			let data1 = data.result;
			if (data1 && typeof data1 == "object" && !Array.isArray(data1)) {
				if (data1.state === void 0) {
					const err1 = {
						instancePath: instancePath + "/result",
						schemaPath: "#/oneOf/0/properties/result/required",
						keyword: "required",
						params: { missingProperty: "state" },
						message: "must have required property 'state'"
					};
					if (vErrors === null) vErrors = [err1];
					else vErrors.push(err1);
					errors++;
				}
				if (data1.account_handle === void 0) {
					const err2 = {
						instancePath: instancePath + "/result",
						schemaPath: "#/oneOf/0/properties/result/required",
						keyword: "required",
						params: { missingProperty: "account_handle" },
						message: "must have required property 'account_handle'"
					};
					if (vErrors === null) vErrors = [err2];
					else vErrors.push(err2);
					errors++;
				}
				if (data1.capabilities === void 0) {
					const err3 = {
						instancePath: instancePath + "/result",
						schemaPath: "#/oneOf/0/properties/result/required",
						keyword: "required",
						params: { missingProperty: "capabilities" },
						message: "must have required property 'capabilities'"
					};
					if (vErrors === null) vErrors = [err3];
					else vErrors.push(err3);
					errors++;
				}
				if (data1.final_authorization === void 0) {
					const err4 = {
						instancePath: instancePath + "/result",
						schemaPath: "#/oneOf/0/properties/result/required",
						keyword: "required",
						params: { missingProperty: "final_authorization" },
						message: "must have required property 'final_authorization'"
					};
					if (vErrors === null) vErrors = [err4];
					else vErrors.push(err4);
					errors++;
				}
				for (const key0 in data1) if (!(key0 === "state" || key0 === "account_handle" || key0 === "capabilities" || key0 === "final_authorization")) {
					const err5 = {
						instancePath: instancePath + "/result",
						schemaPath: "#/oneOf/0/properties/result/additionalProperties",
						keyword: "additionalProperties",
						params: { additionalProperty: key0 },
						message: "must NOT have additional properties"
					};
					if (vErrors === null) vErrors = [err5];
					else vErrors.push(err5);
					errors++;
				}
				if (data1.state !== void 0) {
					let data2 = data1.state;
					if (!(data2 === "locked" || data2 === "unlocked-online" || data2 === "unlocked-offline" || data2 === "recovery-required")) {
						const err6 = {
							instancePath: instancePath + "/result/state",
							schemaPath: "#/oneOf/0/properties/result/properties/state/enum",
							keyword: "enum",
							params: { allowedValues: schema64.oneOf[0].properties.result.properties.state.enum },
							message: "must be equal to one of the allowed values"
						};
						if (vErrors === null) vErrors = [err6];
						else vErrors.push(err6);
						errors++;
					}
				}
				if (data1.account_handle !== void 0) {
					let data3 = data1.account_handle;
					const _errs9 = errors;
					let valid3 = false;
					const _errs10 = errors;
					if (typeof data3 === "string") {
						if (!pattern4.test(data3)) {
							const err7 = {
								instancePath: instancePath + "/result/account_handle",
								schemaPath: "#/$defs/hex32/pattern",
								keyword: "pattern",
								params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
								message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
							};
							if (vErrors === null) vErrors = [err7];
							else vErrors.push(err7);
							errors++;
						}
					} else {
						const err8 = {
							instancePath: instancePath + "/result/account_handle",
							schemaPath: "#/$defs/hex32/type",
							keyword: "type",
							params: { type: "string" },
							message: "must be string"
						};
						if (vErrors === null) vErrors = [err8];
						else vErrors.push(err8);
						errors++;
					}
					var _valid1 = _errs10 === errors;
					valid3 = valid3 || _valid1;
					const _errs13 = errors;
					if (data3 !== null) {
						const err9 = {
							instancePath: instancePath + "/result/account_handle",
							schemaPath: "#/oneOf/0/properties/result/properties/account_handle/anyOf/1/type",
							keyword: "type",
							params: { type: "null" },
							message: "must be null"
						};
						if (vErrors === null) vErrors = [err9];
						else vErrors.push(err9);
						errors++;
					}
					var _valid1 = _errs13 === errors;
					valid3 = valid3 || _valid1;
					if (!valid3) {
						const err10 = {
							instancePath: instancePath + "/result/account_handle",
							schemaPath: "#/oneOf/0/properties/result/properties/account_handle/anyOf",
							keyword: "anyOf",
							params: {},
							message: "must match a schema in anyOf"
						};
						if (vErrors === null) vErrors = [err10];
						else vErrors.push(err10);
						errors++;
					} else {
						errors = _errs9;
						if (vErrors !== null) {
							if (_errs9) vErrors.length = _errs9;
							else vErrors = null;
						}
					}
				}
				if (data1.capabilities !== void 0) {
					let data4 = data1.capabilities;
					if (Array.isArray(data4)) {
						if (data4.length > 6) {
							const err11 = {
								instancePath: instancePath + "/result/capabilities",
								schemaPath: "#/oneOf/0/properties/result/properties/capabilities/maxItems",
								keyword: "maxItems",
								params: { limit: 6 },
								message: "must NOT have more than 6 items"
							};
							if (vErrors === null) vErrors = [err11];
							else vErrors.push(err11);
							errors++;
						}
						const len0 = data4.length;
						for (let i0 = 0; i0 < len0; i0++) {
							let data5 = data4[i0];
							if (!(data5 === "login" || data5 === "local-read" || data5 === "draft-save" || data5 === "send" || data5 === "preview-text" || data5 === "export")) {
								const err12 = {
									instancePath: instancePath + "/result/capabilities/" + i0,
									schemaPath: "#/oneOf/0/properties/result/properties/capabilities/items/enum",
									keyword: "enum",
									params: { allowedValues: schema64.oneOf[0].properties.result.properties.capabilities.items.enum },
									message: "must be equal to one of the allowed values"
								};
								if (vErrors === null) vErrors = [err12];
								else vErrors.push(err12);
								errors++;
							}
						}
						let i1 = data4.length;
						let j0;
						if (i1 > 1) {
							outer0: for (; i1--;) for (j0 = i1; j0--;) if (func0(data4[i1], data4[j0])) {
								const err13 = {
									instancePath: instancePath + "/result/capabilities",
									schemaPath: "#/oneOf/0/properties/result/properties/capabilities/uniqueItems",
									keyword: "uniqueItems",
									params: {
										i: i1,
										j: j0
									},
									message: "must NOT have duplicate items (items ## " + j0 + " and " + i1 + " are identical)"
								};
								if (vErrors === null) vErrors = [err13];
								else vErrors.push(err13);
								errors++;
								break outer0;
							}
						}
					} else {
						const err14 = {
							instancePath: instancePath + "/result/capabilities",
							schemaPath: "#/oneOf/0/properties/result/properties/capabilities/type",
							keyword: "type",
							params: { type: "array" },
							message: "must be array"
						};
						if (vErrors === null) vErrors = [err14];
						else vErrors.push(err14);
						errors++;
					}
				}
				if (data1.final_authorization !== void 0) {
					if (false !== data1.final_authorization) {
						const err15 = {
							instancePath: instancePath + "/result/final_authorization",
							schemaPath: "#/oneOf/0/properties/result/properties/final_authorization/const",
							keyword: "const",
							params: { allowedValue: false },
							message: "must be equal to constant"
						};
						if (vErrors === null) vErrors = [err15];
						else vErrors.push(err15);
						errors++;
					}
				}
			} else {
				const err16 = {
					instancePath: instancePath + "/result",
					schemaPath: "#/oneOf/0/properties/result/type",
					keyword: "type",
					params: { type: "object" },
					message: "must be object"
				};
				if (vErrors === null) vErrors = [err16];
				else vErrors.push(err16);
				errors++;
			}
		}
	}
	var _valid0 = _errs2 === errors;
	if (_valid0) {
		valid0 = true;
		passing0 = 0;
		var props0 = {};
		props0.method = true;
		props0.result = true;
	}
	const _errs19 = errors;
	if (data && typeof data == "object" && !Array.isArray(data)) {
		if (data.method !== void 0) {
			if ("account.login" !== data.method) {
				const err17 = {
					instancePath: instancePath + "/method",
					schemaPath: "#/oneOf/1/properties/method/const",
					keyword: "const",
					params: { allowedValue: "account.login" },
					message: "must be equal to constant"
				};
				if (vErrors === null) vErrors = [err17];
				else vErrors.push(err17);
				errors++;
			}
		}
		if (data.result !== void 0) {
			let data8 = data.result;
			if (data8 && typeof data8 == "object" && !Array.isArray(data8)) {
				if (data8.login_handle === void 0) {
					const err18 = {
						instancePath: instancePath + "/result",
						schemaPath: "#/oneOf/1/properties/result/required",
						keyword: "required",
						params: { missingProperty: "login_handle" },
						message: "must have required property 'login_handle'"
					};
					if (vErrors === null) vErrors = [err18];
					else vErrors.push(err18);
					errors++;
				}
				if (data8.state === void 0) {
					const err19 = {
						instancePath: instancePath + "/result",
						schemaPath: "#/oneOf/1/properties/result/required",
						keyword: "required",
						params: { missingProperty: "state" },
						message: "must have required property 'state'"
					};
					if (vErrors === null) vErrors = [err19];
					else vErrors.push(err19);
					errors++;
				}
				if (data8.expires_at_ms === void 0) {
					const err20 = {
						instancePath: instancePath + "/result",
						schemaPath: "#/oneOf/1/properties/result/required",
						keyword: "required",
						params: { missingProperty: "expires_at_ms" },
						message: "must have required property 'expires_at_ms'"
					};
					if (vErrors === null) vErrors = [err20];
					else vErrors.push(err20);
					errors++;
				}
				for (const key1 in data8) if (!(key1 === "login_handle" || key1 === "state" || key1 === "expires_at_ms")) {
					const err21 = {
						instancePath: instancePath + "/result",
						schemaPath: "#/oneOf/1/properties/result/additionalProperties",
						keyword: "additionalProperties",
						params: { additionalProperty: key1 },
						message: "must NOT have additional properties"
					};
					if (vErrors === null) vErrors = [err21];
					else vErrors.push(err21);
					errors++;
				}
				if (data8.login_handle !== void 0) {
					let data9 = data8.login_handle;
					if (typeof data9 === "string") {
						if (!pattern4.test(data9)) {
							const err22 = {
								instancePath: instancePath + "/result/login_handle",
								schemaPath: "#/$defs/hex32/pattern",
								keyword: "pattern",
								params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
								message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
							};
							if (vErrors === null) vErrors = [err22];
							else vErrors.push(err22);
							errors++;
						}
					} else {
						const err23 = {
							instancePath: instancePath + "/result/login_handle",
							schemaPath: "#/$defs/hex32/type",
							keyword: "type",
							params: { type: "string" },
							message: "must be string"
						};
						if (vErrors === null) vErrors = [err23];
						else vErrors.push(err23);
						errors++;
					}
				}
				if (data8.state !== void 0) {
					let data10 = data8.state;
					if (!(data10 === "layer1-complete" || data10 === "session-ready" || data10 === "enrollment-required")) {
						const err24 = {
							instancePath: instancePath + "/result/state",
							schemaPath: "#/oneOf/1/properties/result/properties/state/enum",
							keyword: "enum",
							params: { allowedValues: schema64.oneOf[1].properties.result.properties.state.enum },
							message: "must be equal to one of the allowed values"
						};
						if (vErrors === null) vErrors = [err24];
						else vErrors.push(err24);
						errors++;
					}
				}
				if (data8.expires_at_ms !== void 0) {
					let data11 = data8.expires_at_ms;
					if (!(typeof data11 == "number" && !(data11 % 1) && !isNaN(data11))) {
						const err25 = {
							instancePath: instancePath + "/result/expires_at_ms",
							schemaPath: "#/$defs/time/type",
							keyword: "type",
							params: { type: "integer" },
							message: "must be integer"
						};
						if (vErrors === null) vErrors = [err25];
						else vErrors.push(err25);
						errors++;
					}
					if (typeof data11 == "number") {
						if (data11 > 9007199254740991 || isNaN(data11)) {
							const err26 = {
								instancePath: instancePath + "/result/expires_at_ms",
								schemaPath: "#/$defs/time/maximum",
								keyword: "maximum",
								params: {
									comparison: "<=",
									limit: 9007199254740991
								},
								message: "must be <= 9007199254740991"
							};
							if (vErrors === null) vErrors = [err26];
							else vErrors.push(err26);
							errors++;
						}
						if (data11 < 0 || isNaN(data11)) {
							const err27 = {
								instancePath: instancePath + "/result/expires_at_ms",
								schemaPath: "#/$defs/time/minimum",
								keyword: "minimum",
								params: {
									comparison: ">=",
									limit: 0
								},
								message: "must be >= 0"
							};
							if (vErrors === null) vErrors = [err27];
							else vErrors.push(err27);
							errors++;
						}
					}
				}
			} else {
				const err28 = {
					instancePath: instancePath + "/result",
					schemaPath: "#/oneOf/1/properties/result/type",
					keyword: "type",
					params: { type: "object" },
					message: "must be object"
				};
				if (vErrors === null) vErrors = [err28];
				else vErrors.push(err28);
				errors++;
			}
		}
	}
	var _valid0 = _errs19 === errors;
	if (_valid0 && valid0) {
		valid0 = false;
		passing0 = [passing0, 1];
	} else {
		if (_valid0) {
			valid0 = true;
			passing0 = 1;
			if (props0 !== true) {
				props0 = props0 || {};
				props0.method = true;
				props0.result = true;
			}
		}
		const _errs31 = errors;
		if (data && typeof data == "object" && !Array.isArray(data)) {
			if (data.method !== void 0) {
				if ("account.enroll" !== data.method) {
					const err29 = {
						instancePath: instancePath + "/method",
						schemaPath: "#/oneOf/2/properties/method/const",
						keyword: "const",
						params: { allowedValue: "account.enroll" },
						message: "must be equal to constant"
					};
					if (vErrors === null) vErrors = [err29];
					else vErrors.push(err29);
					errors++;
				}
			}
			if (data.result !== void 0) {
				let data13 = data.result;
				if (data13 && typeof data13 == "object" && !Array.isArray(data13)) {
					if (data13.state === void 0) {
						const err30 = {
							instancePath: instancePath + "/result",
							schemaPath: "#/oneOf/2/properties/result/required",
							keyword: "required",
							params: { missingProperty: "state" },
							message: "must have required property 'state'"
						};
						if (vErrors === null) vErrors = [err30];
						else vErrors.push(err30);
						errors++;
					}
					if (data13.device_handle === void 0) {
						const err31 = {
							instancePath: instancePath + "/result",
							schemaPath: "#/oneOf/2/properties/result/required",
							keyword: "required",
							params: { missingProperty: "device_handle" },
							message: "must have required property 'device_handle'"
						};
						if (vErrors === null) vErrors = [err31];
						else vErrors.push(err31);
						errors++;
					}
					for (const key2 in data13) if (!(key2 === "state" || key2 === "device_handle")) {
						const err32 = {
							instancePath: instancePath + "/result",
							schemaPath: "#/oneOf/2/properties/result/additionalProperties",
							keyword: "additionalProperties",
							params: { additionalProperty: key2 },
							message: "must NOT have additional properties"
						};
						if (vErrors === null) vErrors = [err32];
						else vErrors.push(err32);
						errors++;
					}
					if (data13.state !== void 0) {
						if ("device-registered" !== data13.state) {
							const err33 = {
								instancePath: instancePath + "/result/state",
								schemaPath: "#/oneOf/2/properties/result/properties/state/const",
								keyword: "const",
								params: { allowedValue: "device-registered" },
								message: "must be equal to constant"
							};
							if (vErrors === null) vErrors = [err33];
							else vErrors.push(err33);
							errors++;
						}
					}
					if (data13.device_handle !== void 0) {
						let data15 = data13.device_handle;
						if (typeof data15 === "string") {
							if (!pattern4.test(data15)) {
								const err34 = {
									instancePath: instancePath + "/result/device_handle",
									schemaPath: "#/$defs/hex32/pattern",
									keyword: "pattern",
									params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
									message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
								};
								if (vErrors === null) vErrors = [err34];
								else vErrors.push(err34);
								errors++;
							}
						} else {
							const err35 = {
								instancePath: instancePath + "/result/device_handle",
								schemaPath: "#/$defs/hex32/type",
								keyword: "type",
								params: { type: "string" },
								message: "must be string"
							};
							if (vErrors === null) vErrors = [err35];
							else vErrors.push(err35);
							errors++;
						}
					}
				} else {
					const err36 = {
						instancePath: instancePath + "/result",
						schemaPath: "#/oneOf/2/properties/result/type",
						keyword: "type",
						params: { type: "object" },
						message: "must be object"
					};
					if (vErrors === null) vErrors = [err36];
					else vErrors.push(err36);
					errors++;
				}
			}
		}
		var _valid0 = _errs31 === errors;
		if (_valid0 && valid0) {
			valid0 = false;
			passing0 = [passing0, 2];
		} else {
			if (_valid0) {
				valid0 = true;
				passing0 = 2;
				if (props0 !== true) {
					props0 = props0 || {};
					props0.method = true;
					props0.result = true;
				}
			}
			const _errs40 = errors;
			if (data && typeof data == "object" && !Array.isArray(data)) {
				if (data.method !== void 0) {
					if ("account.recover" !== data.method) {
						const err37 = {
							instancePath: instancePath + "/method",
							schemaPath: "#/oneOf/3/properties/method/const",
							keyword: "const",
							params: { allowedValue: "account.recover" },
							message: "must be equal to constant"
						};
						if (vErrors === null) vErrors = [err37];
						else vErrors.push(err37);
						errors++;
					}
				}
				if (data.result !== void 0) {
					let data17 = data.result;
					if (data17 && typeof data17 == "object" && !Array.isArray(data17)) {
						if (data17.state === void 0) {
							const err38 = {
								instancePath: instancePath + "/result",
								schemaPath: "#/oneOf/3/properties/result/required",
								keyword: "required",
								params: { missingProperty: "state" },
								message: "must have required property 'state'"
							};
							if (vErrors === null) vErrors = [err38];
							else vErrors.push(err38);
							errors++;
						}
						if (data17.account_handle === void 0) {
							const err39 = {
								instancePath: instancePath + "/result",
								schemaPath: "#/oneOf/3/properties/result/required",
								keyword: "required",
								params: { missingProperty: "account_handle" },
								message: "must have required property 'account_handle'"
							};
							if (vErrors === null) vErrors = [err39];
							else vErrors.push(err39);
							errors++;
						}
						for (const key3 in data17) if (!(key3 === "state" || key3 === "account_handle")) {
							const err40 = {
								instancePath: instancePath + "/result",
								schemaPath: "#/oneOf/3/properties/result/additionalProperties",
								keyword: "additionalProperties",
								params: { additionalProperty: key3 },
								message: "must NOT have additional properties"
							};
							if (vErrors === null) vErrors = [err40];
							else vErrors.push(err40);
							errors++;
						}
						if (data17.state !== void 0) {
							if ("recovery-completed" !== data17.state) {
								const err41 = {
									instancePath: instancePath + "/result/state",
									schemaPath: "#/oneOf/3/properties/result/properties/state/const",
									keyword: "const",
									params: { allowedValue: "recovery-completed" },
									message: "must be equal to constant"
								};
								if (vErrors === null) vErrors = [err41];
								else vErrors.push(err41);
								errors++;
							}
						}
						if (data17.account_handle !== void 0) {
							let data19 = data17.account_handle;
							if (typeof data19 === "string") {
								if (!pattern4.test(data19)) {
									const err42 = {
										instancePath: instancePath + "/result/account_handle",
										schemaPath: "#/$defs/hex32/pattern",
										keyword: "pattern",
										params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
										message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
									};
									if (vErrors === null) vErrors = [err42];
									else vErrors.push(err42);
									errors++;
								}
							} else {
								const err43 = {
									instancePath: instancePath + "/result/account_handle",
									schemaPath: "#/$defs/hex32/type",
									keyword: "type",
									params: { type: "string" },
									message: "must be string"
								};
								if (vErrors === null) vErrors = [err43];
								else vErrors.push(err43);
								errors++;
							}
						}
					} else {
						const err44 = {
							instancePath: instancePath + "/result",
							schemaPath: "#/oneOf/3/properties/result/type",
							keyword: "type",
							params: { type: "object" },
							message: "must be object"
						};
						if (vErrors === null) vErrors = [err44];
						else vErrors.push(err44);
						errors++;
					}
				}
			}
			var _valid0 = _errs40 === errors;
			if (_valid0 && valid0) {
				valid0 = false;
				passing0 = [passing0, 3];
			} else {
				if (_valid0) {
					valid0 = true;
					passing0 = 3;
					if (props0 !== true) {
						props0 = props0 || {};
						props0.method = true;
						props0.result = true;
					}
				}
				const _errs49 = errors;
				if (data && typeof data == "object" && !Array.isArray(data)) {
					if (data.method !== void 0) {
						if ("account.unlock" !== data.method) {
							const err45 = {
								instancePath: instancePath + "/method",
								schemaPath: "#/oneOf/4/properties/method/const",
								keyword: "const",
								params: { allowedValue: "account.unlock" },
								message: "must be equal to constant"
							};
							if (vErrors === null) vErrors = [err45];
							else vErrors.push(err45);
							errors++;
						}
					}
					if (data.result !== void 0) {
						let data21 = data.result;
						if (data21 && typeof data21 == "object" && !Array.isArray(data21)) {
							if (data21.state === void 0) {
								const err46 = {
									instancePath: instancePath + "/result",
									schemaPath: "#/oneOf/4/properties/result/required",
									keyword: "required",
									params: { missingProperty: "state" },
									message: "must have required property 'state'"
								};
								if (vErrors === null) vErrors = [err46];
								else vErrors.push(err46);
								errors++;
							}
							if (data21.account_handle === void 0) {
								const err47 = {
									instancePath: instancePath + "/result",
									schemaPath: "#/oneOf/4/properties/result/required",
									keyword: "required",
									params: { missingProperty: "account_handle" },
									message: "must have required property 'account_handle'"
								};
								if (vErrors === null) vErrors = [err47];
								else vErrors.push(err47);
								errors++;
							}
							for (const key4 in data21) if (!(key4 === "state" || key4 === "account_handle")) {
								const err48 = {
									instancePath: instancePath + "/result",
									schemaPath: "#/oneOf/4/properties/result/additionalProperties",
									keyword: "additionalProperties",
									params: { additionalProperty: key4 },
									message: "must NOT have additional properties"
								};
								if (vErrors === null) vErrors = [err48];
								else vErrors.push(err48);
								errors++;
							}
							if (data21.state !== void 0) {
								if ("unlocked" !== data21.state) {
									const err49 = {
										instancePath: instancePath + "/result/state",
										schemaPath: "#/oneOf/4/properties/result/properties/state/const",
										keyword: "const",
										params: { allowedValue: "unlocked" },
										message: "must be equal to constant"
									};
									if (vErrors === null) vErrors = [err49];
									else vErrors.push(err49);
									errors++;
								}
							}
							if (data21.account_handle !== void 0) {
								let data23 = data21.account_handle;
								if (typeof data23 === "string") {
									if (!pattern4.test(data23)) {
										const err50 = {
											instancePath: instancePath + "/result/account_handle",
											schemaPath: "#/$defs/hex32/pattern",
											keyword: "pattern",
											params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
											message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
										};
										if (vErrors === null) vErrors = [err50];
										else vErrors.push(err50);
										errors++;
									}
								} else {
									const err51 = {
										instancePath: instancePath + "/result/account_handle",
										schemaPath: "#/$defs/hex32/type",
										keyword: "type",
										params: { type: "string" },
										message: "must be string"
									};
									if (vErrors === null) vErrors = [err51];
									else vErrors.push(err51);
									errors++;
								}
							}
						} else {
							const err52 = {
								instancePath: instancePath + "/result",
								schemaPath: "#/oneOf/4/properties/result/type",
								keyword: "type",
								params: { type: "object" },
								message: "must be object"
							};
							if (vErrors === null) vErrors = [err52];
							else vErrors.push(err52);
							errors++;
						}
					}
				}
				var _valid0 = _errs49 === errors;
				if (_valid0 && valid0) {
					valid0 = false;
					passing0 = [passing0, 4];
				} else {
					if (_valid0) {
						valid0 = true;
						passing0 = 4;
						if (props0 !== true) {
							props0 = props0 || {};
							props0.method = true;
							props0.result = true;
						}
					}
					const _errs58 = errors;
					if (data && typeof data == "object" && !Array.isArray(data)) {
						if (data.method !== void 0) {
							if ("account.lock" !== data.method) {
								const err53 = {
									instancePath: instancePath + "/method",
									schemaPath: "#/oneOf/5/properties/method/const",
									keyword: "const",
									params: { allowedValue: "account.lock" },
									message: "must be equal to constant"
								};
								if (vErrors === null) vErrors = [err53];
								else vErrors.push(err53);
								errors++;
							}
						}
						if (data.result !== void 0) {
							let data25 = data.result;
							if (data25 && typeof data25 == "object" && !Array.isArray(data25)) {
								if (data25.state === void 0) {
									const err54 = {
										instancePath: instancePath + "/result",
										schemaPath: "#/oneOf/5/properties/result/required",
										keyword: "required",
										params: { missingProperty: "state" },
										message: "must have required property 'state'"
									};
									if (vErrors === null) vErrors = [err54];
									else vErrors.push(err54);
									errors++;
								}
								for (const key5 in data25) if (!(key5 === "state")) {
									const err55 = {
										instancePath: instancePath + "/result",
										schemaPath: "#/oneOf/5/properties/result/additionalProperties",
										keyword: "additionalProperties",
										params: { additionalProperty: key5 },
										message: "must NOT have additional properties"
									};
									if (vErrors === null) vErrors = [err55];
									else vErrors.push(err55);
									errors++;
								}
								if (data25.state !== void 0) {
									if ("locked" !== data25.state) {
										const err56 = {
											instancePath: instancePath + "/result/state",
											schemaPath: "#/oneOf/5/properties/result/properties/state/const",
											keyword: "const",
											params: { allowedValue: "locked" },
											message: "must be equal to constant"
										};
										if (vErrors === null) vErrors = [err56];
										else vErrors.push(err56);
										errors++;
									}
								}
							} else {
								const err57 = {
									instancePath: instancePath + "/result",
									schemaPath: "#/oneOf/5/properties/result/type",
									keyword: "type",
									params: { type: "object" },
									message: "must be object"
								};
								if (vErrors === null) vErrors = [err57];
								else vErrors.push(err57);
								errors++;
							}
						}
					}
					var _valid0 = _errs58 === errors;
					if (_valid0 && valid0) {
						valid0 = false;
						passing0 = [passing0, 5];
					} else {
						if (_valid0) {
							valid0 = true;
							passing0 = 5;
							if (props0 !== true) {
								props0 = props0 || {};
								props0.method = true;
								props0.result = true;
							}
						}
						const _errs64 = errors;
						if (data && typeof data == "object" && !Array.isArray(data)) {
							if (data.method !== void 0) {
								if ("account.logout" !== data.method) {
									const err58 = {
										instancePath: instancePath + "/method",
										schemaPath: "#/oneOf/6/properties/method/const",
										keyword: "const",
										params: { allowedValue: "account.logout" },
										message: "must be equal to constant"
									};
									if (vErrors === null) vErrors = [err58];
									else vErrors.push(err58);
									errors++;
								}
							}
							if (data.result !== void 0) {
								let data28 = data.result;
								if (data28 && typeof data28 == "object" && !Array.isArray(data28)) {
									if (data28.state === void 0) {
										const err59 = {
											instancePath: instancePath + "/result",
											schemaPath: "#/oneOf/6/properties/result/required",
											keyword: "required",
											params: { missingProperty: "state" },
											message: "must have required property 'state'"
										};
										if (vErrors === null) vErrors = [err59];
										else vErrors.push(err59);
										errors++;
									}
									for (const key6 in data28) if (!(key6 === "state")) {
										const err60 = {
											instancePath: instancePath + "/result",
											schemaPath: "#/oneOf/6/properties/result/additionalProperties",
											keyword: "additionalProperties",
											params: { additionalProperty: key6 },
											message: "must NOT have additional properties"
										};
										if (vErrors === null) vErrors = [err60];
										else vErrors.push(err60);
										errors++;
									}
									if (data28.state !== void 0) {
										if ("logged-out" !== data28.state) {
											const err61 = {
												instancePath: instancePath + "/result/state",
												schemaPath: "#/oneOf/6/properties/result/properties/state/const",
												keyword: "const",
												params: { allowedValue: "logged-out" },
												message: "must be equal to constant"
											};
											if (vErrors === null) vErrors = [err61];
											else vErrors.push(err61);
											errors++;
										}
									}
								} else {
									const err62 = {
										instancePath: instancePath + "/result",
										schemaPath: "#/oneOf/6/properties/result/type",
										keyword: "type",
										params: { type: "object" },
										message: "must be object"
									};
									if (vErrors === null) vErrors = [err62];
									else vErrors.push(err62);
									errors++;
								}
							}
						}
						var _valid0 = _errs64 === errors;
						if (_valid0 && valid0) {
							valid0 = false;
							passing0 = [passing0, 6];
						} else {
							if (_valid0) {
								valid0 = true;
								passing0 = 6;
								if (props0 !== true) {
									props0 = props0 || {};
									props0.method = true;
									props0.result = true;
								}
							}
							const _errs70 = errors;
							if (data && typeof data == "object" && !Array.isArray(data)) {
								if (data.method !== void 0) {
									if ("conversation.list" !== data.method) {
										const err63 = {
											instancePath: instancePath + "/method",
											schemaPath: "#/oneOf/7/properties/method/const",
											keyword: "const",
											params: { allowedValue: "conversation.list" },
											message: "must be equal to constant"
										};
										if (vErrors === null) vErrors = [err63];
										else vErrors.push(err63);
										errors++;
									}
								}
								if (data.result !== void 0) {
									let data31 = data.result;
									if (data31 && typeof data31 == "object" && !Array.isArray(data31)) {
										if (data31.items === void 0) {
											const err64 = {
												instancePath: instancePath + "/result",
												schemaPath: "#/oneOf/7/properties/result/required",
												keyword: "required",
												params: { missingProperty: "items" },
												message: "must have required property 'items'"
											};
											if (vErrors === null) vErrors = [err64];
											else vErrors.push(err64);
											errors++;
										}
										if (data31.next_cursor === void 0) {
											const err65 = {
												instancePath: instancePath + "/result",
												schemaPath: "#/oneOf/7/properties/result/required",
												keyword: "required",
												params: { missingProperty: "next_cursor" },
												message: "must have required property 'next_cursor'"
											};
											if (vErrors === null) vErrors = [err65];
											else vErrors.push(err65);
											errors++;
										}
										for (const key7 in data31) if (!(key7 === "items" || key7 === "next_cursor")) {
											const err66 = {
												instancePath: instancePath + "/result",
												schemaPath: "#/oneOf/7/properties/result/additionalProperties",
												keyword: "additionalProperties",
												params: { additionalProperty: key7 },
												message: "must NOT have additional properties"
											};
											if (vErrors === null) vErrors = [err66];
											else vErrors.push(err66);
											errors++;
										}
										if (data31.items !== void 0) {
											let data32 = data31.items;
											if (Array.isArray(data32)) {
												if (data32.length > 100) {
													const err67 = {
														instancePath: instancePath + "/result/items",
														schemaPath: "#/oneOf/7/properties/result/properties/items/maxItems",
														keyword: "maxItems",
														params: { limit: 100 },
														message: "must NOT have more than 100 items"
													};
													if (vErrors === null) vErrors = [err67];
													else vErrors.push(err67);
													errors++;
												}
												const len1 = data32.length;
												for (let i2 = 0; i2 < len1; i2++) {
													let data33 = data32[i2];
													if (data33 && typeof data33 == "object" && !Array.isArray(data33)) {
														if (data33.conversation_handle === void 0) {
															const err68 = {
																instancePath: instancePath + "/result/items/" + i2,
																schemaPath: "#/oneOf/7/properties/result/properties/items/items/required",
																keyword: "required",
																params: { missingProperty: "conversation_handle" },
																message: "must have required property 'conversation_handle'"
															};
															if (vErrors === null) vErrors = [err68];
															else vErrors.push(err68);
															errors++;
														}
														if (data33.label === void 0) {
															const err69 = {
																instancePath: instancePath + "/result/items/" + i2,
																schemaPath: "#/oneOf/7/properties/result/properties/items/items/required",
																keyword: "required",
																params: { missingProperty: "label" },
																message: "must have required property 'label'"
															};
															if (vErrors === null) vErrors = [err69];
															else vErrors.push(err69);
															errors++;
														}
														if (data33.last_message_at_ms === void 0) {
															const err70 = {
																instancePath: instancePath + "/result/items/" + i2,
																schemaPath: "#/oneOf/7/properties/result/properties/items/items/required",
																keyword: "required",
																params: { missingProperty: "last_message_at_ms" },
																message: "must have required property 'last_message_at_ms'"
															};
															if (vErrors === null) vErrors = [err70];
															else vErrors.push(err70);
															errors++;
														}
														for (const key8 in data33) if (!(key8 === "conversation_handle" || key8 === "label" || key8 === "last_message_at_ms")) {
															const err71 = {
																instancePath: instancePath + "/result/items/" + i2,
																schemaPath: "#/oneOf/7/properties/result/properties/items/items/additionalProperties",
																keyword: "additionalProperties",
																params: { additionalProperty: key8 },
																message: "must NOT have additional properties"
															};
															if (vErrors === null) vErrors = [err71];
															else vErrors.push(err71);
															errors++;
														}
														if (data33.conversation_handle !== void 0) {
															let data34 = data33.conversation_handle;
															if (typeof data34 === "string") {
																if (!pattern4.test(data34)) {
																	const err72 = {
																		instancePath: instancePath + "/result/items/" + i2 + "/conversation_handle",
																		schemaPath: "#/$defs/hex32/pattern",
																		keyword: "pattern",
																		params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
																		message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
																	};
																	if (vErrors === null) vErrors = [err72];
																	else vErrors.push(err72);
																	errors++;
																}
															} else {
																const err73 = {
																	instancePath: instancePath + "/result/items/" + i2 + "/conversation_handle",
																	schemaPath: "#/$defs/hex32/type",
																	keyword: "type",
																	params: { type: "string" },
																	message: "must be string"
																};
																if (vErrors === null) vErrors = [err73];
																else vErrors.push(err73);
																errors++;
															}
														}
														if (data33.label !== void 0) {
															let data35 = data33.label;
															if (typeof data35 === "string") {
																if (func1(data35) > 256) {
																	const err74 = {
																		instancePath: instancePath + "/result/items/" + i2 + "/label",
																		schemaPath: "#/oneOf/7/properties/result/properties/items/items/properties/label/maxLength",
																		keyword: "maxLength",
																		params: { limit: 256 },
																		message: "must NOT have more than 256 characters"
																	};
																	if (vErrors === null) vErrors = [err74];
																	else vErrors.push(err74);
																	errors++;
																}
															} else {
																const err75 = {
																	instancePath: instancePath + "/result/items/" + i2 + "/label",
																	schemaPath: "#/oneOf/7/properties/result/properties/items/items/properties/label/type",
																	keyword: "type",
																	params: { type: "string" },
																	message: "must be string"
																};
																if (vErrors === null) vErrors = [err75];
																else vErrors.push(err75);
																errors++;
															}
														}
														if (data33.last_message_at_ms !== void 0) {
															let data36 = data33.last_message_at_ms;
															const _errs86 = errors;
															let valid31 = false;
															const _errs87 = errors;
															if (!(typeof data36 == "number" && !(data36 % 1) && !isNaN(data36))) {
																const err76 = {
																	instancePath: instancePath + "/result/items/" + i2 + "/last_message_at_ms",
																	schemaPath: "#/$defs/time/type",
																	keyword: "type",
																	params: { type: "integer" },
																	message: "must be integer"
																};
																if (vErrors === null) vErrors = [err76];
																else vErrors.push(err76);
																errors++;
															}
															if (typeof data36 == "number") {
																if (data36 > 9007199254740991 || isNaN(data36)) {
																	const err77 = {
																		instancePath: instancePath + "/result/items/" + i2 + "/last_message_at_ms",
																		schemaPath: "#/$defs/time/maximum",
																		keyword: "maximum",
																		params: {
																			comparison: "<=",
																			limit: 9007199254740991
																		},
																		message: "must be <= 9007199254740991"
																	};
																	if (vErrors === null) vErrors = [err77];
																	else vErrors.push(err77);
																	errors++;
																}
																if (data36 < 0 || isNaN(data36)) {
																	const err78 = {
																		instancePath: instancePath + "/result/items/" + i2 + "/last_message_at_ms",
																		schemaPath: "#/$defs/time/minimum",
																		keyword: "minimum",
																		params: {
																			comparison: ">=",
																			limit: 0
																		},
																		message: "must be >= 0"
																	};
																	if (vErrors === null) vErrors = [err78];
																	else vErrors.push(err78);
																	errors++;
																}
															}
															var _valid2 = _errs87 === errors;
															valid31 = valid31 || _valid2;
															const _errs90 = errors;
															if (data36 !== null) {
																const err79 = {
																	instancePath: instancePath + "/result/items/" + i2 + "/last_message_at_ms",
																	schemaPath: "#/oneOf/7/properties/result/properties/items/items/properties/last_message_at_ms/anyOf/1/type",
																	keyword: "type",
																	params: { type: "null" },
																	message: "must be null"
																};
																if (vErrors === null) vErrors = [err79];
																else vErrors.push(err79);
																errors++;
															}
															var _valid2 = _errs90 === errors;
															valid31 = valid31 || _valid2;
															if (!valid31) {
																const err80 = {
																	instancePath: instancePath + "/result/items/" + i2 + "/last_message_at_ms",
																	schemaPath: "#/oneOf/7/properties/result/properties/items/items/properties/last_message_at_ms/anyOf",
																	keyword: "anyOf",
																	params: {},
																	message: "must match a schema in anyOf"
																};
																if (vErrors === null) vErrors = [err80];
																else vErrors.push(err80);
																errors++;
															} else {
																errors = _errs86;
																if (vErrors !== null) {
																	if (_errs86) vErrors.length = _errs86;
																	else vErrors = null;
																}
															}
														}
													} else {
														const err81 = {
															instancePath: instancePath + "/result/items/" + i2,
															schemaPath: "#/oneOf/7/properties/result/properties/items/items/type",
															keyword: "type",
															params: { type: "object" },
															message: "must be object"
														};
														if (vErrors === null) vErrors = [err81];
														else vErrors.push(err81);
														errors++;
													}
												}
											} else {
												const err82 = {
													instancePath: instancePath + "/result/items",
													schemaPath: "#/oneOf/7/properties/result/properties/items/type",
													keyword: "type",
													params: { type: "array" },
													message: "must be array"
												};
												if (vErrors === null) vErrors = [err82];
												else vErrors.push(err82);
												errors++;
											}
										}
										if (data31.next_cursor !== void 0) {
											let data37 = data31.next_cursor;
											const _errs93 = errors;
											let valid33 = false;
											const _errs94 = errors;
											if (typeof data37 === "string") {
												if (func1(data37) > 512) {
													const err83 = {
														instancePath: instancePath + "/result/next_cursor",
														schemaPath: "#/oneOf/7/properties/result/properties/next_cursor/anyOf/0/maxLength",
														keyword: "maxLength",
														params: { limit: 512 },
														message: "must NOT have more than 512 characters"
													};
													if (vErrors === null) vErrors = [err83];
													else vErrors.push(err83);
													errors++;
												}
												if (func1(data37) < 1) {
													const err84 = {
														instancePath: instancePath + "/result/next_cursor",
														schemaPath: "#/oneOf/7/properties/result/properties/next_cursor/anyOf/0/minLength",
														keyword: "minLength",
														params: { limit: 1 },
														message: "must NOT have fewer than 1 characters"
													};
													if (vErrors === null) vErrors = [err84];
													else vErrors.push(err84);
													errors++;
												}
											} else {
												const err85 = {
													instancePath: instancePath + "/result/next_cursor",
													schemaPath: "#/oneOf/7/properties/result/properties/next_cursor/anyOf/0/type",
													keyword: "type",
													params: { type: "string" },
													message: "must be string"
												};
												if (vErrors === null) vErrors = [err85];
												else vErrors.push(err85);
												errors++;
											}
											var _valid3 = _errs94 === errors;
											valid33 = valid33 || _valid3;
											const _errs96 = errors;
											if (data37 !== null) {
												const err86 = {
													instancePath: instancePath + "/result/next_cursor",
													schemaPath: "#/oneOf/7/properties/result/properties/next_cursor/anyOf/1/type",
													keyword: "type",
													params: { type: "null" },
													message: "must be null"
												};
												if (vErrors === null) vErrors = [err86];
												else vErrors.push(err86);
												errors++;
											}
											var _valid3 = _errs96 === errors;
											valid33 = valid33 || _valid3;
											if (!valid33) {
												const err87 = {
													instancePath: instancePath + "/result/next_cursor",
													schemaPath: "#/oneOf/7/properties/result/properties/next_cursor/anyOf",
													keyword: "anyOf",
													params: {},
													message: "must match a schema in anyOf"
												};
												if (vErrors === null) vErrors = [err87];
												else vErrors.push(err87);
												errors++;
											} else {
												errors = _errs93;
												if (vErrors !== null) {
													if (_errs93) vErrors.length = _errs93;
													else vErrors = null;
												}
											}
										}
									} else {
										const err88 = {
											instancePath: instancePath + "/result",
											schemaPath: "#/oneOf/7/properties/result/type",
											keyword: "type",
											params: { type: "object" },
											message: "must be object"
										};
										if (vErrors === null) vErrors = [err88];
										else vErrors.push(err88);
										errors++;
									}
								}
							}
							var _valid0 = _errs70 === errors;
							if (_valid0 && valid0) {
								valid0 = false;
								passing0 = [passing0, 7];
							} else {
								if (_valid0) {
									valid0 = true;
									passing0 = 7;
									if (props0 !== true) {
										props0 = props0 || {};
										props0.method = true;
										props0.result = true;
									}
								}
								const _errs98 = errors;
								if (data && typeof data == "object" && !Array.isArray(data)) {
									if (data.method !== void 0) {
										if ("message.read" !== data.method) {
											const err89 = {
												instancePath: instancePath + "/method",
												schemaPath: "#/oneOf/8/properties/method/const",
												keyword: "const",
												params: { allowedValue: "message.read" },
												message: "must be equal to constant"
											};
											if (vErrors === null) vErrors = [err89];
											else vErrors.push(err89);
											errors++;
										}
									}
									if (data.result !== void 0) {
										let data39 = data.result;
										if (data39 && typeof data39 == "object" && !Array.isArray(data39)) {
											if (data39.stream_id === void 0) {
												const err90 = {
													instancePath: instancePath + "/result",
													schemaPath: "#/oneOf/8/properties/result/required",
													keyword: "required",
													params: { missingProperty: "stream_id" },
													message: "must have required property 'stream_id'"
												};
												if (vErrors === null) vErrors = [err90];
												else vErrors.push(err90);
												errors++;
											}
											if (data39.total_bytes === void 0) {
												const err91 = {
													instancePath: instancePath + "/result",
													schemaPath: "#/oneOf/8/properties/result/required",
													keyword: "required",
													params: { missingProperty: "total_bytes" },
													message: "must have required property 'total_bytes'"
												};
												if (vErrors === null) vErrors = [err91];
												else vErrors.push(err91);
												errors++;
											}
											if (data39.content_kind === void 0) {
												const err92 = {
													instancePath: instancePath + "/result",
													schemaPath: "#/oneOf/8/properties/result/required",
													keyword: "required",
													params: { missingProperty: "content_kind" },
													message: "must have required property 'content_kind'"
												};
												if (vErrors === null) vErrors = [err92];
												else vErrors.push(err92);
												errors++;
											}
											for (const key9 in data39) if (!(key9 === "stream_id" || key9 === "total_bytes" || key9 === "content_kind")) {
												const err93 = {
													instancePath: instancePath + "/result",
													schemaPath: "#/oneOf/8/properties/result/additionalProperties",
													keyword: "additionalProperties",
													params: { additionalProperty: key9 },
													message: "must NOT have additional properties"
												};
												if (vErrors === null) vErrors = [err93];
												else vErrors.push(err93);
												errors++;
											}
											if (data39.stream_id !== void 0) {
												let data40 = data39.stream_id;
												if (typeof data40 === "string") {
													if (!pattern6.test(data40)) {
														const err94 = {
															instancePath: instancePath + "/result/stream_id",
															schemaPath: "#/$defs/uuid4/pattern",
															keyword: "pattern",
															params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])" },
															message: "must match pattern \"^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])\""
														};
														if (vErrors === null) vErrors = [err94];
														else vErrors.push(err94);
														errors++;
													}
												} else {
													const err95 = {
														instancePath: instancePath + "/result/stream_id",
														schemaPath: "#/$defs/uuid4/type",
														keyword: "type",
														params: { type: "string" },
														message: "must be string"
													};
													if (vErrors === null) vErrors = [err95];
													else vErrors.push(err95);
													errors++;
												}
											}
											if (data39.total_bytes !== void 0) {
												let data41 = data39.total_bytes;
												if (typeof data41 === "string") {
													if (!pattern7.test(data41)) {
														const err96 = {
															instancePath: instancePath + "/result/total_bytes",
															schemaPath: "#/$defs/u64/pattern",
															keyword: "pattern",
															params: { pattern: "^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])" },
															message: "must match pattern \"^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])\""
														};
														if (vErrors === null) vErrors = [err96];
														else vErrors.push(err96);
														errors++;
													}
												} else {
													const err97 = {
														instancePath: instancePath + "/result/total_bytes",
														schemaPath: "#/$defs/u64/type",
														keyword: "type",
														params: { type: "string" },
														message: "must be string"
													};
													if (vErrors === null) vErrors = [err97];
													else vErrors.push(err97);
													errors++;
												}
											}
											if (data39.content_kind !== void 0) {
												if ("inert-text" !== data39.content_kind) {
													const err98 = {
														instancePath: instancePath + "/result/content_kind",
														schemaPath: "#/oneOf/8/properties/result/properties/content_kind/const",
														keyword: "const",
														params: { allowedValue: "inert-text" },
														message: "must be equal to constant"
													};
													if (vErrors === null) vErrors = [err98];
													else vErrors.push(err98);
													errors++;
												}
											}
										} else {
											const err99 = {
												instancePath: instancePath + "/result",
												schemaPath: "#/oneOf/8/properties/result/type",
												keyword: "type",
												params: { type: "object" },
												message: "must be object"
											};
											if (vErrors === null) vErrors = [err99];
											else vErrors.push(err99);
											errors++;
										}
									}
								}
								var _valid0 = _errs98 === errors;
								if (_valid0 && valid0) {
									valid0 = false;
									passing0 = [passing0, 8];
								} else {
									if (_valid0) {
										valid0 = true;
										passing0 = 8;
										if (props0 !== true) {
											props0 = props0 || {};
											props0.method = true;
											props0.result = true;
										}
									}
									const _errs110 = errors;
									if (data && typeof data == "object" && !Array.isArray(data)) {
										if (data.method !== void 0) {
											if ("draft.save" !== data.method) {
												const err100 = {
													instancePath: instancePath + "/method",
													schemaPath: "#/oneOf/9/properties/method/const",
													keyword: "const",
													params: { allowedValue: "draft.save" },
													message: "must be equal to constant"
												};
												if (vErrors === null) vErrors = [err100];
												else vErrors.push(err100);
												errors++;
											}
										}
										if (data.result !== void 0) {
											let data44 = data.result;
											if (data44 && typeof data44 == "object" && !Array.isArray(data44)) {
												if (data44.draft_handle === void 0) {
													const err101 = {
														instancePath: instancePath + "/result",
														schemaPath: "#/oneOf/9/properties/result/required",
														keyword: "required",
														params: { missingProperty: "draft_handle" },
														message: "must have required property 'draft_handle'"
													};
													if (vErrors === null) vErrors = [err101];
													else vErrors.push(err101);
													errors++;
												}
												if (data44.revision === void 0) {
													const err102 = {
														instancePath: instancePath + "/result",
														schemaPath: "#/oneOf/9/properties/result/required",
														keyword: "required",
														params: { missingProperty: "revision" },
														message: "must have required property 'revision'"
													};
													if (vErrors === null) vErrors = [err102];
													else vErrors.push(err102);
													errors++;
												}
												for (const key10 in data44) if (!(key10 === "draft_handle" || key10 === "revision")) {
													const err103 = {
														instancePath: instancePath + "/result",
														schemaPath: "#/oneOf/9/properties/result/additionalProperties",
														keyword: "additionalProperties",
														params: { additionalProperty: key10 },
														message: "must NOT have additional properties"
													};
													if (vErrors === null) vErrors = [err103];
													else vErrors.push(err103);
													errors++;
												}
												if (data44.draft_handle !== void 0) {
													let data45 = data44.draft_handle;
													if (typeof data45 === "string") {
														if (!pattern4.test(data45)) {
															const err104 = {
																instancePath: instancePath + "/result/draft_handle",
																schemaPath: "#/$defs/hex32/pattern",
																keyword: "pattern",
																params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
																message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
															};
															if (vErrors === null) vErrors = [err104];
															else vErrors.push(err104);
															errors++;
														}
													} else {
														const err105 = {
															instancePath: instancePath + "/result/draft_handle",
															schemaPath: "#/$defs/hex32/type",
															keyword: "type",
															params: { type: "string" },
															message: "must be string"
														};
														if (vErrors === null) vErrors = [err105];
														else vErrors.push(err105);
														errors++;
													}
												}
												if (data44.revision !== void 0) {
													let data46 = data44.revision;
													if (typeof data46 === "string") {
														if (!pattern7.test(data46)) {
															const err106 = {
																instancePath: instancePath + "/result/revision",
																schemaPath: "#/$defs/u64/pattern",
																keyword: "pattern",
																params: { pattern: "^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])" },
																message: "must match pattern \"^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])\""
															};
															if (vErrors === null) vErrors = [err106];
															else vErrors.push(err106);
															errors++;
														}
													} else {
														const err107 = {
															instancePath: instancePath + "/result/revision",
															schemaPath: "#/$defs/u64/type",
															keyword: "type",
															params: { type: "string" },
															message: "must be string"
														};
														if (vErrors === null) vErrors = [err107];
														else vErrors.push(err107);
														errors++;
													}
												}
											} else {
												const err108 = {
													instancePath: instancePath + "/result",
													schemaPath: "#/oneOf/9/properties/result/type",
													keyword: "type",
													params: { type: "object" },
													message: "must be object"
												};
												if (vErrors === null) vErrors = [err108];
												else vErrors.push(err108);
												errors++;
											}
										}
									}
									var _valid0 = _errs110 === errors;
									if (_valid0 && valid0) {
										valid0 = false;
										passing0 = [passing0, 9];
									} else {
										if (_valid0) {
											valid0 = true;
											passing0 = 9;
											if (props0 !== true) {
												props0 = props0 || {};
												props0.method = true;
												props0.result = true;
											}
										}
										const _errs121 = errors;
										if (data && typeof data == "object" && !Array.isArray(data)) {
											if (data.method !== void 0) {
												if ("message.send" !== data.method) {
													const err109 = {
														instancePath: instancePath + "/method",
														schemaPath: "#/oneOf/10/properties/method/const",
														keyword: "const",
														params: { allowedValue: "message.send" },
														message: "must be equal to constant"
													};
													if (vErrors === null) vErrors = [err109];
													else vErrors.push(err109);
													errors++;
												}
											}
											if (data.result !== void 0) {
												let data48 = data.result;
												if (data48 && typeof data48 == "object" && !Array.isArray(data48)) {
													if (data48.operation_handle === void 0) {
														const err110 = {
															instancePath: instancePath + "/result",
															schemaPath: "#/oneOf/10/properties/result/required",
															keyword: "required",
															params: { missingProperty: "operation_handle" },
															message: "must have required property 'operation_handle'"
														};
														if (vErrors === null) vErrors = [err110];
														else vErrors.push(err110);
														errors++;
													}
													if (data48.state === void 0) {
														const err111 = {
															instancePath: instancePath + "/result",
															schemaPath: "#/oneOf/10/properties/result/required",
															keyword: "required",
															params: { missingProperty: "state" },
															message: "must have required property 'state'"
														};
														if (vErrors === null) vErrors = [err111];
														else vErrors.push(err111);
														errors++;
													}
													if (data48.delivery_state === void 0) {
														const err112 = {
															instancePath: instancePath + "/result",
															schemaPath: "#/oneOf/10/properties/result/required",
															keyword: "required",
															params: { missingProperty: "delivery_state" },
															message: "must have required property 'delivery_state'"
														};
														if (vErrors === null) vErrors = [err112];
														else vErrors.push(err112);
														errors++;
													}
													for (const key11 in data48) if (!(key11 === "operation_handle" || key11 === "state" || key11 === "delivery_state")) {
														const err113 = {
															instancePath: instancePath + "/result",
															schemaPath: "#/oneOf/10/properties/result/additionalProperties",
															keyword: "additionalProperties",
															params: { additionalProperty: key11 },
															message: "must NOT have additional properties"
														};
														if (vErrors === null) vErrors = [err113];
														else vErrors.push(err113);
														errors++;
													}
													if (data48.operation_handle !== void 0) {
														let data49 = data48.operation_handle;
														if (typeof data49 === "string") {
															if (!pattern4.test(data49)) {
																const err114 = {
																	instancePath: instancePath + "/result/operation_handle",
																	schemaPath: "#/$defs/hex32/pattern",
																	keyword: "pattern",
																	params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
																	message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
																};
																if (vErrors === null) vErrors = [err114];
																else vErrors.push(err114);
																errors++;
															}
														} else {
															const err115 = {
																instancePath: instancePath + "/result/operation_handle",
																schemaPath: "#/$defs/hex32/type",
																keyword: "type",
																params: { type: "string" },
																message: "must be string"
															};
															if (vErrors === null) vErrors = [err115];
															else vErrors.push(err115);
															errors++;
														}
													}
													if (data48.state !== void 0) {
														let data50 = data48.state;
														if (!(data50 === "pending" || data50 === "committed" || data50 === "abandoned" || data50 === "failed-closed" || data50 === "unknown")) {
															const err116 = {
																instancePath: instancePath + "/result/state",
																schemaPath: "#/oneOf/10/properties/result/properties/state/enum",
																keyword: "enum",
																params: { allowedValues: schema64.oneOf[10].properties.result.properties.state.enum },
																message: "must be equal to one of the allowed values"
															};
															if (vErrors === null) vErrors = [err116];
															else vErrors.push(err116);
															errors++;
														}
													}
													if (data48.delivery_state !== void 0) {
														if ("not-asserted" !== data48.delivery_state) {
															const err117 = {
																instancePath: instancePath + "/result/delivery_state",
																schemaPath: "#/oneOf/10/properties/result/properties/delivery_state/const",
																keyword: "const",
																params: { allowedValue: "not-asserted" },
																message: "must be equal to constant"
															};
															if (vErrors === null) vErrors = [err117];
															else vErrors.push(err117);
															errors++;
														}
													}
												} else {
													const err118 = {
														instancePath: instancePath + "/result",
														schemaPath: "#/oneOf/10/properties/result/type",
														keyword: "type",
														params: { type: "object" },
														message: "must be object"
													};
													if (vErrors === null) vErrors = [err118];
													else vErrors.push(err118);
													errors++;
												}
											}
										}
										var _valid0 = _errs121 === errors;
										if (_valid0 && valid0) {
											valid0 = false;
											passing0 = [passing0, 10];
										} else {
											if (_valid0) {
												valid0 = true;
												passing0 = 10;
												if (props0 !== true) {
													props0 = props0 || {};
													props0.method = true;
													props0.result = true;
												}
											}
											const _errs131 = errors;
											if (data && typeof data == "object" && !Array.isArray(data)) {
												if (data.method !== void 0) {
													if ("operation.query" !== data.method) {
														const err119 = {
															instancePath: instancePath + "/method",
															schemaPath: "#/oneOf/11/properties/method/const",
															keyword: "const",
															params: { allowedValue: "operation.query" },
															message: "must be equal to constant"
														};
														if (vErrors === null) vErrors = [err119];
														else vErrors.push(err119);
														errors++;
													}
												}
												if (data.result !== void 0) {
													let data53 = data.result;
													if (data53 && typeof data53 == "object" && !Array.isArray(data53)) {
														if (data53.operation_handle === void 0) {
															const err120 = {
																instancePath: instancePath + "/result",
																schemaPath: "#/oneOf/11/properties/result/required",
																keyword: "required",
																params: { missingProperty: "operation_handle" },
																message: "must have required property 'operation_handle'"
															};
															if (vErrors === null) vErrors = [err120];
															else vErrors.push(err120);
															errors++;
														}
														if (data53.state === void 0) {
															const err121 = {
																instancePath: instancePath + "/result",
																schemaPath: "#/oneOf/11/properties/result/required",
																keyword: "required",
																params: { missingProperty: "state" },
																message: "must have required property 'state'"
															};
															if (vErrors === null) vErrors = [err121];
															else vErrors.push(err121);
															errors++;
														}
														if (data53.delivery_state === void 0) {
															const err122 = {
																instancePath: instancePath + "/result",
																schemaPath: "#/oneOf/11/properties/result/required",
																keyword: "required",
																params: { missingProperty: "delivery_state" },
																message: "must have required property 'delivery_state'"
															};
															if (vErrors === null) vErrors = [err122];
															else vErrors.push(err122);
															errors++;
														}
														for (const key12 in data53) if (!(key12 === "operation_handle" || key12 === "state" || key12 === "delivery_state")) {
															const err123 = {
																instancePath: instancePath + "/result",
																schemaPath: "#/oneOf/11/properties/result/additionalProperties",
																keyword: "additionalProperties",
																params: { additionalProperty: key12 },
																message: "must NOT have additional properties"
															};
															if (vErrors === null) vErrors = [err123];
															else vErrors.push(err123);
															errors++;
														}
														if (data53.operation_handle !== void 0) {
															let data54 = data53.operation_handle;
															if (typeof data54 === "string") {
																if (!pattern4.test(data54)) {
																	const err124 = {
																		instancePath: instancePath + "/result/operation_handle",
																		schemaPath: "#/$defs/hex32/pattern",
																		keyword: "pattern",
																		params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
																		message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
																	};
																	if (vErrors === null) vErrors = [err124];
																	else vErrors.push(err124);
																	errors++;
																}
															} else {
																const err125 = {
																	instancePath: instancePath + "/result/operation_handle",
																	schemaPath: "#/$defs/hex32/type",
																	keyword: "type",
																	params: { type: "string" },
																	message: "must be string"
																};
																if (vErrors === null) vErrors = [err125];
																else vErrors.push(err125);
																errors++;
															}
														}
														if (data53.state !== void 0) {
															let data55 = data53.state;
															if (!(data55 === "pending" || data55 === "committed" || data55 === "abandoned" || data55 === "failed-closed" || data55 === "unknown")) {
																const err126 = {
																	instancePath: instancePath + "/result/state",
																	schemaPath: "#/oneOf/11/properties/result/properties/state/enum",
																	keyword: "enum",
																	params: { allowedValues: schema64.oneOf[11].properties.result.properties.state.enum },
																	message: "must be equal to one of the allowed values"
																};
																if (vErrors === null) vErrors = [err126];
																else vErrors.push(err126);
																errors++;
															}
														}
														if (data53.delivery_state !== void 0) {
															if ("not-asserted" !== data53.delivery_state) {
																const err127 = {
																	instancePath: instancePath + "/result/delivery_state",
																	schemaPath: "#/oneOf/11/properties/result/properties/delivery_state/const",
																	keyword: "const",
																	params: { allowedValue: "not-asserted" },
																	message: "must be equal to constant"
																};
																if (vErrors === null) vErrors = [err127];
																else vErrors.push(err127);
																errors++;
															}
														}
													} else {
														const err128 = {
															instancePath: instancePath + "/result",
															schemaPath: "#/oneOf/11/properties/result/type",
															keyword: "type",
															params: { type: "object" },
															message: "must be object"
														};
														if (vErrors === null) vErrors = [err128];
														else vErrors.push(err128);
														errors++;
													}
												}
											}
											var _valid0 = _errs131 === errors;
											if (_valid0 && valid0) {
												valid0 = false;
												passing0 = [passing0, 11];
											} else {
												if (_valid0) {
													valid0 = true;
													passing0 = 11;
													if (props0 !== true) {
														props0 = props0 || {};
														props0.method = true;
														props0.result = true;
													}
												}
												const _errs141 = errors;
												if (data && typeof data == "object" && !Array.isArray(data)) {
													if (data.method !== void 0) {
														if ("operation.cancel" !== data.method) {
															const err129 = {
																instancePath: instancePath + "/method",
																schemaPath: "#/oneOf/12/properties/method/const",
																keyword: "const",
																params: { allowedValue: "operation.cancel" },
																message: "must be equal to constant"
															};
															if (vErrors === null) vErrors = [err129];
															else vErrors.push(err129);
															errors++;
														}
													}
													if (data.result !== void 0) {
														let data58 = data.result;
														if (data58 && typeof data58 == "object" && !Array.isArray(data58)) {
															if (data58.operation_handle === void 0) {
																const err130 = {
																	instancePath: instancePath + "/result",
																	schemaPath: "#/oneOf/12/properties/result/required",
																	keyword: "required",
																	params: { missingProperty: "operation_handle" },
																	message: "must have required property 'operation_handle'"
																};
																if (vErrors === null) vErrors = [err130];
																else vErrors.push(err130);
																errors++;
															}
															if (data58.state === void 0) {
																const err131 = {
																	instancePath: instancePath + "/result",
																	schemaPath: "#/oneOf/12/properties/result/required",
																	keyword: "required",
																	params: { missingProperty: "state" },
																	message: "must have required property 'state'"
																};
																if (vErrors === null) vErrors = [err131];
																else vErrors.push(err131);
																errors++;
															}
															if (data58.delivery_state === void 0) {
																const err132 = {
																	instancePath: instancePath + "/result",
																	schemaPath: "#/oneOf/12/properties/result/required",
																	keyword: "required",
																	params: { missingProperty: "delivery_state" },
																	message: "must have required property 'delivery_state'"
																};
																if (vErrors === null) vErrors = [err132];
																else vErrors.push(err132);
																errors++;
															}
															for (const key13 in data58) if (!(key13 === "operation_handle" || key13 === "state" || key13 === "delivery_state")) {
																const err133 = {
																	instancePath: instancePath + "/result",
																	schemaPath: "#/oneOf/12/properties/result/additionalProperties",
																	keyword: "additionalProperties",
																	params: { additionalProperty: key13 },
																	message: "must NOT have additional properties"
																};
																if (vErrors === null) vErrors = [err133];
																else vErrors.push(err133);
																errors++;
															}
															if (data58.operation_handle !== void 0) {
																let data59 = data58.operation_handle;
																if (typeof data59 === "string") {
																	if (!pattern4.test(data59)) {
																		const err134 = {
																			instancePath: instancePath + "/result/operation_handle",
																			schemaPath: "#/$defs/hex32/pattern",
																			keyword: "pattern",
																			params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
																			message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
																		};
																		if (vErrors === null) vErrors = [err134];
																		else vErrors.push(err134);
																		errors++;
																	}
																} else {
																	const err135 = {
																		instancePath: instancePath + "/result/operation_handle",
																		schemaPath: "#/$defs/hex32/type",
																		keyword: "type",
																		params: { type: "string" },
																		message: "must be string"
																	};
																	if (vErrors === null) vErrors = [err135];
																	else vErrors.push(err135);
																	errors++;
																}
															}
															if (data58.state !== void 0) {
																let data60 = data58.state;
																if (!(data60 === "pending" || data60 === "committed" || data60 === "abandoned" || data60 === "failed-closed" || data60 === "unknown")) {
																	const err136 = {
																		instancePath: instancePath + "/result/state",
																		schemaPath: "#/oneOf/12/properties/result/properties/state/enum",
																		keyword: "enum",
																		params: { allowedValues: schema64.oneOf[12].properties.result.properties.state.enum },
																		message: "must be equal to one of the allowed values"
																	};
																	if (vErrors === null) vErrors = [err136];
																	else vErrors.push(err136);
																	errors++;
																}
															}
															if (data58.delivery_state !== void 0) {
																if ("not-asserted" !== data58.delivery_state) {
																	const err137 = {
																		instancePath: instancePath + "/result/delivery_state",
																		schemaPath: "#/oneOf/12/properties/result/properties/delivery_state/const",
																		keyword: "const",
																		params: { allowedValue: "not-asserted" },
																		message: "must be equal to constant"
																	};
																	if (vErrors === null) vErrors = [err137];
																	else vErrors.push(err137);
																	errors++;
																}
															}
														} else {
															const err138 = {
																instancePath: instancePath + "/result",
																schemaPath: "#/oneOf/12/properties/result/type",
																keyword: "type",
																params: { type: "object" },
																message: "must be object"
															};
															if (vErrors === null) vErrors = [err138];
															else vErrors.push(err138);
															errors++;
														}
													}
												}
												var _valid0 = _errs141 === errors;
												if (_valid0 && valid0) {
													valid0 = false;
													passing0 = [passing0, 12];
												} else {
													if (_valid0) {
														valid0 = true;
														passing0 = 12;
														if (props0 !== true) {
															props0 = props0 || {};
															props0.method = true;
															props0.result = true;
														}
													}
													const _errs151 = errors;
													if (data && typeof data == "object" && !Array.isArray(data)) {
														if (data.method !== void 0) {
															if ("attachment.import" !== data.method) {
																const err139 = {
																	instancePath: instancePath + "/method",
																	schemaPath: "#/oneOf/13/properties/method/const",
																	keyword: "const",
																	params: { allowedValue: "attachment.import" },
																	message: "must be equal to constant"
																};
																if (vErrors === null) vErrors = [err139];
																else vErrors.push(err139);
																errors++;
															}
														}
														if (data.result !== void 0) {
															let data63 = data.result;
															if (data63 && typeof data63 == "object" && !Array.isArray(data63)) {
																if (data63.operation_handle === void 0) {
																	const err140 = {
																		instancePath: instancePath + "/result",
																		schemaPath: "#/oneOf/13/properties/result/required",
																		keyword: "required",
																		params: { missingProperty: "operation_handle" },
																		message: "must have required property 'operation_handle'"
																	};
																	if (vErrors === null) vErrors = [err140];
																	else vErrors.push(err140);
																	errors++;
																}
																if (data63.attachment_handle === void 0) {
																	const err141 = {
																		instancePath: instancePath + "/result",
																		schemaPath: "#/oneOf/13/properties/result/required",
																		keyword: "required",
																		params: { missingProperty: "attachment_handle" },
																		message: "must have required property 'attachment_handle'"
																	};
																	if (vErrors === null) vErrors = [err141];
																	else vErrors.push(err141);
																	errors++;
																}
																if (data63.bytes === void 0) {
																	const err142 = {
																		instancePath: instancePath + "/result",
																		schemaPath: "#/oneOf/13/properties/result/required",
																		keyword: "required",
																		params: { missingProperty: "bytes" },
																		message: "must have required property 'bytes'"
																	};
																	if (vErrors === null) vErrors = [err142];
																	else vErrors.push(err142);
																	errors++;
																}
																for (const key14 in data63) if (!(key14 === "operation_handle" || key14 === "attachment_handle" || key14 === "bytes")) {
																	const err143 = {
																		instancePath: instancePath + "/result",
																		schemaPath: "#/oneOf/13/properties/result/additionalProperties",
																		keyword: "additionalProperties",
																		params: { additionalProperty: key14 },
																		message: "must NOT have additional properties"
																	};
																	if (vErrors === null) vErrors = [err143];
																	else vErrors.push(err143);
																	errors++;
																}
																if (data63.operation_handle !== void 0) {
																	let data64 = data63.operation_handle;
																	if (typeof data64 === "string") {
																		if (!pattern4.test(data64)) {
																			const err144 = {
																				instancePath: instancePath + "/result/operation_handle",
																				schemaPath: "#/$defs/hex32/pattern",
																				keyword: "pattern",
																				params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
																				message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
																			};
																			if (vErrors === null) vErrors = [err144];
																			else vErrors.push(err144);
																			errors++;
																		}
																	} else {
																		const err145 = {
																			instancePath: instancePath + "/result/operation_handle",
																			schemaPath: "#/$defs/hex32/type",
																			keyword: "type",
																			params: { type: "string" },
																			message: "must be string"
																		};
																		if (vErrors === null) vErrors = [err145];
																		else vErrors.push(err145);
																		errors++;
																	}
																}
																if (data63.attachment_handle !== void 0) {
																	let data65 = data63.attachment_handle;
																	if (typeof data65 === "string") {
																		if (!pattern4.test(data65)) {
																			const err146 = {
																				instancePath: instancePath + "/result/attachment_handle",
																				schemaPath: "#/$defs/hex32/pattern",
																				keyword: "pattern",
																				params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
																				message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
																			};
																			if (vErrors === null) vErrors = [err146];
																			else vErrors.push(err146);
																			errors++;
																		}
																	} else {
																		const err147 = {
																			instancePath: instancePath + "/result/attachment_handle",
																			schemaPath: "#/$defs/hex32/type",
																			keyword: "type",
																			params: { type: "string" },
																			message: "must be string"
																		};
																		if (vErrors === null) vErrors = [err147];
																		else vErrors.push(err147);
																		errors++;
																	}
																}
																if (data63.bytes !== void 0) {
																	let data66 = data63.bytes;
																	if (typeof data66 === "string") {
																		if (!pattern7.test(data66)) {
																			const err148 = {
																				instancePath: instancePath + "/result/bytes",
																				schemaPath: "#/$defs/u64/pattern",
																				keyword: "pattern",
																				params: { pattern: "^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])" },
																				message: "must match pattern \"^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])\""
																			};
																			if (vErrors === null) vErrors = [err148];
																			else vErrors.push(err148);
																			errors++;
																		}
																	} else {
																		const err149 = {
																			instancePath: instancePath + "/result/bytes",
																			schemaPath: "#/$defs/u64/type",
																			keyword: "type",
																			params: { type: "string" },
																			message: "must be string"
																		};
																		if (vErrors === null) vErrors = [err149];
																		else vErrors.push(err149);
																		errors++;
																	}
																}
															} else {
																const err150 = {
																	instancePath: instancePath + "/result",
																	schemaPath: "#/oneOf/13/properties/result/type",
																	keyword: "type",
																	params: { type: "object" },
																	message: "must be object"
																};
																if (vErrors === null) vErrors = [err150];
																else vErrors.push(err150);
																errors++;
															}
														}
													}
													var _valid0 = _errs151 === errors;
													if (_valid0 && valid0) {
														valid0 = false;
														passing0 = [passing0, 13];
													} else {
														if (_valid0) {
															valid0 = true;
															passing0 = 13;
															if (props0 !== true) {
																props0 = props0 || {};
																props0.method = true;
																props0.result = true;
															}
														}
														const _errs165 = errors;
														if (data && typeof data == "object" && !Array.isArray(data)) {
															if (data.method !== void 0) {
																if ("attachment.open" !== data.method) {
																	const err151 = {
																		instancePath: instancePath + "/method",
																		schemaPath: "#/oneOf/14/properties/method/const",
																		keyword: "const",
																		params: { allowedValue: "attachment.open" },
																		message: "must be equal to constant"
																	};
																	if (vErrors === null) vErrors = [err151];
																	else vErrors.push(err151);
																	errors++;
																}
															}
															if (data.result !== void 0) {
																let data68 = data.result;
																if (data68 && typeof data68 == "object" && !Array.isArray(data68)) {
																	if (data68.stream_id === void 0) {
																		const err152 = {
																			instancePath: instancePath + "/result",
																			schemaPath: "#/oneOf/14/properties/result/required",
																			keyword: "required",
																			params: { missingProperty: "stream_id" },
																			message: "must have required property 'stream_id'"
																		};
																		if (vErrors === null) vErrors = [err152];
																		else vErrors.push(err152);
																		errors++;
																	}
																	if (data68.total_bytes === void 0) {
																		const err153 = {
																			instancePath: instancePath + "/result",
																			schemaPath: "#/oneOf/14/properties/result/required",
																			keyword: "required",
																			params: { missingProperty: "total_bytes" },
																			message: "must have required property 'total_bytes'"
																		};
																		if (vErrors === null) vErrors = [err153];
																		else vErrors.push(err153);
																		errors++;
																	}
																	if (data68.content_kind === void 0) {
																		const err154 = {
																			instancePath: instancePath + "/result",
																			schemaPath: "#/oneOf/14/properties/result/required",
																			keyword: "required",
																			params: { missingProperty: "content_kind" },
																			message: "must have required property 'content_kind'"
																		};
																		if (vErrors === null) vErrors = [err154];
																		else vErrors.push(err154);
																		errors++;
																	}
																	for (const key15 in data68) if (!(key15 === "stream_id" || key15 === "total_bytes" || key15 === "content_kind")) {
																		const err155 = {
																			instancePath: instancePath + "/result",
																			schemaPath: "#/oneOf/14/properties/result/additionalProperties",
																			keyword: "additionalProperties",
																			params: { additionalProperty: key15 },
																			message: "must NOT have additional properties"
																		};
																		if (vErrors === null) vErrors = [err155];
																		else vErrors.push(err155);
																		errors++;
																	}
																	if (data68.stream_id !== void 0) {
																		let data69 = data68.stream_id;
																		if (typeof data69 === "string") {
																			if (!pattern6.test(data69)) {
																				const err156 = {
																					instancePath: instancePath + "/result/stream_id",
																					schemaPath: "#/$defs/uuid4/pattern",
																					keyword: "pattern",
																					params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])" },
																					message: "must match pattern \"^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])\""
																				};
																				if (vErrors === null) vErrors = [err156];
																				else vErrors.push(err156);
																				errors++;
																			}
																		} else {
																			const err157 = {
																				instancePath: instancePath + "/result/stream_id",
																				schemaPath: "#/$defs/uuid4/type",
																				keyword: "type",
																				params: { type: "string" },
																				message: "must be string"
																			};
																			if (vErrors === null) vErrors = [err157];
																			else vErrors.push(err157);
																			errors++;
																		}
																	}
																	if (data68.total_bytes !== void 0) {
																		let data70 = data68.total_bytes;
																		if (typeof data70 === "string") {
																			if (!pattern7.test(data70)) {
																				const err158 = {
																					instancePath: instancePath + "/result/total_bytes",
																					schemaPath: "#/$defs/u64/pattern",
																					keyword: "pattern",
																					params: { pattern: "^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])" },
																					message: "must match pattern \"^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])\""
																				};
																				if (vErrors === null) vErrors = [err158];
																				else vErrors.push(err158);
																				errors++;
																			}
																		} else {
																			const err159 = {
																				instancePath: instancePath + "/result/total_bytes",
																				schemaPath: "#/$defs/u64/type",
																				keyword: "type",
																				params: { type: "string" },
																				message: "must be string"
																			};
																			if (vErrors === null) vErrors = [err159];
																			else vErrors.push(err159);
																			errors++;
																		}
																	}
																	if (data68.content_kind !== void 0) {
																		if ("inert-text" !== data68.content_kind) {
																			const err160 = {
																				instancePath: instancePath + "/result/content_kind",
																				schemaPath: "#/oneOf/14/properties/result/properties/content_kind/const",
																				keyword: "const",
																				params: { allowedValue: "inert-text" },
																				message: "must be equal to constant"
																			};
																			if (vErrors === null) vErrors = [err160];
																			else vErrors.push(err160);
																			errors++;
																		}
																	}
																} else {
																	const err161 = {
																		instancePath: instancePath + "/result",
																		schemaPath: "#/oneOf/14/properties/result/type",
																		keyword: "type",
																		params: { type: "object" },
																		message: "must be object"
																	};
																	if (vErrors === null) vErrors = [err161];
																	else vErrors.push(err161);
																	errors++;
																}
															}
														}
														var _valid0 = _errs165 === errors;
														if (_valid0 && valid0) {
															valid0 = false;
															passing0 = [passing0, 14];
														} else {
															if (_valid0) {
																valid0 = true;
																passing0 = 14;
																if (props0 !== true) {
																	props0 = props0 || {};
																	props0.method = true;
																	props0.result = true;
																}
															}
															const _errs177 = errors;
															if (data && typeof data == "object" && !Array.isArray(data)) {
																if (data.method !== void 0) {
																	if ("attachment.export" !== data.method) {
																		const err162 = {
																			instancePath: instancePath + "/method",
																			schemaPath: "#/oneOf/15/properties/method/const",
																			keyword: "const",
																			params: { allowedValue: "attachment.export" },
																			message: "must be equal to constant"
																		};
																		if (vErrors === null) vErrors = [err162];
																		else vErrors.push(err162);
																		errors++;
																	}
																}
																if (data.result !== void 0) {
																	let data73 = data.result;
																	if (data73 && typeof data73 == "object" && !Array.isArray(data73)) {
																		if (data73.operation_handle === void 0) {
																			const err163 = {
																				instancePath: instancePath + "/result",
																				schemaPath: "#/oneOf/15/properties/result/required",
																				keyword: "required",
																				params: { missingProperty: "operation_handle" },
																				message: "must have required property 'operation_handle'"
																			};
																			if (vErrors === null) vErrors = [err163];
																			else vErrors.push(err163);
																			errors++;
																		}
																		if (data73.state === void 0) {
																			const err164 = {
																				instancePath: instancePath + "/result",
																				schemaPath: "#/oneOf/15/properties/result/required",
																				keyword: "required",
																				params: { missingProperty: "state" },
																				message: "must have required property 'state'"
																			};
																			if (vErrors === null) vErrors = [err164];
																			else vErrors.push(err164);
																			errors++;
																		}
																		if (data73.receipt_handle === void 0) {
																			const err165 = {
																				instancePath: instancePath + "/result",
																				schemaPath: "#/oneOf/15/properties/result/required",
																				keyword: "required",
																				params: { missingProperty: "receipt_handle" },
																				message: "must have required property 'receipt_handle'"
																			};
																			if (vErrors === null) vErrors = [err165];
																			else vErrors.push(err165);
																			errors++;
																		}
																		for (const key16 in data73) if (!(key16 === "operation_handle" || key16 === "state" || key16 === "receipt_handle")) {
																			const err166 = {
																				instancePath: instancePath + "/result",
																				schemaPath: "#/oneOf/15/properties/result/additionalProperties",
																				keyword: "additionalProperties",
																				params: { additionalProperty: key16 },
																				message: "must NOT have additional properties"
																			};
																			if (vErrors === null) vErrors = [err166];
																			else vErrors.push(err166);
																			errors++;
																		}
																		if (data73.operation_handle !== void 0) {
																			let data74 = data73.operation_handle;
																			if (typeof data74 === "string") {
																				if (!pattern4.test(data74)) {
																					const err167 = {
																						instancePath: instancePath + "/result/operation_handle",
																						schemaPath: "#/$defs/hex32/pattern",
																						keyword: "pattern",
																						params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
																						message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
																					};
																					if (vErrors === null) vErrors = [err167];
																					else vErrors.push(err167);
																					errors++;
																				}
																			} else {
																				const err168 = {
																					instancePath: instancePath + "/result/operation_handle",
																					schemaPath: "#/$defs/hex32/type",
																					keyword: "type",
																					params: { type: "string" },
																					message: "must be string"
																				};
																				if (vErrors === null) vErrors = [err168];
																				else vErrors.push(err168);
																				errors++;
																			}
																		}
																		if (data73.state !== void 0) {
																			if ("exported" !== data73.state) {
																				const err169 = {
																					instancePath: instancePath + "/result/state",
																					schemaPath: "#/oneOf/15/properties/result/properties/state/const",
																					keyword: "const",
																					params: { allowedValue: "exported" },
																					message: "must be equal to constant"
																				};
																				if (vErrors === null) vErrors = [err169];
																				else vErrors.push(err169);
																				errors++;
																			}
																		}
																		if (data73.receipt_handle !== void 0) {
																			let data76 = data73.receipt_handle;
																			if (typeof data76 === "string") {
																				if (!pattern4.test(data76)) {
																					const err170 = {
																						instancePath: instancePath + "/result/receipt_handle",
																						schemaPath: "#/$defs/hex32/pattern",
																						keyword: "pattern",
																						params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
																						message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
																					};
																					if (vErrors === null) vErrors = [err170];
																					else vErrors.push(err170);
																					errors++;
																				}
																			} else {
																				const err171 = {
																					instancePath: instancePath + "/result/receipt_handle",
																					schemaPath: "#/$defs/hex32/type",
																					keyword: "type",
																					params: { type: "string" },
																					message: "must be string"
																				};
																				if (vErrors === null) vErrors = [err171];
																				else vErrors.push(err171);
																				errors++;
																			}
																		}
																	} else {
																		const err172 = {
																			instancePath: instancePath + "/result",
																			schemaPath: "#/oneOf/15/properties/result/type",
																			keyword: "type",
																			params: { type: "object" },
																			message: "must be object"
																		};
																		if (vErrors === null) vErrors = [err172];
																		else vErrors.push(err172);
																		errors++;
																	}
																}
															}
															var _valid0 = _errs177 === errors;
															if (_valid0 && valid0) {
																valid0 = false;
																passing0 = [passing0, 15];
															} else if (_valid0) {
																valid0 = true;
																passing0 = 15;
																if (props0 !== true) {
																	props0 = props0 || {};
																	props0.method = true;
																	props0.result = true;
																}
															}
														}
													}
												}
											}
										}
									}
								}
							}
						}
					}
				}
			}
		}
	}
	if (!valid0) {
		const err173 = {
			instancePath,
			schemaPath: "#/oneOf",
			keyword: "oneOf",
			params: { passingSchemas: passing0 },
			message: "must match exactly one schema in oneOf"
		};
		if (vErrors === null) vErrors = [err173];
		else vErrors.push(err173);
		errors++;
	} else {
		errors = _errs1;
		if (vErrors !== null) {
			if (_errs1) vErrors.length = _errs1;
			else vErrors = null;
		}
	}
	if (data && typeof data == "object" && !Array.isArray(data)) {
		if (data.v === void 0) {
			const err174 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "v" },
				message: "must have required property 'v'"
			};
			if (vErrors === null) vErrors = [err174];
			else vErrors.push(err174);
			errors++;
		}
		if (data.ipc_session_id === void 0) {
			const err175 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "ipc_session_id" },
				message: "must have required property 'ipc_session_id'"
			};
			if (vErrors === null) vErrors = [err175];
			else vErrors.push(err175);
			errors++;
		}
		if (data.runtime_id === void 0) {
			const err176 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "runtime_id" },
				message: "must have required property 'runtime_id'"
			};
			if (vErrors === null) vErrors = [err176];
			else vErrors.push(err176);
			errors++;
		}
		if (data.account_epoch === void 0) {
			const err177 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "account_epoch" },
				message: "must have required property 'account_epoch'"
			};
			if (vErrors === null) vErrors = [err177];
			else vErrors.push(err177);
			errors++;
		}
		if (data.type === void 0) {
			const err178 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "type" },
				message: "must have required property 'type'"
			};
			if (vErrors === null) vErrors = [err178];
			else vErrors.push(err178);
			errors++;
		}
		if (data.request_id === void 0) {
			const err179 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "request_id" },
				message: "must have required property 'request_id'"
			};
			if (vErrors === null) vErrors = [err179];
			else vErrors.push(err179);
			errors++;
		}
		if (data.method === void 0) {
			const err180 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "method" },
				message: "must have required property 'method'"
			};
			if (vErrors === null) vErrors = [err180];
			else vErrors.push(err180);
			errors++;
		}
		if (data.result === void 0) {
			const err181 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "result" },
				message: "must have required property 'result'"
			};
			if (vErrors === null) vErrors = [err181];
			else vErrors.push(err181);
			errors++;
		}
		for (const key17 in data) if (!(key17 === "v" || key17 === "ipc_session_id" || key17 === "runtime_id" || key17 === "account_epoch" || key17 === "type" || key17 === "request_id" || key17 === "method" || key17 === "result")) {
			const err182 = {
				instancePath,
				schemaPath: "#/additionalProperties",
				keyword: "additionalProperties",
				params: { additionalProperty: key17 },
				message: "must NOT have additional properties"
			};
			if (vErrors === null) vErrors = [err182];
			else vErrors.push(err182);
			errors++;
		}
		if (data.v !== void 0) {
			if ("ECIPC/1" !== data.v) {
				const err183 = {
					instancePath: instancePath + "/v",
					schemaPath: "#/properties/v/const",
					keyword: "const",
					params: { allowedValue: "ECIPC/1" },
					message: "must be equal to constant"
				};
				if (vErrors === null) vErrors = [err183];
				else vErrors.push(err183);
				errors++;
			}
		}
		if (data.ipc_session_id !== void 0) {
			let data78 = data.ipc_session_id;
			if (typeof data78 === "string") {
				if (!pattern4.test(data78)) {
					const err184 = {
						instancePath: instancePath + "/ipc_session_id",
						schemaPath: "#/$defs/hex32/pattern",
						keyword: "pattern",
						params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
						message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err184];
					else vErrors.push(err184);
					errors++;
				}
			} else {
				const err185 = {
					instancePath: instancePath + "/ipc_session_id",
					schemaPath: "#/$defs/hex32/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err185];
				else vErrors.push(err185);
				errors++;
			}
		}
		if (data.runtime_id !== void 0) {
			let data79 = data.runtime_id;
			if (typeof data79 === "string") {
				if (!pattern6.test(data79)) {
					const err186 = {
						instancePath: instancePath + "/runtime_id",
						schemaPath: "#/$defs/uuid4/pattern",
						keyword: "pattern",
						params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])" },
						message: "must match pattern \"^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err186];
					else vErrors.push(err186);
					errors++;
				}
			} else {
				const err187 = {
					instancePath: instancePath + "/runtime_id",
					schemaPath: "#/$defs/uuid4/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err187];
				else vErrors.push(err187);
				errors++;
			}
		}
		if (data.account_epoch !== void 0) {
			let data80 = data.account_epoch;
			if (typeof data80 === "string") {
				if (!pattern7.test(data80)) {
					const err188 = {
						instancePath: instancePath + "/account_epoch",
						schemaPath: "#/$defs/u64/pattern",
						keyword: "pattern",
						params: { pattern: "^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])" },
						message: "must match pattern \"^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err188];
					else vErrors.push(err188);
					errors++;
				}
			} else {
				const err189 = {
					instancePath: instancePath + "/account_epoch",
					schemaPath: "#/$defs/u64/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err189];
				else vErrors.push(err189);
				errors++;
			}
		}
		if (data.type !== void 0) {
			if ("result" !== data.type) {
				const err190 = {
					instancePath: instancePath + "/type",
					schemaPath: "#/properties/type/const",
					keyword: "const",
					params: { allowedValue: "result" },
					message: "must be equal to constant"
				};
				if (vErrors === null) vErrors = [err190];
				else vErrors.push(err190);
				errors++;
			}
		}
		if (data.request_id !== void 0) {
			if (!validate26(data.request_id, {
				instancePath: instancePath + "/request_id",
				parentData: data,
				parentDataProperty: "request_id",
				rootData,
				dynamicAnchors
			})) {
				vErrors = vErrors === null ? validate26.errors : vErrors.concat(validate26.errors);
				errors = vErrors.length;
			}
		}
		if (data.method !== void 0) {
			let data83 = data.method;
			if (!(data83 === "session.status" || data83 === "account.login" || data83 === "account.enroll" || data83 === "account.recover" || data83 === "account.unlock" || data83 === "account.lock" || data83 === "account.logout" || data83 === "conversation.list" || data83 === "message.read" || data83 === "draft.save" || data83 === "message.send" || data83 === "operation.query" || data83 === "operation.cancel" || data83 === "attachment.import" || data83 === "attachment.open" || data83 === "attachment.export")) {
				const err191 = {
					instancePath: instancePath + "/method",
					schemaPath: "#/properties/method/enum",
					keyword: "enum",
					params: { allowedValues: schema64.properties.method.enum },
					message: "must be equal to one of the allowed values"
				};
				if (vErrors === null) vErrors = [err191];
				else vErrors.push(err191);
				errors++;
			}
		}
	} else {
		const err192 = {
			instancePath,
			schemaPath: "#/type",
			keyword: "type",
			params: { type: "object" },
			message: "must be object"
		};
		if (vErrors === null) vErrors = [err192];
		else vErrors.push(err192);
		errors++;
	}
	validate29.errors = vErrors;
	return errors === 0;
}
validate29.evaluated = {
	"props": true,
	"dynamicProps": false,
	"dynamicItems": false
};
var schema90 = {
	"type": "object",
	"properties": {
		"v": { "const": "ECIPC/1" },
		"ipc_session_id": { "$ref": "#/$defs/hex32" },
		"runtime_id": { "$ref": "#/$defs/uuid4" },
		"account_epoch": { "$ref": "#/$defs/u64" },
		"type": { "const": "error" },
		"request_id": { "$ref": "#/$defs/request_id" },
		"errcode": {
			"type": "string",
			"pattern": "^(EC_|V24_|V25_)[A-Z0-9_]{1,96}(?![\\s\\S])",
			"description": "Must additionally be an exact member of the current central error registry; pattern validation does not register a name."
		},
		"retry_class": { "enum": [
			"none",
			"same-owner-query",
			"new-authorized-attempt",
			"recovery-required"
		] }
	},
	"required": [
		"v",
		"ipc_session_id",
		"runtime_id",
		"account_epoch",
		"type",
		"request_id",
		"errcode",
		"retry_class"
	],
	"additionalProperties": false,
	"x-direction": "core-to-client"
};
var pattern58 = /* @__PURE__ */ new RegExp("^(EC_|V24_|V25_)[A-Z0-9_]{1,96}(?![\\s\\S])", "u");
function validate32(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
	let vErrors = null;
	let errors = 0;
	const evaluated0 = validate32.evaluated;
	if (evaluated0.dynamicProps) evaluated0.props = void 0;
	if (evaluated0.dynamicItems) evaluated0.items = void 0;
	if (data && typeof data == "object" && !Array.isArray(data)) {
		if (data.v === void 0) {
			const err0 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "v" },
				message: "must have required property 'v'"
			};
			if (vErrors === null) vErrors = [err0];
			else vErrors.push(err0);
			errors++;
		}
		if (data.ipc_session_id === void 0) {
			const err1 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "ipc_session_id" },
				message: "must have required property 'ipc_session_id'"
			};
			if (vErrors === null) vErrors = [err1];
			else vErrors.push(err1);
			errors++;
		}
		if (data.runtime_id === void 0) {
			const err2 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "runtime_id" },
				message: "must have required property 'runtime_id'"
			};
			if (vErrors === null) vErrors = [err2];
			else vErrors.push(err2);
			errors++;
		}
		if (data.account_epoch === void 0) {
			const err3 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "account_epoch" },
				message: "must have required property 'account_epoch'"
			};
			if (vErrors === null) vErrors = [err3];
			else vErrors.push(err3);
			errors++;
		}
		if (data.type === void 0) {
			const err4 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "type" },
				message: "must have required property 'type'"
			};
			if (vErrors === null) vErrors = [err4];
			else vErrors.push(err4);
			errors++;
		}
		if (data.request_id === void 0) {
			const err5 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "request_id" },
				message: "must have required property 'request_id'"
			};
			if (vErrors === null) vErrors = [err5];
			else vErrors.push(err5);
			errors++;
		}
		if (data.errcode === void 0) {
			const err6 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "errcode" },
				message: "must have required property 'errcode'"
			};
			if (vErrors === null) vErrors = [err6];
			else vErrors.push(err6);
			errors++;
		}
		if (data.retry_class === void 0) {
			const err7 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "retry_class" },
				message: "must have required property 'retry_class'"
			};
			if (vErrors === null) vErrors = [err7];
			else vErrors.push(err7);
			errors++;
		}
		for (const key0 in data) if (!(key0 === "v" || key0 === "ipc_session_id" || key0 === "runtime_id" || key0 === "account_epoch" || key0 === "type" || key0 === "request_id" || key0 === "errcode" || key0 === "retry_class")) {
			const err8 = {
				instancePath,
				schemaPath: "#/additionalProperties",
				keyword: "additionalProperties",
				params: { additionalProperty: key0 },
				message: "must NOT have additional properties"
			};
			if (vErrors === null) vErrors = [err8];
			else vErrors.push(err8);
			errors++;
		}
		if (data.v !== void 0) {
			if ("ECIPC/1" !== data.v) {
				const err9 = {
					instancePath: instancePath + "/v",
					schemaPath: "#/properties/v/const",
					keyword: "const",
					params: { allowedValue: "ECIPC/1" },
					message: "must be equal to constant"
				};
				if (vErrors === null) vErrors = [err9];
				else vErrors.push(err9);
				errors++;
			}
		}
		if (data.ipc_session_id !== void 0) {
			let data1 = data.ipc_session_id;
			if (typeof data1 === "string") {
				if (!pattern4.test(data1)) {
					const err10 = {
						instancePath: instancePath + "/ipc_session_id",
						schemaPath: "#/$defs/hex32/pattern",
						keyword: "pattern",
						params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
						message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err10];
					else vErrors.push(err10);
					errors++;
				}
			} else {
				const err11 = {
					instancePath: instancePath + "/ipc_session_id",
					schemaPath: "#/$defs/hex32/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err11];
				else vErrors.push(err11);
				errors++;
			}
		}
		if (data.runtime_id !== void 0) {
			let data2 = data.runtime_id;
			if (typeof data2 === "string") {
				if (!pattern6.test(data2)) {
					const err12 = {
						instancePath: instancePath + "/runtime_id",
						schemaPath: "#/$defs/uuid4/pattern",
						keyword: "pattern",
						params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])" },
						message: "must match pattern \"^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err12];
					else vErrors.push(err12);
					errors++;
				}
			} else {
				const err13 = {
					instancePath: instancePath + "/runtime_id",
					schemaPath: "#/$defs/uuid4/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err13];
				else vErrors.push(err13);
				errors++;
			}
		}
		if (data.account_epoch !== void 0) {
			let data3 = data.account_epoch;
			if (typeof data3 === "string") {
				if (!pattern7.test(data3)) {
					const err14 = {
						instancePath: instancePath + "/account_epoch",
						schemaPath: "#/$defs/u64/pattern",
						keyword: "pattern",
						params: { pattern: "^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])" },
						message: "must match pattern \"^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err14];
					else vErrors.push(err14);
					errors++;
				}
			} else {
				const err15 = {
					instancePath: instancePath + "/account_epoch",
					schemaPath: "#/$defs/u64/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err15];
				else vErrors.push(err15);
				errors++;
			}
		}
		if (data.type !== void 0) {
			if ("error" !== data.type) {
				const err16 = {
					instancePath: instancePath + "/type",
					schemaPath: "#/properties/type/const",
					keyword: "const",
					params: { allowedValue: "error" },
					message: "must be equal to constant"
				};
				if (vErrors === null) vErrors = [err16];
				else vErrors.push(err16);
				errors++;
			}
		}
		if (data.request_id !== void 0) {
			if (!validate26(data.request_id, {
				instancePath: instancePath + "/request_id",
				parentData: data,
				parentDataProperty: "request_id",
				rootData,
				dynamicAnchors
			})) {
				vErrors = vErrors === null ? validate26.errors : vErrors.concat(validate26.errors);
				errors = vErrors.length;
			}
		}
		if (data.errcode !== void 0) {
			let data6 = data.errcode;
			if (typeof data6 === "string") {
				if (!pattern58.test(data6)) {
					const err17 = {
						instancePath: instancePath + "/errcode",
						schemaPath: "#/properties/errcode/pattern",
						keyword: "pattern",
						params: { pattern: "^(EC_|V24_|V25_)[A-Z0-9_]{1,96}(?![\\s\\S])" },
						message: "must match pattern \"^(EC_|V24_|V25_)[A-Z0-9_]{1,96}(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err17];
					else vErrors.push(err17);
					errors++;
				}
			} else {
				const err18 = {
					instancePath: instancePath + "/errcode",
					schemaPath: "#/properties/errcode/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err18];
				else vErrors.push(err18);
				errors++;
			}
		}
		if (data.retry_class !== void 0) {
			let data7 = data.retry_class;
			if (!(data7 === "none" || data7 === "same-owner-query" || data7 === "new-authorized-attempt" || data7 === "recovery-required")) {
				const err19 = {
					instancePath: instancePath + "/retry_class",
					schemaPath: "#/properties/retry_class/enum",
					keyword: "enum",
					params: { allowedValues: schema90.properties.retry_class.enum },
					message: "must be equal to one of the allowed values"
				};
				if (vErrors === null) vErrors = [err19];
				else vErrors.push(err19);
				errors++;
			}
		}
	} else {
		const err20 = {
			instancePath,
			schemaPath: "#/type",
			keyword: "type",
			params: { type: "object" },
			message: "must be object"
		};
		if (vErrors === null) vErrors = [err20];
		else vErrors.push(err20);
		errors++;
	}
	validate32.errors = vErrors;
	return errors === 0;
}
validate32.evaluated = {
	"props": true,
	"dynamicProps": false,
	"dynamicItems": false
};
var schema94 = {
	"type": "object",
	"properties": {
		"v": { "const": "ECIPC/1" },
		"ipc_session_id": { "$ref": "#/$defs/hex32" },
		"runtime_id": { "$ref": "#/$defs/uuid4" },
		"account_epoch": { "$ref": "#/$defs/u64" },
		"request_id": { "$ref": "#/$defs/request_id" },
		"stream_id": { "$ref": "#/$defs/uuid4" },
		"type": { "const": "stream-data" },
		"sequence": { "$ref": "#/$defs/u64" },
		"decoded_bytes": {
			"type": "integer",
			"minimum": 1,
			"maximum": 65536
		},
		"data_b64": {
			"type": "string",
			"minLength": 2,
			"maxLength": 87382,
			"pattern": "^[A-Za-z0-9_-]+(?![\\s\\S])",
			"description": "Runtime must decode, re-encode and compare for canonical unpadded Base64URL and exact decoded_bytes."
		}
	},
	"required": [
		"v",
		"ipc_session_id",
		"runtime_id",
		"account_epoch",
		"request_id",
		"stream_id",
		"type",
		"sequence",
		"decoded_bytes",
		"data_b64"
	],
	"additionalProperties": false,
	"x-direction": "core-to-client"
};
var func12 = Object.prototype.hasOwnProperty;
var pattern64 = /* @__PURE__ */ new RegExp("^[A-Za-z0-9_-]+(?![\\s\\S])", "u");
function validate35(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
	let vErrors = null;
	let errors = 0;
	const evaluated0 = validate35.evaluated;
	if (evaluated0.dynamicProps) evaluated0.props = void 0;
	if (evaluated0.dynamicItems) evaluated0.items = void 0;
	if (data && typeof data == "object" && !Array.isArray(data)) {
		if (data.v === void 0) {
			const err0 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "v" },
				message: "must have required property 'v'"
			};
			if (vErrors === null) vErrors = [err0];
			else vErrors.push(err0);
			errors++;
		}
		if (data.ipc_session_id === void 0) {
			const err1 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "ipc_session_id" },
				message: "must have required property 'ipc_session_id'"
			};
			if (vErrors === null) vErrors = [err1];
			else vErrors.push(err1);
			errors++;
		}
		if (data.runtime_id === void 0) {
			const err2 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "runtime_id" },
				message: "must have required property 'runtime_id'"
			};
			if (vErrors === null) vErrors = [err2];
			else vErrors.push(err2);
			errors++;
		}
		if (data.account_epoch === void 0) {
			const err3 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "account_epoch" },
				message: "must have required property 'account_epoch'"
			};
			if (vErrors === null) vErrors = [err3];
			else vErrors.push(err3);
			errors++;
		}
		if (data.request_id === void 0) {
			const err4 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "request_id" },
				message: "must have required property 'request_id'"
			};
			if (vErrors === null) vErrors = [err4];
			else vErrors.push(err4);
			errors++;
		}
		if (data.stream_id === void 0) {
			const err5 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "stream_id" },
				message: "must have required property 'stream_id'"
			};
			if (vErrors === null) vErrors = [err5];
			else vErrors.push(err5);
			errors++;
		}
		if (data.type === void 0) {
			const err6 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "type" },
				message: "must have required property 'type'"
			};
			if (vErrors === null) vErrors = [err6];
			else vErrors.push(err6);
			errors++;
		}
		if (data.sequence === void 0) {
			const err7 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "sequence" },
				message: "must have required property 'sequence'"
			};
			if (vErrors === null) vErrors = [err7];
			else vErrors.push(err7);
			errors++;
		}
		if (data.decoded_bytes === void 0) {
			const err8 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "decoded_bytes" },
				message: "must have required property 'decoded_bytes'"
			};
			if (vErrors === null) vErrors = [err8];
			else vErrors.push(err8);
			errors++;
		}
		if (data.data_b64 === void 0) {
			const err9 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "data_b64" },
				message: "must have required property 'data_b64'"
			};
			if (vErrors === null) vErrors = [err9];
			else vErrors.push(err9);
			errors++;
		}
		for (const key0 in data) if (!func12.call(schema94.properties, key0)) {
			const err10 = {
				instancePath,
				schemaPath: "#/additionalProperties",
				keyword: "additionalProperties",
				params: { additionalProperty: key0 },
				message: "must NOT have additional properties"
			};
			if (vErrors === null) vErrors = [err10];
			else vErrors.push(err10);
			errors++;
		}
		if (data.v !== void 0) {
			if ("ECIPC/1" !== data.v) {
				const err11 = {
					instancePath: instancePath + "/v",
					schemaPath: "#/properties/v/const",
					keyword: "const",
					params: { allowedValue: "ECIPC/1" },
					message: "must be equal to constant"
				};
				if (vErrors === null) vErrors = [err11];
				else vErrors.push(err11);
				errors++;
			}
		}
		if (data.ipc_session_id !== void 0) {
			let data1 = data.ipc_session_id;
			if (typeof data1 === "string") {
				if (!pattern4.test(data1)) {
					const err12 = {
						instancePath: instancePath + "/ipc_session_id",
						schemaPath: "#/$defs/hex32/pattern",
						keyword: "pattern",
						params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
						message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err12];
					else vErrors.push(err12);
					errors++;
				}
			} else {
				const err13 = {
					instancePath: instancePath + "/ipc_session_id",
					schemaPath: "#/$defs/hex32/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err13];
				else vErrors.push(err13);
				errors++;
			}
		}
		if (data.runtime_id !== void 0) {
			let data2 = data.runtime_id;
			if (typeof data2 === "string") {
				if (!pattern6.test(data2)) {
					const err14 = {
						instancePath: instancePath + "/runtime_id",
						schemaPath: "#/$defs/uuid4/pattern",
						keyword: "pattern",
						params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])" },
						message: "must match pattern \"^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err14];
					else vErrors.push(err14);
					errors++;
				}
			} else {
				const err15 = {
					instancePath: instancePath + "/runtime_id",
					schemaPath: "#/$defs/uuid4/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err15];
				else vErrors.push(err15);
				errors++;
			}
		}
		if (data.account_epoch !== void 0) {
			let data3 = data.account_epoch;
			if (typeof data3 === "string") {
				if (!pattern7.test(data3)) {
					const err16 = {
						instancePath: instancePath + "/account_epoch",
						schemaPath: "#/$defs/u64/pattern",
						keyword: "pattern",
						params: { pattern: "^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])" },
						message: "must match pattern \"^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err16];
					else vErrors.push(err16);
					errors++;
				}
			} else {
				const err17 = {
					instancePath: instancePath + "/account_epoch",
					schemaPath: "#/$defs/u64/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err17];
				else vErrors.push(err17);
				errors++;
			}
		}
		if (data.request_id !== void 0) {
			if (!validate26(data.request_id, {
				instancePath: instancePath + "/request_id",
				parentData: data,
				parentDataProperty: "request_id",
				rootData,
				dynamicAnchors
			})) {
				vErrors = vErrors === null ? validate26.errors : vErrors.concat(validate26.errors);
				errors = vErrors.length;
			}
		}
		if (data.stream_id !== void 0) {
			let data5 = data.stream_id;
			if (typeof data5 === "string") {
				if (!pattern6.test(data5)) {
					const err18 = {
						instancePath: instancePath + "/stream_id",
						schemaPath: "#/$defs/uuid4/pattern",
						keyword: "pattern",
						params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])" },
						message: "must match pattern \"^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err18];
					else vErrors.push(err18);
					errors++;
				}
			} else {
				const err19 = {
					instancePath: instancePath + "/stream_id",
					schemaPath: "#/$defs/uuid4/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err19];
				else vErrors.push(err19);
				errors++;
			}
		}
		if (data.type !== void 0) {
			if ("stream-data" !== data.type) {
				const err20 = {
					instancePath: instancePath + "/type",
					schemaPath: "#/properties/type/const",
					keyword: "const",
					params: { allowedValue: "stream-data" },
					message: "must be equal to constant"
				};
				if (vErrors === null) vErrors = [err20];
				else vErrors.push(err20);
				errors++;
			}
		}
		if (data.sequence !== void 0) {
			let data7 = data.sequence;
			if (typeof data7 === "string") {
				if (!pattern7.test(data7)) {
					const err21 = {
						instancePath: instancePath + "/sequence",
						schemaPath: "#/$defs/u64/pattern",
						keyword: "pattern",
						params: { pattern: "^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])" },
						message: "must match pattern \"^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err21];
					else vErrors.push(err21);
					errors++;
				}
			} else {
				const err22 = {
					instancePath: instancePath + "/sequence",
					schemaPath: "#/$defs/u64/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err22];
				else vErrors.push(err22);
				errors++;
			}
		}
		if (data.decoded_bytes !== void 0) {
			let data8 = data.decoded_bytes;
			if (!(typeof data8 == "number" && !(data8 % 1) && !isNaN(data8))) {
				const err23 = {
					instancePath: instancePath + "/decoded_bytes",
					schemaPath: "#/properties/decoded_bytes/type",
					keyword: "type",
					params: { type: "integer" },
					message: "must be integer"
				};
				if (vErrors === null) vErrors = [err23];
				else vErrors.push(err23);
				errors++;
			}
			if (typeof data8 == "number") {
				if (data8 > 65536 || isNaN(data8)) {
					const err24 = {
						instancePath: instancePath + "/decoded_bytes",
						schemaPath: "#/properties/decoded_bytes/maximum",
						keyword: "maximum",
						params: {
							comparison: "<=",
							limit: 65536
						},
						message: "must be <= 65536"
					};
					if (vErrors === null) vErrors = [err24];
					else vErrors.push(err24);
					errors++;
				}
				if (data8 < 1 || isNaN(data8)) {
					const err25 = {
						instancePath: instancePath + "/decoded_bytes",
						schemaPath: "#/properties/decoded_bytes/minimum",
						keyword: "minimum",
						params: {
							comparison: ">=",
							limit: 1
						},
						message: "must be >= 1"
					};
					if (vErrors === null) vErrors = [err25];
					else vErrors.push(err25);
					errors++;
				}
			}
		}
		if (data.data_b64 !== void 0) {
			let data9 = data.data_b64;
			if (typeof data9 === "string") {
				if (func1(data9) > 87382) {
					const err26 = {
						instancePath: instancePath + "/data_b64",
						schemaPath: "#/properties/data_b64/maxLength",
						keyword: "maxLength",
						params: { limit: 87382 },
						message: "must NOT have more than 87382 characters"
					};
					if (vErrors === null) vErrors = [err26];
					else vErrors.push(err26);
					errors++;
				}
				if (func1(data9) < 2) {
					const err27 = {
						instancePath: instancePath + "/data_b64",
						schemaPath: "#/properties/data_b64/minLength",
						keyword: "minLength",
						params: { limit: 2 },
						message: "must NOT have fewer than 2 characters"
					};
					if (vErrors === null) vErrors = [err27];
					else vErrors.push(err27);
					errors++;
				}
				if (!pattern64.test(data9)) {
					const err28 = {
						instancePath: instancePath + "/data_b64",
						schemaPath: "#/properties/data_b64/pattern",
						keyword: "pattern",
						params: { pattern: "^[A-Za-z0-9_-]+(?![\\s\\S])" },
						message: "must match pattern \"^[A-Za-z0-9_-]+(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err28];
					else vErrors.push(err28);
					errors++;
				}
			} else {
				const err29 = {
					instancePath: instancePath + "/data_b64",
					schemaPath: "#/properties/data_b64/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err29];
				else vErrors.push(err29);
				errors++;
			}
		}
	} else {
		const err30 = {
			instancePath,
			schemaPath: "#/type",
			keyword: "type",
			params: { type: "object" },
			message: "must be object"
		};
		if (vErrors === null) vErrors = [err30];
		else vErrors.push(err30);
		errors++;
	}
	validate35.errors = vErrors;
	return errors === 0;
}
validate35.evaluated = {
	"props": true,
	"dynamicProps": false,
	"dynamicItems": false
};
var schema100 = {
	"type": "object",
	"properties": {
		"v": { "const": "ECIPC/1" },
		"ipc_session_id": { "$ref": "#/$defs/hex32" },
		"runtime_id": { "$ref": "#/$defs/uuid4" },
		"account_epoch": { "$ref": "#/$defs/u64" },
		"request_id": { "$ref": "#/$defs/request_id" },
		"stream_id": { "$ref": "#/$defs/uuid4" },
		"type": { "const": "stream-end" },
		"next_sequence": { "$ref": "#/$defs/u64" },
		"total_bytes": { "$ref": "#/$defs/u64" }
	},
	"required": [
		"v",
		"ipc_session_id",
		"runtime_id",
		"account_epoch",
		"request_id",
		"stream_id",
		"type",
		"next_sequence",
		"total_bytes"
	],
	"additionalProperties": false,
	"x-direction": "core-to-client"
};
function validate38(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
	let vErrors = null;
	let errors = 0;
	const evaluated0 = validate38.evaluated;
	if (evaluated0.dynamicProps) evaluated0.props = void 0;
	if (evaluated0.dynamicItems) evaluated0.items = void 0;
	if (data && typeof data == "object" && !Array.isArray(data)) {
		if (data.v === void 0) {
			const err0 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "v" },
				message: "must have required property 'v'"
			};
			if (vErrors === null) vErrors = [err0];
			else vErrors.push(err0);
			errors++;
		}
		if (data.ipc_session_id === void 0) {
			const err1 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "ipc_session_id" },
				message: "must have required property 'ipc_session_id'"
			};
			if (vErrors === null) vErrors = [err1];
			else vErrors.push(err1);
			errors++;
		}
		if (data.runtime_id === void 0) {
			const err2 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "runtime_id" },
				message: "must have required property 'runtime_id'"
			};
			if (vErrors === null) vErrors = [err2];
			else vErrors.push(err2);
			errors++;
		}
		if (data.account_epoch === void 0) {
			const err3 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "account_epoch" },
				message: "must have required property 'account_epoch'"
			};
			if (vErrors === null) vErrors = [err3];
			else vErrors.push(err3);
			errors++;
		}
		if (data.request_id === void 0) {
			const err4 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "request_id" },
				message: "must have required property 'request_id'"
			};
			if (vErrors === null) vErrors = [err4];
			else vErrors.push(err4);
			errors++;
		}
		if (data.stream_id === void 0) {
			const err5 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "stream_id" },
				message: "must have required property 'stream_id'"
			};
			if (vErrors === null) vErrors = [err5];
			else vErrors.push(err5);
			errors++;
		}
		if (data.type === void 0) {
			const err6 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "type" },
				message: "must have required property 'type'"
			};
			if (vErrors === null) vErrors = [err6];
			else vErrors.push(err6);
			errors++;
		}
		if (data.next_sequence === void 0) {
			const err7 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "next_sequence" },
				message: "must have required property 'next_sequence'"
			};
			if (vErrors === null) vErrors = [err7];
			else vErrors.push(err7);
			errors++;
		}
		if (data.total_bytes === void 0) {
			const err8 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "total_bytes" },
				message: "must have required property 'total_bytes'"
			};
			if (vErrors === null) vErrors = [err8];
			else vErrors.push(err8);
			errors++;
		}
		for (const key0 in data) if (!func12.call(schema100.properties, key0)) {
			const err9 = {
				instancePath,
				schemaPath: "#/additionalProperties",
				keyword: "additionalProperties",
				params: { additionalProperty: key0 },
				message: "must NOT have additional properties"
			};
			if (vErrors === null) vErrors = [err9];
			else vErrors.push(err9);
			errors++;
		}
		if (data.v !== void 0) {
			if ("ECIPC/1" !== data.v) {
				const err10 = {
					instancePath: instancePath + "/v",
					schemaPath: "#/properties/v/const",
					keyword: "const",
					params: { allowedValue: "ECIPC/1" },
					message: "must be equal to constant"
				};
				if (vErrors === null) vErrors = [err10];
				else vErrors.push(err10);
				errors++;
			}
		}
		if (data.ipc_session_id !== void 0) {
			let data1 = data.ipc_session_id;
			if (typeof data1 === "string") {
				if (!pattern4.test(data1)) {
					const err11 = {
						instancePath: instancePath + "/ipc_session_id",
						schemaPath: "#/$defs/hex32/pattern",
						keyword: "pattern",
						params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
						message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err11];
					else vErrors.push(err11);
					errors++;
				}
			} else {
				const err12 = {
					instancePath: instancePath + "/ipc_session_id",
					schemaPath: "#/$defs/hex32/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err12];
				else vErrors.push(err12);
				errors++;
			}
		}
		if (data.runtime_id !== void 0) {
			let data2 = data.runtime_id;
			if (typeof data2 === "string") {
				if (!pattern6.test(data2)) {
					const err13 = {
						instancePath: instancePath + "/runtime_id",
						schemaPath: "#/$defs/uuid4/pattern",
						keyword: "pattern",
						params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])" },
						message: "must match pattern \"^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err13];
					else vErrors.push(err13);
					errors++;
				}
			} else {
				const err14 = {
					instancePath: instancePath + "/runtime_id",
					schemaPath: "#/$defs/uuid4/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err14];
				else vErrors.push(err14);
				errors++;
			}
		}
		if (data.account_epoch !== void 0) {
			let data3 = data.account_epoch;
			if (typeof data3 === "string") {
				if (!pattern7.test(data3)) {
					const err15 = {
						instancePath: instancePath + "/account_epoch",
						schemaPath: "#/$defs/u64/pattern",
						keyword: "pattern",
						params: { pattern: "^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])" },
						message: "must match pattern \"^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err15];
					else vErrors.push(err15);
					errors++;
				}
			} else {
				const err16 = {
					instancePath: instancePath + "/account_epoch",
					schemaPath: "#/$defs/u64/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err16];
				else vErrors.push(err16);
				errors++;
			}
		}
		if (data.request_id !== void 0) {
			if (!validate26(data.request_id, {
				instancePath: instancePath + "/request_id",
				parentData: data,
				parentDataProperty: "request_id",
				rootData,
				dynamicAnchors
			})) {
				vErrors = vErrors === null ? validate26.errors : vErrors.concat(validate26.errors);
				errors = vErrors.length;
			}
		}
		if (data.stream_id !== void 0) {
			let data5 = data.stream_id;
			if (typeof data5 === "string") {
				if (!pattern6.test(data5)) {
					const err17 = {
						instancePath: instancePath + "/stream_id",
						schemaPath: "#/$defs/uuid4/pattern",
						keyword: "pattern",
						params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])" },
						message: "must match pattern \"^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err17];
					else vErrors.push(err17);
					errors++;
				}
			} else {
				const err18 = {
					instancePath: instancePath + "/stream_id",
					schemaPath: "#/$defs/uuid4/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err18];
				else vErrors.push(err18);
				errors++;
			}
		}
		if (data.type !== void 0) {
			if ("stream-end" !== data.type) {
				const err19 = {
					instancePath: instancePath + "/type",
					schemaPath: "#/properties/type/const",
					keyword: "const",
					params: { allowedValue: "stream-end" },
					message: "must be equal to constant"
				};
				if (vErrors === null) vErrors = [err19];
				else vErrors.push(err19);
				errors++;
			}
		}
		if (data.next_sequence !== void 0) {
			let data7 = data.next_sequence;
			if (typeof data7 === "string") {
				if (!pattern7.test(data7)) {
					const err20 = {
						instancePath: instancePath + "/next_sequence",
						schemaPath: "#/$defs/u64/pattern",
						keyword: "pattern",
						params: { pattern: "^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])" },
						message: "must match pattern \"^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err20];
					else vErrors.push(err20);
					errors++;
				}
			} else {
				const err21 = {
					instancePath: instancePath + "/next_sequence",
					schemaPath: "#/$defs/u64/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err21];
				else vErrors.push(err21);
				errors++;
			}
		}
		if (data.total_bytes !== void 0) {
			let data8 = data.total_bytes;
			if (typeof data8 === "string") {
				if (!pattern7.test(data8)) {
					const err22 = {
						instancePath: instancePath + "/total_bytes",
						schemaPath: "#/$defs/u64/pattern",
						keyword: "pattern",
						params: { pattern: "^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])" },
						message: "must match pattern \"^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err22];
					else vErrors.push(err22);
					errors++;
				}
			} else {
				const err23 = {
					instancePath: instancePath + "/total_bytes",
					schemaPath: "#/$defs/u64/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err23];
				else vErrors.push(err23);
				errors++;
			}
		}
	} else {
		const err24 = {
			instancePath,
			schemaPath: "#/type",
			keyword: "type",
			params: { type: "object" },
			message: "must be object"
		};
		if (vErrors === null) vErrors = [err24];
		else vErrors.push(err24);
		errors++;
	}
	validate38.errors = vErrors;
	return errors === 0;
}
validate38.evaluated = {
	"props": true,
	"dynamicProps": false,
	"dynamicItems": false
};
var schema107 = {
	"type": "object",
	"properties": {
		"v": { "const": "ECIPC/1" },
		"ipc_session_id": { "$ref": "#/$defs/hex32" },
		"runtime_id": { "$ref": "#/$defs/uuid4" },
		"account_epoch": { "$ref": "#/$defs/u64" },
		"request_id": { "$ref": "#/$defs/request_id" },
		"stream_id": { "$ref": "#/$defs/uuid4" },
		"type": { "const": "stream-ack" },
		"acknowledged_sequence": { "$ref": "#/$defs/u64" },
		"window_blocks": {
			"type": "integer",
			"minimum": 1,
			"maximum": 4
		}
	},
	"required": [
		"v",
		"ipc_session_id",
		"runtime_id",
		"account_epoch",
		"request_id",
		"stream_id",
		"type",
		"acknowledged_sequence",
		"window_blocks"
	],
	"additionalProperties": false,
	"x-direction": "client-to-core"
};
function validate41(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
	let vErrors = null;
	let errors = 0;
	const evaluated0 = validate41.evaluated;
	if (evaluated0.dynamicProps) evaluated0.props = void 0;
	if (evaluated0.dynamicItems) evaluated0.items = void 0;
	if (data && typeof data == "object" && !Array.isArray(data)) {
		if (data.v === void 0) {
			const err0 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "v" },
				message: "must have required property 'v'"
			};
			if (vErrors === null) vErrors = [err0];
			else vErrors.push(err0);
			errors++;
		}
		if (data.ipc_session_id === void 0) {
			const err1 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "ipc_session_id" },
				message: "must have required property 'ipc_session_id'"
			};
			if (vErrors === null) vErrors = [err1];
			else vErrors.push(err1);
			errors++;
		}
		if (data.runtime_id === void 0) {
			const err2 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "runtime_id" },
				message: "must have required property 'runtime_id'"
			};
			if (vErrors === null) vErrors = [err2];
			else vErrors.push(err2);
			errors++;
		}
		if (data.account_epoch === void 0) {
			const err3 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "account_epoch" },
				message: "must have required property 'account_epoch'"
			};
			if (vErrors === null) vErrors = [err3];
			else vErrors.push(err3);
			errors++;
		}
		if (data.request_id === void 0) {
			const err4 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "request_id" },
				message: "must have required property 'request_id'"
			};
			if (vErrors === null) vErrors = [err4];
			else vErrors.push(err4);
			errors++;
		}
		if (data.stream_id === void 0) {
			const err5 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "stream_id" },
				message: "must have required property 'stream_id'"
			};
			if (vErrors === null) vErrors = [err5];
			else vErrors.push(err5);
			errors++;
		}
		if (data.type === void 0) {
			const err6 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "type" },
				message: "must have required property 'type'"
			};
			if (vErrors === null) vErrors = [err6];
			else vErrors.push(err6);
			errors++;
		}
		if (data.acknowledged_sequence === void 0) {
			const err7 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "acknowledged_sequence" },
				message: "must have required property 'acknowledged_sequence'"
			};
			if (vErrors === null) vErrors = [err7];
			else vErrors.push(err7);
			errors++;
		}
		if (data.window_blocks === void 0) {
			const err8 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "window_blocks" },
				message: "must have required property 'window_blocks'"
			};
			if (vErrors === null) vErrors = [err8];
			else vErrors.push(err8);
			errors++;
		}
		for (const key0 in data) if (!func12.call(schema107.properties, key0)) {
			const err9 = {
				instancePath,
				schemaPath: "#/additionalProperties",
				keyword: "additionalProperties",
				params: { additionalProperty: key0 },
				message: "must NOT have additional properties"
			};
			if (vErrors === null) vErrors = [err9];
			else vErrors.push(err9);
			errors++;
		}
		if (data.v !== void 0) {
			if ("ECIPC/1" !== data.v) {
				const err10 = {
					instancePath: instancePath + "/v",
					schemaPath: "#/properties/v/const",
					keyword: "const",
					params: { allowedValue: "ECIPC/1" },
					message: "must be equal to constant"
				};
				if (vErrors === null) vErrors = [err10];
				else vErrors.push(err10);
				errors++;
			}
		}
		if (data.ipc_session_id !== void 0) {
			let data1 = data.ipc_session_id;
			if (typeof data1 === "string") {
				if (!pattern4.test(data1)) {
					const err11 = {
						instancePath: instancePath + "/ipc_session_id",
						schemaPath: "#/$defs/hex32/pattern",
						keyword: "pattern",
						params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
						message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err11];
					else vErrors.push(err11);
					errors++;
				}
			} else {
				const err12 = {
					instancePath: instancePath + "/ipc_session_id",
					schemaPath: "#/$defs/hex32/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err12];
				else vErrors.push(err12);
				errors++;
			}
		}
		if (data.runtime_id !== void 0) {
			let data2 = data.runtime_id;
			if (typeof data2 === "string") {
				if (!pattern6.test(data2)) {
					const err13 = {
						instancePath: instancePath + "/runtime_id",
						schemaPath: "#/$defs/uuid4/pattern",
						keyword: "pattern",
						params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])" },
						message: "must match pattern \"^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err13];
					else vErrors.push(err13);
					errors++;
				}
			} else {
				const err14 = {
					instancePath: instancePath + "/runtime_id",
					schemaPath: "#/$defs/uuid4/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err14];
				else vErrors.push(err14);
				errors++;
			}
		}
		if (data.account_epoch !== void 0) {
			let data3 = data.account_epoch;
			if (typeof data3 === "string") {
				if (!pattern7.test(data3)) {
					const err15 = {
						instancePath: instancePath + "/account_epoch",
						schemaPath: "#/$defs/u64/pattern",
						keyword: "pattern",
						params: { pattern: "^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])" },
						message: "must match pattern \"^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err15];
					else vErrors.push(err15);
					errors++;
				}
			} else {
				const err16 = {
					instancePath: instancePath + "/account_epoch",
					schemaPath: "#/$defs/u64/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err16];
				else vErrors.push(err16);
				errors++;
			}
		}
		if (data.request_id !== void 0) {
			if (!validate26(data.request_id, {
				instancePath: instancePath + "/request_id",
				parentData: data,
				parentDataProperty: "request_id",
				rootData,
				dynamicAnchors
			})) {
				vErrors = vErrors === null ? validate26.errors : vErrors.concat(validate26.errors);
				errors = vErrors.length;
			}
		}
		if (data.stream_id !== void 0) {
			let data5 = data.stream_id;
			if (typeof data5 === "string") {
				if (!pattern6.test(data5)) {
					const err17 = {
						instancePath: instancePath + "/stream_id",
						schemaPath: "#/$defs/uuid4/pattern",
						keyword: "pattern",
						params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])" },
						message: "must match pattern \"^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err17];
					else vErrors.push(err17);
					errors++;
				}
			} else {
				const err18 = {
					instancePath: instancePath + "/stream_id",
					schemaPath: "#/$defs/uuid4/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err18];
				else vErrors.push(err18);
				errors++;
			}
		}
		if (data.type !== void 0) {
			if ("stream-ack" !== data.type) {
				const err19 = {
					instancePath: instancePath + "/type",
					schemaPath: "#/properties/type/const",
					keyword: "const",
					params: { allowedValue: "stream-ack" },
					message: "must be equal to constant"
				};
				if (vErrors === null) vErrors = [err19];
				else vErrors.push(err19);
				errors++;
			}
		}
		if (data.acknowledged_sequence !== void 0) {
			let data7 = data.acknowledged_sequence;
			if (typeof data7 === "string") {
				if (!pattern7.test(data7)) {
					const err20 = {
						instancePath: instancePath + "/acknowledged_sequence",
						schemaPath: "#/$defs/u64/pattern",
						keyword: "pattern",
						params: { pattern: "^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])" },
						message: "must match pattern \"^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err20];
					else vErrors.push(err20);
					errors++;
				}
			} else {
				const err21 = {
					instancePath: instancePath + "/acknowledged_sequence",
					schemaPath: "#/$defs/u64/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err21];
				else vErrors.push(err21);
				errors++;
			}
		}
		if (data.window_blocks !== void 0) {
			let data8 = data.window_blocks;
			if (!(typeof data8 == "number" && !(data8 % 1) && !isNaN(data8))) {
				const err22 = {
					instancePath: instancePath + "/window_blocks",
					schemaPath: "#/properties/window_blocks/type",
					keyword: "type",
					params: { type: "integer" },
					message: "must be integer"
				};
				if (vErrors === null) vErrors = [err22];
				else vErrors.push(err22);
				errors++;
			}
			if (typeof data8 == "number") {
				if (data8 > 4 || isNaN(data8)) {
					const err23 = {
						instancePath: instancePath + "/window_blocks",
						schemaPath: "#/properties/window_blocks/maximum",
						keyword: "maximum",
						params: {
							comparison: "<=",
							limit: 4
						},
						message: "must be <= 4"
					};
					if (vErrors === null) vErrors = [err23];
					else vErrors.push(err23);
					errors++;
				}
				if (data8 < 1 || isNaN(data8)) {
					const err24 = {
						instancePath: instancePath + "/window_blocks",
						schemaPath: "#/properties/window_blocks/minimum",
						keyword: "minimum",
						params: {
							comparison: ">=",
							limit: 1
						},
						message: "must be >= 1"
					};
					if (vErrors === null) vErrors = [err24];
					else vErrors.push(err24);
					errors++;
				}
			}
		}
	} else {
		const err25 = {
			instancePath,
			schemaPath: "#/type",
			keyword: "type",
			params: { type: "object" },
			message: "must be object"
		};
		if (vErrors === null) vErrors = [err25];
		else vErrors.push(err25);
		errors++;
	}
	validate41.errors = vErrors;
	return errors === 0;
}
validate41.evaluated = {
	"props": true,
	"dynamicProps": false,
	"dynamicItems": false
};
var schema113 = {
	"type": "object",
	"properties": {
		"v": { "const": "ECIPC/1" },
		"ipc_session_id": { "$ref": "#/$defs/hex32" },
		"runtime_id": { "$ref": "#/$defs/uuid4" },
		"account_epoch": { "$ref": "#/$defs/u64" },
		"type": { "const": "runtime-changed" },
		"next_runtime_id": { "$ref": "#/$defs/uuid4" },
		"next_account_epoch": { "$ref": "#/$defs/u64" },
		"state": { "enum": [
			"locked",
			"logged-out",
			"account-changed",
			"recovery-required"
		] }
	},
	"required": [
		"v",
		"ipc_session_id",
		"runtime_id",
		"account_epoch",
		"type",
		"next_runtime_id",
		"next_account_epoch",
		"state"
	],
	"additionalProperties": false,
	"x-direction": "core-to-client"
};
function validate44(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
	let vErrors = null;
	let errors = 0;
	const evaluated0 = validate44.evaluated;
	if (evaluated0.dynamicProps) evaluated0.props = void 0;
	if (evaluated0.dynamicItems) evaluated0.items = void 0;
	if (data && typeof data == "object" && !Array.isArray(data)) {
		if (data.v === void 0) {
			const err0 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "v" },
				message: "must have required property 'v'"
			};
			if (vErrors === null) vErrors = [err0];
			else vErrors.push(err0);
			errors++;
		}
		if (data.ipc_session_id === void 0) {
			const err1 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "ipc_session_id" },
				message: "must have required property 'ipc_session_id'"
			};
			if (vErrors === null) vErrors = [err1];
			else vErrors.push(err1);
			errors++;
		}
		if (data.runtime_id === void 0) {
			const err2 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "runtime_id" },
				message: "must have required property 'runtime_id'"
			};
			if (vErrors === null) vErrors = [err2];
			else vErrors.push(err2);
			errors++;
		}
		if (data.account_epoch === void 0) {
			const err3 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "account_epoch" },
				message: "must have required property 'account_epoch'"
			};
			if (vErrors === null) vErrors = [err3];
			else vErrors.push(err3);
			errors++;
		}
		if (data.type === void 0) {
			const err4 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "type" },
				message: "must have required property 'type'"
			};
			if (vErrors === null) vErrors = [err4];
			else vErrors.push(err4);
			errors++;
		}
		if (data.next_runtime_id === void 0) {
			const err5 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "next_runtime_id" },
				message: "must have required property 'next_runtime_id'"
			};
			if (vErrors === null) vErrors = [err5];
			else vErrors.push(err5);
			errors++;
		}
		if (data.next_account_epoch === void 0) {
			const err6 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "next_account_epoch" },
				message: "must have required property 'next_account_epoch'"
			};
			if (vErrors === null) vErrors = [err6];
			else vErrors.push(err6);
			errors++;
		}
		if (data.state === void 0) {
			const err7 = {
				instancePath,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "state" },
				message: "must have required property 'state'"
			};
			if (vErrors === null) vErrors = [err7];
			else vErrors.push(err7);
			errors++;
		}
		for (const key0 in data) if (!(key0 === "v" || key0 === "ipc_session_id" || key0 === "runtime_id" || key0 === "account_epoch" || key0 === "type" || key0 === "next_runtime_id" || key0 === "next_account_epoch" || key0 === "state")) {
			const err8 = {
				instancePath,
				schemaPath: "#/additionalProperties",
				keyword: "additionalProperties",
				params: { additionalProperty: key0 },
				message: "must NOT have additional properties"
			};
			if (vErrors === null) vErrors = [err8];
			else vErrors.push(err8);
			errors++;
		}
		if (data.v !== void 0) {
			if ("ECIPC/1" !== data.v) {
				const err9 = {
					instancePath: instancePath + "/v",
					schemaPath: "#/properties/v/const",
					keyword: "const",
					params: { allowedValue: "ECIPC/1" },
					message: "must be equal to constant"
				};
				if (vErrors === null) vErrors = [err9];
				else vErrors.push(err9);
				errors++;
			}
		}
		if (data.ipc_session_id !== void 0) {
			let data1 = data.ipc_session_id;
			if (typeof data1 === "string") {
				if (!pattern4.test(data1)) {
					const err10 = {
						instancePath: instancePath + "/ipc_session_id",
						schemaPath: "#/$defs/hex32/pattern",
						keyword: "pattern",
						params: { pattern: "^[0-9a-f]{64}(?![\\s\\S])" },
						message: "must match pattern \"^[0-9a-f]{64}(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err10];
					else vErrors.push(err10);
					errors++;
				}
			} else {
				const err11 = {
					instancePath: instancePath + "/ipc_session_id",
					schemaPath: "#/$defs/hex32/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err11];
				else vErrors.push(err11);
				errors++;
			}
		}
		if (data.runtime_id !== void 0) {
			let data2 = data.runtime_id;
			if (typeof data2 === "string") {
				if (!pattern6.test(data2)) {
					const err12 = {
						instancePath: instancePath + "/runtime_id",
						schemaPath: "#/$defs/uuid4/pattern",
						keyword: "pattern",
						params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])" },
						message: "must match pattern \"^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err12];
					else vErrors.push(err12);
					errors++;
				}
			} else {
				const err13 = {
					instancePath: instancePath + "/runtime_id",
					schemaPath: "#/$defs/uuid4/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err13];
				else vErrors.push(err13);
				errors++;
			}
		}
		if (data.account_epoch !== void 0) {
			let data3 = data.account_epoch;
			if (typeof data3 === "string") {
				if (!pattern7.test(data3)) {
					const err14 = {
						instancePath: instancePath + "/account_epoch",
						schemaPath: "#/$defs/u64/pattern",
						keyword: "pattern",
						params: { pattern: "^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])" },
						message: "must match pattern \"^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err14];
					else vErrors.push(err14);
					errors++;
				}
			} else {
				const err15 = {
					instancePath: instancePath + "/account_epoch",
					schemaPath: "#/$defs/u64/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err15];
				else vErrors.push(err15);
				errors++;
			}
		}
		if (data.type !== void 0) {
			if ("runtime-changed" !== data.type) {
				const err16 = {
					instancePath: instancePath + "/type",
					schemaPath: "#/properties/type/const",
					keyword: "const",
					params: { allowedValue: "runtime-changed" },
					message: "must be equal to constant"
				};
				if (vErrors === null) vErrors = [err16];
				else vErrors.push(err16);
				errors++;
			}
		}
		if (data.next_runtime_id !== void 0) {
			let data5 = data.next_runtime_id;
			if (typeof data5 === "string") {
				if (!pattern6.test(data5)) {
					const err17 = {
						instancePath: instancePath + "/next_runtime_id",
						schemaPath: "#/$defs/uuid4/pattern",
						keyword: "pattern",
						params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])" },
						message: "must match pattern \"^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err17];
					else vErrors.push(err17);
					errors++;
				}
			} else {
				const err18 = {
					instancePath: instancePath + "/next_runtime_id",
					schemaPath: "#/$defs/uuid4/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err18];
				else vErrors.push(err18);
				errors++;
			}
		}
		if (data.next_account_epoch !== void 0) {
			let data6 = data.next_account_epoch;
			if (typeof data6 === "string") {
				if (!pattern7.test(data6)) {
					const err19 = {
						instancePath: instancePath + "/next_account_epoch",
						schemaPath: "#/$defs/u64/pattern",
						keyword: "pattern",
						params: { pattern: "^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])" },
						message: "must match pattern \"^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|18446744073709550[0-9]{3}|18446744073709551[0-5][0-9]{2}|1844674407370955160[0-9]{1}|1844674407370955161[0-4]|18446744073709551615)(?![\\s\\S])\""
					};
					if (vErrors === null) vErrors = [err19];
					else vErrors.push(err19);
					errors++;
				}
			} else {
				const err20 = {
					instancePath: instancePath + "/next_account_epoch",
					schemaPath: "#/$defs/u64/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				if (vErrors === null) vErrors = [err20];
				else vErrors.push(err20);
				errors++;
			}
		}
		if (data.state !== void 0) {
			let data7 = data.state;
			if (!(data7 === "locked" || data7 === "logged-out" || data7 === "account-changed" || data7 === "recovery-required")) {
				const err21 = {
					instancePath: instancePath + "/state",
					schemaPath: "#/properties/state/enum",
					keyword: "enum",
					params: { allowedValues: schema113.properties.state.enum },
					message: "must be equal to one of the allowed values"
				};
				if (vErrors === null) vErrors = [err21];
				else vErrors.push(err21);
				errors++;
			}
		}
	} else {
		const err22 = {
			instancePath,
			schemaPath: "#/type",
			keyword: "type",
			params: { type: "object" },
			message: "must be object"
		};
		if (vErrors === null) vErrors = [err22];
		else vErrors.push(err22);
		errors++;
	}
	validate44.errors = vErrors;
	return errors === 0;
}
validate44.evaluated = {
	"props": true,
	"dynamicProps": false,
	"dynamicItems": false
};
function validate20(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
	let vErrors = null;
	let errors = 0;
	const evaluated0 = validate20.evaluated;
	if (evaluated0.dynamicProps) evaluated0.props = void 0;
	if (evaluated0.dynamicItems) evaluated0.items = void 0;
	const _errs0 = errors;
	let valid0 = false;
	let passing0 = null;
	const _errs1 = errors;
	if (!validate21(data, {
		instancePath,
		parentData,
		parentDataProperty,
		rootData,
		dynamicAnchors
	})) {
		vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
		errors = vErrors.length;
	}
	var _valid0 = _errs1 === errors;
	if (_valid0) {
		valid0 = true;
		passing0 = 0;
		var props0 = true;
	}
	const _errs2 = errors;
	if (!validate23(data, {
		instancePath,
		parentData,
		parentDataProperty,
		rootData,
		dynamicAnchors
	})) {
		vErrors = vErrors === null ? validate23.errors : vErrors.concat(validate23.errors);
		errors = vErrors.length;
	}
	var _valid0 = _errs2 === errors;
	if (_valid0 && valid0) {
		valid0 = false;
		passing0 = [passing0, 1];
	} else {
		if (_valid0) {
			valid0 = true;
			passing0 = 1;
			if (props0 !== true) props0 = true;
		}
		const _errs3 = errors;
		if (!validate25(data, {
			instancePath,
			parentData,
			parentDataProperty,
			rootData,
			dynamicAnchors
		})) {
			vErrors = vErrors === null ? validate25.errors : vErrors.concat(validate25.errors);
			errors = vErrors.length;
		}
		var _valid0 = _errs3 === errors;
		if (_valid0 && valid0) {
			valid0 = false;
			passing0 = [passing0, 2];
		} else {
			if (_valid0) {
				valid0 = true;
				passing0 = 2;
				if (props0 !== true) props0 = true;
			}
			const _errs4 = errors;
			if (!validate29(data, {
				instancePath,
				parentData,
				parentDataProperty,
				rootData,
				dynamicAnchors
			})) {
				vErrors = vErrors === null ? validate29.errors : vErrors.concat(validate29.errors);
				errors = vErrors.length;
			}
			var _valid0 = _errs4 === errors;
			if (_valid0 && valid0) {
				valid0 = false;
				passing0 = [passing0, 3];
			} else {
				if (_valid0) {
					valid0 = true;
					passing0 = 3;
					if (props0 !== true) props0 = true;
				}
				const _errs5 = errors;
				if (!validate32(data, {
					instancePath,
					parentData,
					parentDataProperty,
					rootData,
					dynamicAnchors
				})) {
					vErrors = vErrors === null ? validate32.errors : vErrors.concat(validate32.errors);
					errors = vErrors.length;
				}
				var _valid0 = _errs5 === errors;
				if (_valid0 && valid0) {
					valid0 = false;
					passing0 = [passing0, 4];
				} else {
					if (_valid0) {
						valid0 = true;
						passing0 = 4;
						if (props0 !== true) props0 = true;
					}
					const _errs6 = errors;
					if (!validate35(data, {
						instancePath,
						parentData,
						parentDataProperty,
						rootData,
						dynamicAnchors
					})) {
						vErrors = vErrors === null ? validate35.errors : vErrors.concat(validate35.errors);
						errors = vErrors.length;
					}
					var _valid0 = _errs6 === errors;
					if (_valid0 && valid0) {
						valid0 = false;
						passing0 = [passing0, 5];
					} else {
						if (_valid0) {
							valid0 = true;
							passing0 = 5;
							if (props0 !== true) props0 = true;
						}
						const _errs7 = errors;
						if (!validate38(data, {
							instancePath,
							parentData,
							parentDataProperty,
							rootData,
							dynamicAnchors
						})) {
							vErrors = vErrors === null ? validate38.errors : vErrors.concat(validate38.errors);
							errors = vErrors.length;
						}
						var _valid0 = _errs7 === errors;
						if (_valid0 && valid0) {
							valid0 = false;
							passing0 = [passing0, 6];
						} else {
							if (_valid0) {
								valid0 = true;
								passing0 = 6;
								if (props0 !== true) props0 = true;
							}
							const _errs8 = errors;
							if (!validate41(data, {
								instancePath,
								parentData,
								parentDataProperty,
								rootData,
								dynamicAnchors
							})) {
								vErrors = vErrors === null ? validate41.errors : vErrors.concat(validate41.errors);
								errors = vErrors.length;
							}
							var _valid0 = _errs8 === errors;
							if (_valid0 && valid0) {
								valid0 = false;
								passing0 = [passing0, 7];
							} else {
								if (_valid0) {
									valid0 = true;
									passing0 = 7;
									if (props0 !== true) props0 = true;
								}
								const _errs9 = errors;
								if (!validate44(data, {
									instancePath,
									parentData,
									parentDataProperty,
									rootData,
									dynamicAnchors
								})) {
									vErrors = vErrors === null ? validate44.errors : vErrors.concat(validate44.errors);
									errors = vErrors.length;
								}
								var _valid0 = _errs9 === errors;
								if (_valid0 && valid0) {
									valid0 = false;
									passing0 = [passing0, 8];
								} else if (_valid0) {
									valid0 = true;
									passing0 = 8;
									if (props0 !== true) props0 = true;
								}
							}
						}
					}
				}
			}
		}
	}
	if (!valid0) {
		const err0 = {
			instancePath,
			schemaPath: "#/oneOf",
			keyword: "oneOf",
			params: { passingSchemas: passing0 },
			message: "must match exactly one schema in oneOf"
		};
		if (vErrors === null) vErrors = [err0];
		else vErrors.push(err0);
		errors++;
	} else {
		errors = _errs0;
		if (vErrors !== null) {
			if (_errs0) vErrors.length = _errs0;
			else vErrors = null;
		}
	}
	validate20.errors = vErrors;
	evaluated0.props = props0;
	return errors === 0;
}
validate20.evaluated = {
	"dynamicProps": true,
	"dynamicItems": false
};
// shared/generated/protocol.ts
var METHODS = [
	"session.status",
	"account.login",
	"account.enroll",
	"account.recover",
	"account.unlock",
	"account.lock",
	"account.logout",
	"conversation.list",
	"message.read",
	"draft.save",
	"message.send",
	"operation.query",
	"operation.cancel",
	"attachment.import",
	"attachment.open",
	"attachment.export"
];
var ERROR_CODES = [
	"V24_ADMISSION_BINDING",
	"V24_ADMISSION_COMPONENT_INCOMPLETE",
	"V24_ADMISSION_DENIED",
	"V24_ADMISSION_STALE",
	"V24_AUTH_CEREMONY_SCOPE",
	"V24_AUTH_ENROLLMENT_SCOPE",
	"V24_AUTH_FACTOR_INVALID",
	"V24_AUTH_FACTOR_REUSED",
	"V24_AUTH_FACTOR_UNSUPPORTED",
	"V24_AUTH_OPERATION_BINDING",
	"V24_AUTH_OPERATION_EXPIRED",
	"V24_AUTH_OPERATION_USED",
	"V24_AUTH_PROFILE_UNSUPPORTED",
	"V24_BUILD_CLEARTEXT_FORBIDDEN",
	"V24_BUILD_DIGEST_MISMATCH",
	"V24_BUILD_ENVIRONMENT_COLLISION",
	"V24_BUILD_FEATURE_FORBIDDEN",
	"V24_BUILD_FORBIDDEN_CODE",
	"V24_BUILD_FORBIDDEN_INPUT",
	"V24_BUILD_MANIFEST_INVALID",
	"V24_BUILD_PATH_INVALID",
	"V24_BUILD_RESOURCE_LIMIT",
	"V24_BUILD_SYMLINK_FORBIDDEN",
	"V24_BUILD_TRUST_BUNDLE_INVALID",
	"V24_BUILD_UNDECLARED_ARTIFACT",
	"V24_PRIVACY_CAPTURE_UNSUPPORTED",
	"V24_PRIVACY_CONSENT_REQUIRED",
	"V24_PRIVACY_INPUT_INVALID",
	"V24_PRIVACY_LOG_FIELD",
	"V24_PRIVACY_OUTPUT_REQUIRES_EXPORT",
	"V24_PRIVACY_PROTOCOL_UNAVAILABLE",
	"V24_PRIVACY_RATE_LIMIT",
	"V24_PRIVACY_REPLAY",
	"V24_PRIVACY_SECRET_SURFACE",
	"V24_READER_BUDGET",
	"V24_READER_CAPABILITY_REVOKED",
	"V24_READER_UNQUALIFIED",
	"V24_ROLLBACK_AUTH_REQUIRED",
	"V24_ROLLBACK_BATCH_LIMIT",
	"V24_ROLLBACK_BUSY",
	"V24_ROLLBACK_CAPACITY",
	"V24_ROLLBACK_CONFLICT",
	"V24_ROLLBACK_DURABILITY_UNAVAILABLE",
	"V24_ROLLBACK_IDEMPOTENCY_CONFLICT",
	"V24_ROLLBACK_LOCAL_GATE_UNCERTAIN",
	"V24_ROLLBACK_PREFLIGHT_REQUIRED",
	"V24_ROLLBACK_RECEIPT_INVALID",
	"V24_ROLLBACK_REPLY_LOST",
	"V24_ROLLBACK_RESULT_UNAVAILABLE",
	"V24_ROLLBACK_ROUTING_REJECTED",
	"V24_ROLLBACK_SCHEMA_INVALID",
	"V24_ROLLBACK_SEQUENCE_EXHAUSTED",
	"V24_SESSION_AUTHORITY_UNAVAILABLE",
	"V24_SESSION_CHALLENGE_INVALID",
	"V24_SESSION_CREDENTIAL_INVALID",
	"V24_SESSION_EXPIRED",
	"V24_SESSION_LIMIT",
	"V24_SESSION_POP_INVALID",
	"V24_SESSION_POP_REPLAY",
	"V24_SESSION_RUNTIME_CLOSED",
	"V24_SESSION_STREAM_BINDING",
	"V24_STORAGE_ENGINE_UNQUALIFIED",
	"V24_STORAGE_MIGRATION_REQUIRED",
	"V24_STORAGE_OBJECT_AUTH_FAILED",
	"V24_STORAGE_OBJECT_FORMAT_INVALID",
	"V24_STORAGE_OBJECT_LIMIT",
	"V24_STORAGE_OWNERSHIP_UNAVAILABLE",
	"V24_STORAGE_PRAGMA_MISMATCH",
	"V24_STORAGE_RNG_UNAVAILABLE",
	"V24_STORAGE_WAL_FIX_REQUIRED",
	"V24_TLS_CA_UNTRUSTED",
	"V24_TLS_CERTIFICATE_REJECTED",
	"V24_TLS_CLEARTEXT_FORBIDDEN",
	"V24_TLS_CREDENTIAL_SCOPE",
	"V24_TLS_ENDPOINT_INVALID",
	"V24_TLS_INVALID_INPUT",
	"V24_TLS_LOOPBACK_SCOPE",
	"V24_TLS_OFFICIAL_PIN_MISMATCH",
	"V24_TLS_REDIRECT_FORBIDDEN",
	"V24_TLS_ROOT_BUNDLE_MISMATCH",
	"V24_TLS_SPKI_MISMATCH",
	"V24_TLS_TIME_UNAVAILABLE",
	"V24_TLS_UPDATE_TRUST_SCOPE",
	"V24_TLS_USER_CA_FORBIDDEN",
	"V24_UPDATE_CHANNEL_INVALID",
	"V24_UPDATE_DISTRIBUTION_UNVERIFIED",
	"V24_UPDATE_FRESHNESS_BINDING",
	"V24_UPDATE_FRESHNESS_UNAVAILABLE",
	"V24_UPDATE_GOVERNANCE_INVALID",
	"V24_UPDATE_GOVERNANCE_UNQUALIFIED",
	"V24_UPDATE_PLAY_CHANNEL_REQUIRED",
	"V24_UPDATE_POLICY_INVALID",
	"V24_UPDATE_POLICY_ROLLBACK",
	"V24_UPDATE_POLICY_SCOPE",
	"V24_UPDATE_POLICY_STALE",
	"V24_UPDATE_POLICY_UNAUTHENTICATED",
	"V24_UPDATE_POLICY_VERSION_CONFLICT",
	"V24_UPDATE_REQUIRED_ROLE_MISSING",
	"V24_UPDATE_RUNTIME_UNQUALIFIED",
	"V24_UPDATE_SCOPE_BLOCKED",
	"V24_UPDATE_STORE_CHANNEL_REQUIRED",
	"V24_UPDATE_TIME_UNAVAILABLE",
	"V25_STATE_CODEC_UNSUPPORTED",
	"V25_SERVICE_RECOVERY_REQUIRED",
	"V25_IPC_SCHEMA_INVALID",
	"V25_IPC_LIMIT",
	"EC_INVALID_REQUEST",
	"EC_LOGIN_CAPACITY_UNAVAILABLE",
	"EC_LOGIN_RATE_LIMITED",
	"EC_LOGIN_RESTART_REQUIRED",
	"EC_MIHR_REMOTE_BINDING_PIN_MISMATCH",
	"EC_MNEMONIC_VERIFICATION_FAILED",
	"EC_RATCHET_STATE_PERSISTENCE_FAILED",
	"PV_FORMAT_INVALID",
	"PV_BUDGET_EXCEEDED",
	"PV_ASSET_MISMATCH",
	"PV_KEY_TYPE_INVALID",
	"PV_TRUST_UNAVAILABLE",
	"PV_TIME_UNAVAILABLE",
	"PV_TIME_INVALID",
	"PV_INTERNAL_RESOURCE_FAILURE",
	"PV_CANCELLED",
	"PV_AUTHORITY_CHANGED",
	"PV_SELECTION_AMBIGUOUS",
	"PV_HISTORY_HASH_MISMATCH",
	"PV_HISTORY_CYCLE",
	"PV_HISTORY_RECORD_UNTRUSTED",
	"PV_GENERATION_UNQUALIFIED"
];
// shared/ecipc-client/codec.ts
var LIMITS = Object.freeze({
	clientFrame: 65536,
	coreFrame: 262144,
	depth: 16,
	draftBytes: 8192,
	outstanding: 32,
	requestQueue: 2097152,
	responseQueue: 1048576,
	streams: 4,
	streamBlock: 65536,
	streamWindow: 4,
	streamBytes: 1048576
});
var EcipcError = class extends Error {
	code;
	retryClass;
	terminal;
	constructor(code, message = code, terminal = false, retryClass = "none") {
		super(message);
		this.name = "EcipcError";
		this.code = code;
		this.terminal = terminal;
		this.retryClass = retryClass;
	}
};
var invalid = (message) => {
	throw new EcipcError("V25_IPC_SCHEMA_INVALID", message, true);
};
var encoder = new TextEncoder();
var decoder = new TextDecoder("utf-8", {
	fatal: true,
	ignoreBOM: true
});
var errorCodes = new Set(ERROR_CODES);
function strictUtf8(text) {
	for (let i = 0; i < text.length; i++) {
		const code = text.charCodeAt(i);
		if (code >= 55296 && code <= 56319) {
			const next = text.charCodeAt(++i);
			if (!(next >= 56320 && next <= 57343)) invalid("Unpaired high surrogate");
		} else if (code >= 56320 && code <= 57343) invalid("Unpaired low surrogate");
	}
	return encoder.encode(text);
}
function assertDraft(text) {
	const bytes = strictUtf8(text).length;
	if (bytes > LIMITS.draftBytes || Array.from(text).length > LIMITS.draftBytes) throw new EcipcError("V25_IPC_LIMIT", "Draft exceeds 8,192 UTF-8 bytes or Unicode scalars; text was not truncated and no request ID was consumed.");
	return bytes;
}
/** RFC 8785 serialization uses ECMAScript number serialization and UTF-16 key sorting. */
function canonicalize(value, depth = 0) {
	if (depth > LIMITS.depth) invalid("Maximum JSON nesting depth exceeded");
	if (value === null) return "null";
	if (typeof value === "string") {
		strictUtf8(value);
		return JSON.stringify(value);
	}
	if (typeof value === "number") {
		if (!Number.isFinite(value)) invalid("Non-finite number");
		return JSON.stringify(value);
	}
	if (typeof value === "boolean") return value ? "true" : "false";
	if (Array.isArray(value)) return `[${value.map((item) => canonicalize(item, depth + 1)).join(",")}]`;
	if (typeof value === "object" && value !== null) {
		const proto = Object.getPrototypeOf(value);
		if (proto !== Object.prototype && proto !== null) invalid("Only plain JSON objects are supported");
		const object = value;
		return `{${Object.keys(object).sort().map((key) => {
			strictUtf8(key);
			return `${JSON.stringify(key)}:${canonicalize(object[key], depth + 1)}`;
		}).join(",")}}`;
	}
	return invalid("Unsupported JSON value");
}
function preparseDepth(text) {
	let inString = false;
	let escaped = false;
	let depth = 0;
	for (const char of text) if (inString) {
		if (escaped) escaped = false;
		else if (char === "\\") escaped = true;
		else if (char === "\"") inString = false;
	} else if (char === "\"") inString = true;
	else if (char === "{" || char === "[") {
		if (++depth > LIMITS.depth) invalid("Maximum JSON nesting depth exceeded before parse");
	} else if (char === "}" || char === "]") {
		if (--depth < 0) invalid("Unbalanced JSON");
	}
}
function assertFrame(value) {
	if (!validate_frame_default(value)) invalid(`Closed ECIPC/1 shape rejected: ${validate_frame_default.errors?.[0]?.keyword ?? "schema"}`);
	const checked = value;
	if (checked.type === "error" && !errorCodes.has(checked.errcode)) invalid("Error name is not in the central registry");
}
function assertDirection(value, direction) {
	if (typeof value !== "object" || value === null || !("type" in value)) invalid("Frame must be an object with a type");
	const kind = value.type;
	if (typeof kind !== "string" || !(direction === "client-to-core" ? [
		"hello",
		"request",
		"stream-ack"
	] : [
		"hello-result",
		"result",
		"error",
		"stream-data",
		"stream-end",
		"runtime-changed"
	]).includes(kind)) invalid("Frame direction rejected");
}
function encodeFrame(value, direction, validate = true) {
	if (validate) assertFrame(value);
	assertDirection(value, direction);
	const payload = strictUtf8(canonicalize(value));
	const maximum = direction === "client-to-core" ? LIMITS.clientFrame : LIMITS.coreFrame;
	if (!payload.length || payload.length + 4 > maximum) invalid("Complete frame byte limit exceeded");
	const framed = new Uint8Array(payload.length + 4);
	new DataView(framed.buffer).setUint32(0, payload.length, false);
	framed.set(payload, 4);
	return framed;
}
function decodeFrame(bytes, direction, validate = true) {
	const maximum = direction === "client-to-core" ? LIMITS.clientFrame : LIMITS.coreFrame;
	if (bytes.length < 5 || bytes.length > maximum) invalid("Invalid frame length");
	const declared = new DataView(bytes.buffer, bytes.byteOffset, 4).getUint32(0, false);
	if (declared === 0 || declared + 4 !== bytes.length || declared + 4 > maximum) invalid("Length prefix mismatch");
	let text;
	try {
		text = decoder.decode(bytes.subarray(4));
	} catch {
		return invalid("Invalid UTF-8");
	}
	if (text.charCodeAt(0) === 65279) invalid("BOM rejected");
	preparseDepth(text);
	let value;
	try {
		value = JSON.parse(text);
	} catch {
		return invalid("Invalid JSON");
	}
	if (canonicalize(value) !== text) invalid("Noncanonical JSON/JCS, duplicate keys or trailing data rejected");
	assertDirection(value, direction);
	if (validate) assertFrame(value);
	return value;
}
/** Bounded incremental framed parser. The declared size is checked before payload allocation. */
var FrameDecoder = class {
	direction;
	validate;
	buffer = /* @__PURE__ */ new Uint8Array(0);
	constructor(direction, validate = true) {
		this.direction = direction;
		this.validate = validate;
	}
	reset() {
		this.buffer.fill(0);
		this.buffer = /* @__PURE__ */ new Uint8Array(0);
	}
	feed(chunk) {
		if (chunk.length + this.buffer.length > LIMITS.responseQueue) invalid("Input queue byte budget exceeded");
		const combined = new Uint8Array(this.buffer.length + chunk.length);
		combined.set(this.buffer);
		combined.set(chunk, this.buffer.length);
		const frames = [];
		let offset = 0;
		while (combined.length - offset >= 4) {
			const length = new DataView(combined.buffer, combined.byteOffset + offset, 4).getUint32(0, false);
			const maximum = this.direction === "client-to-core" ? LIMITS.clientFrame : LIMITS.coreFrame;
			if (length === 0 || length + 4 > maximum) invalid("Declared frame length rejected before payload parsing");
			if (combined.length - offset < length + 4) break;
			frames.push(decodeFrame(combined.subarray(offset, offset + length + 4), this.direction, this.validate));
			offset += length + 4;
		}
		this.buffer = combined.slice(offset);
		return frames;
	}
};
function encodeBase64Url(bytes) {
	let binary = "";
	for (let offset = 0; offset < bytes.length; offset += 8192) binary += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
	return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function decodeBase64Url(text, expected) {
	if (!/^[A-Za-z0-9_-]+$/.test(text) || expected < 1 || expected > LIMITS.streamBlock) invalid("Invalid stream block");
	let binary;
	try {
		binary = atob(text.replace(/-/g, "+").replace(/_/g, "/"));
	} catch {
		return invalid("Invalid Base64URL");
	}
	const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
	if (bytes.length !== expected || encodeBase64Url(bytes) !== text) invalid("Noncanonical Base64URL or decoded length mismatch");
	return bytes;
}
// adapters/testing/mock-core/index.ts
var DEMO_HANDLES = Object.freeze({
	account: "a0".repeat(32),
	device: "d0".repeat(32),
	conversations: {
		sovereign: "a1".repeat(32),
		encrypted: "a2".repeat(32),
		public: "a3".repeat(32)
	},
	messages: {
		welcome: "b1".repeat(32),
		brief: "b2".repeat(32),
		attachment: "b3".repeat(32)
	},
	attachment: "c1".repeat(32)
});
var DEMO_TEXT = "ECCP V8.0 · Quiet Exchange\n\nThis is a synthetic, inert-text preview. No real keys, cryptography or user files are used.\n\nA source receipt binds bytes and a signing identity. It does not establish that a claim is true.\n";
/** Explicit in-memory mock owner store. Share it across contract channels to test idempotency on reconnect. */
var MockCoreStore = class {
	drafts = /* @__PURE__ */ new Map();
	operations = /* @__PURE__ */ new Map();
	operationIds = /* @__PURE__ */ new Map();
	handleCounter = 100n;
};
/** Contract demonstration only. This adapter contains synthetic data and NO cryptography. */
var MockCoreAdapter = class {
	store;
	qualification = "mock-contract";
	faults = {
		offline: false,
		locked: false,
		delayMs: 24,
		holdResponses: false,
		sendPending: false,
		tlsFailure: false,
		policyStale: false,
		updateBlocked: false,
		recoveryFrozen: false,
		rwcBacklog: false
	};
	context = {
		v: "ECIPC/1",
		ipc_session_id: "e1".repeat(32),
		runtime_id: "00000000-0000-4000-8000-000000000001",
		account_epoch: "1"
	};
	decoder = new FrameDecoder("client-to-core", false);
	listeners = /* @__PURE__ */ new Set();
	closeListeners = /* @__PURE__ */ new Set();
	nextRequest = 1n;
	handshake = false;
	closed = false;
	metadataOnly = false;
	bootstrap = false;
	uuidCounter = 100n;
	outstanding = /* @__PURE__ */ new Map();
	held = [];
	timers = /* @__PURE__ */ new Set();
	drafts;
	operations;
	operationIds;
	loginHandles = /* @__PURE__ */ new Map();
	streams = /* @__PURE__ */ new Map();
	queuedResponseBytes = 0;
	sendAttempts = 0;
	previewText = DEMO_TEXT;
	emptyFixture = false;
	testConversations = null;
	admissionGeneration = 0;
	testAccountId = "alex";
	testAccounts = /* @__PURE__ */ new Map();
	retiredConversations = /* @__PURE__ */ new Set();
	constructor(store = new MockCoreStore()) {
		this.store = store;
		this.drafts = store.drafts;
		this.operations = store.operations;
		this.operationIds = store.operationIds;
	}
	createHandshakeNonce() {
		return "de".repeat(32);
	}
	subscribe(onBytes, onClose) {
		this.listeners.add(onBytes);
		if (onClose) this.closeListeners.add(onClose);
		return () => {
			this.listeners.delete(onBytes);
			if (onClose) this.closeListeners.delete(onClose);
		};
	}
	get snapshot() {
		return {
			closed: this.closed,
			nextRequestId: this.nextRequest.toString(),
			outstanding: this.outstanding.size,
			queuedResponseBytes: this.queuedResponseBytes,
			drafts: this.drafts.size,
			operations: this.operations.size,
			sendAttempts: this.sendAttempts,
			bootstrap: this.bootstrap,
			streams: this.streams.size,
			accountEpoch: this.context.account_epoch
		};
	}
	setFaults(faults) {
		Object.assign(this.faults, faults);
	}
	/** Explicit test-fixture selection, never a production conversation mutation. */
	setEmptyFixture(empty) {
		this.emptyFixture = empty;
	}
	/** Test Owner admission change. No new ECIPC method or real membership authority. */
	retireTestConversation(handle) {
		this.retiredConversations.add(handle);
		for (const [id, draft] of this.drafts) if (draft.conversation === handle) this.drafts.delete(id);
	}
	/** Account-local synthetic Core state survives switching; never shared across account authority. */
	switchTestAccount(accountId) {
		this.testAccounts.set(this.testAccountId, {
			drafts: new Map(this.drafts),
			operations: new Map(this.operations),
			operationIds: new Map(this.operationIds)
		});
		this.drafts.clear();
		this.operations.clear();
		this.operationIds.clear();
		const restored = this.testAccounts.get(accountId);
		if (restored) {
			for (const [k, v] of restored.drafts) this.drafts.set(k, v);
			for (const [k, v] of restored.operations) this.operations.set(k, v);
			for (const [k, v] of restored.operationIds) this.operationIds.set(k, v);
		}
		this.testAccountId = accountId;
	}
	/** Isolated fixture authority, admitted before frozen ECIPC calls. No production RPC is added. */
	setTestConversations(records, reset = false) {
		this.admissionGeneration++;
		this.testConversations = new Map(records.map((record) => [record.handle, { ...record }]));
		for (const [id, draft] of this.drafts) if (reset || !this.testConversations.has(draft.conversation)) this.drafts.delete(id);
		for (const [id, operation] of this.operations) if (reset || operation.conversation && !this.testConversations.has(operation.conversation)) {
			this.operations.delete(id);
			this.operationIds.delete(operation.clientId);
		}
		for (const handle of this.testConversations.keys()) this.retiredConversations.delete(handle);
	}
	conversationAllowed(handle, write = false) {
		if (this.retiredConversations.has(handle) || this.emptyFixture) return false;
		if (this.testConversations) {
			const record = this.testConversations.get(handle);
			return !!record && (!write || record.canSend);
		}
		return Object.values(DEMO_HANDLES.conversations).includes(handle);
	}
	flushHeld() {
		this.faults.holdResponses = false;
		for (const release of this.held.splice(0)) release();
	}
	settleOperations() {
		for (const op of this.operations.values()) if (op.state === "pending" || op.state === "unknown") op.state = "committed";
		this.faults.sendPending = false;
	}
	listDrafts() {
		return [...this.drafts.values()].filter((d) => !d.submitted).map((d) => ({ ...d }));
	}
	operationSnapshot() {
		return [...this.operations.values()].map((op) => ({ ...op }));
	}
	/** Test-only inert text fixture; never an upload or filesystem API. */
	setPreviewText(text) {
		if (strictUtf8(text).length > LIMITS.streamBytes) throw new EcipcError("V25_IPC_LIMIT");
		this.previewText = text;
	}
	handle() {
		return (++this.store.handleCounter).toString(16).padStart(64, "0");
	}
	uuid() {
		return `00000000-0000-4000-8000-${(++this.uuidCounter).toString(16).padStart(12, "0")}`;
	}
	send(bytes) {
		if (this.closed) throw new EcipcError("V25_IPC_SCHEMA_INVALID", "Mock channel is closed", true);
		try {
			for (const frame of this.decoder.feed(bytes)) this.accept(frame, encodeFrame(frame, "client-to-core", false).length);
		} catch (error) {
			this.terminate(error instanceof Error ? error.message : String(error));
		}
	}
	accept(frame, byteLength) {
		if (frame.type === "hello") {
			assertFrame(frame);
			if (this.handshake) throw new EcipcError("V25_IPC_SCHEMA_INVALID", "Repeated handshake", true);
			this.handshake = true;
			this.metadataOnly = frame.mode === "metadata-only";
			this.emit({
				...this.context,
				type: "hello-result",
				nonce: frame.nonce,
				mode: frame.mode
			});
			return;
		}
		if (!this.handshake || !("ipc_session_id" in frame) || frame.v !== "ECIPC/1" || frame.ipc_session_id !== this.context.ipc_session_id || frame.runtime_id !== this.context.runtime_id || frame.account_epoch !== this.context.account_epoch) throw new EcipcError("V25_IPC_SCHEMA_INVALID", "Channel binding mismatch", true);
		if (frame.type === "stream-ack") {
			assertFrame(frame);
			this.acknowledge(frame);
			return;
		}
		if (frame.type !== "request") throw new EcipcError("V25_IPC_SCHEMA_INVALID", "Wrong client direction", true);
		if (Object.keys(frame).sort().join(",") !== [
			"v",
			"ipc_session_id",
			"runtime_id",
			"account_epoch",
			"type",
			"request_id",
			"method",
			"params"
		].sort().join(",") || !METHODS.includes(frame.method) || !/^[1-9][0-9]{0,19}$/.test(frame.request_id) || BigInt(frame.request_id) !== this.nextRequest || this.nextRequest > 18446744073709551615n) throw new EcipcError("V25_IPC_SCHEMA_INVALID", "Invalid envelope or request ID sequence", true);
		this.nextRequest++;
		if (frame.method === "draft.save" && typeof frame.params === "object" && frame.params !== null && typeof frame.params.text === "string") {
			assertFrame({
				...frame,
				params: {
					...frame.params,
					text: ""
				}
			});
			if (strictUtf8(frame.params.text).length > LIMITS.draftBytes || Array.from(frame.params.text).length > LIMITS.draftBytes) {
				this.error(frame, "V25_IPC_LIMIT");
				return;
			}
		} else assertFrame(frame);
		const queuedBytes = [...this.outstanding.values()].reduce((n, size) => n + size, 0);
		if (this.outstanding.size >= LIMITS.outstanding || queuedBytes + byteLength > LIMITS.requestQueue) {
			this.error(frame, "V25_IPC_LIMIT");
			return;
		}
		this.outstanding.set(frame.request_id, byteLength);
		const guarded = this.guard(frame.method);
		if (guarded) {
			this.outstanding.delete(frame.request_id);
			this.error(frame, guarded);
			return;
		}
		try {
			this.execute(frame);
		} catch (error) {
			this.outstanding.delete(frame.request_id);
			if (error instanceof EcipcError && !error.terminal) this.error(frame, error.code, error.retryClass);
			else throw error;
		}
	}
	guard(method) {
		if ([
			"session.status",
			"account.lock",
			"account.logout"
		].includes(method)) return null;
		if (this.faults.tlsFailure && [
			"account.login",
			"account.enroll",
			"account.recover",
			"message.send"
		].includes(method)) return "V24_TLS_CERTIFICATE_REJECTED";
		if (this.faults.updateBlocked && [
			"account.login",
			"account.enroll",
			"message.send"
		].includes(method)) return "V24_UPDATE_SCOPE_BLOCKED";
		if (this.faults.policyStale && [
			"account.login",
			"account.enroll",
			"message.send"
		].includes(method)) return "V24_UPDATE_POLICY_STALE";
		if ([
			"account.login",
			"account.enroll",
			"account.recover",
			"account.unlock"
		].includes(method)) return null;
		if (this.faults.locked) return "V24_ADMISSION_DENIED";
		if (this.bootstrap) return "V24_AUTH_ENROLLMENT_SCOPE";
		if (this.metadataOnly && ["message.read", "attachment.open"].includes(method)) return "V24_PRIVACY_OUTPUT_REQUIRES_EXPORT";
		if (method === "message.send") {
			if (this.faults.offline) return "V24_ROLLBACK_PREFLIGHT_REQUIRED";
			if (this.faults.recoveryFrozen) return "V25_SERVICE_RECOVERY_REQUIRED";
			if (this.faults.rwcBacklog) return "V24_ROLLBACK_CAPACITY";
		}
		return null;
	}
	execute(request) {
		switch (request.method) {
			case "session.status":
				this.result(request, {
					state: this.faults.locked ? "locked" : this.faults.offline ? "unlocked-offline" : "unlocked-online",
					account_handle: DEMO_HANDLES.account,
					capabilities: this.faults.locked ? ["login"] : this.bootstrap ? ["login"] : [
						"login",
						"local-read",
						"draft-save",
						"send",
						"preview-text",
						"export"
					],
					final_authorization: false
				});
				break;
			case "account.login": {
				const login_handle = this.handle();
				const expires = Date.now() + 3e5;
				this.loginHandles.set(login_handle, {
					expires,
					intent: request.params.intent
				});
				this.bootstrap = request.params.intent === "new-device";
				this.result(request, {
					login_handle,
					state: this.bootstrap ? "enrollment-required" : "session-ready",
					expires_at_ms: expires
				});
				break;
			}
			case "account.enroll": {
				const login = this.loginHandles.get(request.params.login_handle);
				if (!login || Date.now() > login.expires) throw new EcipcError("EC_LOGIN_RESTART_REQUIRED");
				this.bootstrap = false;
				this.result(request, {
					state: "device-registered",
					device_handle: DEMO_HANDLES.device
				});
				break;
			}
			case "account.recover":
				this.result(request, {
					state: "recovery-completed",
					account_handle: DEMO_HANDLES.account
				});
				break;
			case "account.unlock":
				this.faults.locked = false;
				this.result(request, {
					state: "unlocked",
					account_handle: DEMO_HANDLES.account
				});
				break;
			case "account.lock":
				this.faults.locked = true;
				this.result(request, { state: "locked" }, () => this.changeEpoch("locked"));
				break;
			case "account.logout":
				this.faults.locked = true;
				this.bootstrap = false;
				this.result(request, { state: "logged-out" }, () => this.changeEpoch("logged-out"));
				break;
			case "conversation.list": {
				const items = (this.emptyFixture ? [] : this.testConversations ? [...this.testConversations.values()].map((c) => ({
					conversation_handle: c.handle,
					label: c.label,
					last_message_at_ms: c.lastMessageAt
				})) : [
					{
						conversation_handle: DEMO_HANDLES.conversations.sovereign,
						label: "Maya Chen",
						last_message_at_ms: 1797e9
					},
					{
						conversation_handle: DEMO_HANDLES.conversations.encrypted,
						label: "Product & design",
						last_message_at_ms: 1797e9
					},
					{
						conversation_handle: DEMO_HANDLES.conversations.public,
						label: "Community lounge",
						last_message_at_ms: 1797e9
					}
				]).filter((item) => !this.retiredConversations.has(item.conversation_handle));
				const start = request.params.cursor ? Number(request.params.cursor) : 0;
				if (!Number.isInteger(start) || start < 0 || start > items.length) throw new EcipcError("EC_INVALID_REQUEST");
				const end = Math.min(start + request.params.limit, items.length);
				this.result(request, {
					items: items.slice(start, end),
					next_cursor: end < items.length ? String(end) : null
				});
				break;
			}
			case "message.read": {
				if (!this.conversationAllowed(request.params.conversation_handle) || !Object.values(DEMO_HANDLES.messages).includes(request.params.message_handle)) throw new EcipcError("V24_ADMISSION_BINDING");
				const text = this.testConversations?.get(request.params.conversation_handle)?.text ?? (request.params.message_handle === DEMO_HANDLES.messages.welcome ? "A quiet place for important conversations. Every state tells you exactly what we know." : request.params.message_handle === DEMO_HANDLES.messages.brief ? "The design brief is ready. The attachment remains encrypted until its owner authorizes a preview." : "ECCP V8.0 · Quiet Exchange\n\nThis is a synthetic, inert-text preview. No real keys, cryptography or user files are used.\n\nA source receipt binds bytes and a signing identity. It does not establish that a claim is true.\n");
				this.startStream(request, text);
				break;
			}
			case "draft.save": {
				if (!this.conversationAllowed(request.params.conversation_handle, true)) throw new EcipcError("V24_ADMISSION_BINDING");
				const existing = request.params.draft_handle ? this.drafts.get(request.params.draft_handle) : void 0;
				if (request.params.draft_handle && (!existing || existing.conversation !== request.params.conversation_handle || existing.revision !== request.params.expected_revision)) throw new EcipcError("V24_ADMISSION_STALE");
				const handle = existing?.handle ?? this.handle();
				const revision = (existing ? BigInt(existing.revision) + 1n : 1n).toString();
				this.drafts.set(handle, {
					handle,
					conversation: request.params.conversation_handle,
					revision,
					text: request.params.text
				});
				this.result(request, {
					draft_handle: handle,
					revision
				});
				break;
			}
			case "message.send": {
				this.sendAttempts++;
				const intent = canonicalize({
					method: request.method,
					draft_handle: request.params.draft_handle,
					draft_revision: request.params.draft_revision
				});
				const oldHandle = this.operationIds.get(request.params.client_operation_id);
				const existing = oldHandle ? this.operations.get(oldHandle) : void 0;
				if (existing) {
					if (existing.intent !== intent) throw new EcipcError("V24_ROLLBACK_IDEMPOTENCY_CONFLICT");
					this.result(request, {
						operation_handle: existing.handle,
						state: existing.state,
						delivery_state: "not-asserted"
					});
					break;
				}
				const draft = this.drafts.get(request.params.draft_handle);
				if (!draft || draft.revision !== request.params.draft_revision) throw new EcipcError("V24_ADMISSION_STALE");
				if (!this.conversationAllowed(draft.conversation, true)) throw new EcipcError("V24_ADMISSION_DENIED");
				const operation = this.operation(request.params.client_operation_id, intent);
				operation.conversation = draft.conversation;
				draft.submitted = true;
				this.result(request, {
					operation_handle: operation.handle,
					state: operation.state,
					delivery_state: "not-asserted"
				});
				break;
			}
			case "operation.query":
			case "operation.cancel": {
				const operation = this.operations.get(request.params.operation_handle);
				if (!operation) throw new EcipcError("V24_ADMISSION_BINDING");
				if (request.method === "operation.cancel" && operation.state === "pending") operation.state = "abandoned";
				this.result(request, {
					operation_handle: operation.handle,
					state: operation.state,
					delivery_state: "not-asserted"
				});
				break;
			}
			case "attachment.import": {
				if (!this.conversationAllowed(request.params.conversation_handle, true)) throw new EcipcError("V24_ADMISSION_DENIED");
				const operation = this.operation(request.params.client_operation_id, canonicalize({
					method: request.method,
					conversation_handle: request.params.conversation_handle
				}));
				this.result(request, {
					operation_handle: operation.handle,
					attachment_handle: DEMO_HANDLES.attachment,
					bytes: String(strictUtf8(DEMO_TEXT).length)
				});
				break;
			}
			case "attachment.open":
				if (request.params.attachment_handle !== DEMO_HANDLES.attachment) throw new EcipcError("V24_ADMISSION_BINDING");
				this.startStream(request, this.previewText);
				break;
			case "attachment.export": {
				if (request.params.attachment_handle !== DEMO_HANDLES.attachment) throw new EcipcError("V24_ADMISSION_BINDING");
				const operation = this.operation(request.params.client_operation_id, canonicalize({
					method: request.method,
					attachment_handle: request.params.attachment_handle
				}));
				this.result(request, {
					operation_handle: operation.handle,
					state: "exported",
					receipt_handle: "c2".repeat(32)
				});
				break;
			}
		}
	}
	operation(clientId, intent) {
		const oldHandle = this.operationIds.get(clientId);
		const existing = oldHandle ? this.operations.get(oldHandle) : void 0;
		if (existing) {
			if (existing.intent !== intent) throw new EcipcError("V24_ROLLBACK_IDEMPOTENCY_CONFLICT");
			return existing;
		}
		const op = {
			handle: this.handle(),
			clientId,
			intent,
			state: this.faults.sendPending ? "pending" : "committed"
		};
		this.operations.set(op.handle, op);
		this.operationIds.set(clientId, op.handle);
		return op;
	}
	result(request, result, after) {
		const admissionGeneration = this.admissionGeneration;
		const bytes = encodeFrame({
			...this.context,
			type: "result",
			request_id: request.request_id,
			method: request.method,
			result
		}, "core-to-client");
		if (this.queuedResponseBytes + bytes.length > LIMITS.responseQueue) throw new EcipcError("V25_IPC_LIMIT", "Mock response buffer full");
		this.queuedResponseBytes += bytes.length;
		const release = () => {
			this.queuedResponseBytes -= bytes.length;
			if (this.closed || request.account_epoch !== this.context.account_epoch || request.runtime_id !== this.context.runtime_id) {
				this.outstanding.delete(request.request_id);
				return;
			}
			this.outstanding.delete(request.request_id);
			if (admissionGeneration !== this.admissionGeneration) {
				for (const [id, stream] of this.streams) if (stream.request.request_id === request.request_id) {
					stream.data.fill(0);
					this.streams.delete(id);
				}
				this.error(request, "V24_ADMISSION_BINDING");
				return;
			}
			for (const listener of this.listeners) listener(bytes.slice());
			after?.();
		};
		if (this.faults.holdResponses) this.held.push(release);
		else if (this.faults.delayMs > 0) {
			const timer = setTimeout(() => {
				this.timers.delete(timer);
				release();
			}, this.faults.delayMs);
			this.timers.add(timer);
		} else release();
	}
	error(request, code, retryClass = "none") {
		this.emit({
			...this.context,
			type: "error",
			request_id: request.request_id,
			errcode: code,
			retry_class: retryClass
		});
	}
	emit(frame) {
		const bytes = encodeFrame(frame, "core-to-client");
		for (const listener of this.listeners) listener(bytes.slice());
	}
	startStream(request, text) {
		if (this.streams.size >= LIMITS.streams) throw new EcipcError("V25_IPC_LIMIT");
		const data = strictUtf8(text);
		const id = this.uuid();
		const stream = {
			id,
			request,
			data,
			offset: 0,
			sequence: 0n,
			acknowledged: -1n,
			window: 1,
			sentUnacked: 0
		};
		this.streams.set(id, stream);
		this.result(request, {
			stream_id: id,
			total_bytes: String(data.length),
			content_kind: "inert-text"
		}, () => this.pump(stream));
	}
	pump(stream) {
		if (!this.streams.has(stream.id) || this.closed) return;
		while (stream.offset < stream.data.length && stream.sentUnacked < stream.window) {
			const block = stream.data.slice(stream.offset, stream.offset + LIMITS.streamBlock);
			const sequence = stream.sequence;
			stream.offset += block.length;
			stream.sequence++;
			stream.sentUnacked++;
			this.emit({
				...this.context,
				type: "stream-data",
				request_id: stream.request.request_id,
				stream_id: stream.id,
				sequence: sequence.toString(),
				decoded_bytes: block.length,
				data_b64: encodeBase64Url(block)
			});
		}
		if (stream.offset === stream.data.length && this.streams.has(stream.id)) {
			this.streams.delete(stream.id);
			this.emit({
				...this.context,
				type: "stream-end",
				request_id: stream.request.request_id,
				stream_id: stream.id,
				next_sequence: stream.sequence.toString(),
				total_bytes: String(stream.data.length)
			});
			stream.data.fill(0);
		}
	}
	acknowledge(frame) {
		const stream = this.streams.get(frame.stream_id);
		if (!stream || stream.request.request_id !== frame.request_id || BigInt(frame.acknowledged_sequence) <= stream.acknowledged || BigInt(frame.acknowledged_sequence) >= stream.sequence) throw new EcipcError("V25_IPC_SCHEMA_INVALID", "Invalid/replayed stream credit", true);
		const acknowledged = BigInt(frame.acknowledged_sequence);
		stream.sentUnacked -= Number(acknowledged - stream.acknowledged);
		stream.acknowledged = acknowledged;
		stream.window = frame.window_blocks;
		if (stream.sentUnacked < 0 || stream.window > LIMITS.streamWindow) throw new EcipcError("V25_IPC_SCHEMA_INVALID", "Invalid stream credit window", true);
		this.pump(stream);
	}
	changeEpoch(state = "account-changed") {
		const previous = this.context;
		const nextEpoch = (BigInt(previous.account_epoch) + 1n).toString();
		const nextRuntime = state === "account-changed" ? this.uuid() : previous.runtime_id;
		this.context = {
			...previous,
			account_epoch: nextEpoch,
			runtime_id: nextRuntime
		};
		for (const stream of this.streams.values()) stream.data.fill(0);
		this.streams.clear();
		this.outstanding.clear();
		this.emit({
			...previous,
			type: "runtime-changed",
			next_runtime_id: nextRuntime,
			next_account_epoch: nextEpoch,
			state
		});
	}
	terminate(reason) {
		if (this.closed) return;
		this.closed = true;
		this.decoder.reset();
		for (const timer of this.timers) clearTimeout(timer);
		this.timers.clear();
		this.held.length = 0;
		this.outstanding.clear();
		this.queuedResponseBytes = 0;
		for (const stream of this.streams.values()) stream.data.fill(0);
		this.streams.clear();
		for (const listener of this.closeListeners) listener(reason);
	}
	close() {
		this.terminate("Mock channel closed");
	}
};
// test-environment/fixtures/conversations.ts
/** Explicit synthetic fixtures. Never loaded by a qualified production owner. */
var seedConversations = [
	{
		id: "sovereign",
		handle: DEMO_HANDLES.conversations.sovereign,
		name: "Maya Chen",
		subtitle: "Independent 1:1 Sovereign conversation",
		kind: "sovereign",
		initials: "MC",
		hue: "sage",
		unread: 2,
		preview: "A quieter place for a good conversation.",
		time: "10:42"
	},
	{
		id: "encrypted",
		handle: DEMO_HANDLES.conversations.encrypted,
		name: "product-design",
		subtitle: "Design collective / Studio / E2EE channel",
		kind: "group-e2ee",
		initials: "PD",
		hue: "blue",
		unread: 3,
		preview: "The next chapter starts here.",
		time: "10:38"
	},
	{
		id: "public",
		handle: DEMO_HANDLES.conversations.public,
		name: "community-lounge",
		subtitle: "Design collective / Commons / Semi-public",
		kind: "semi-public",
		initials: "CL",
		hue: "amber",
		unread: 0,
		preview: "A shared space. A different privacy boundary.",
		time: "09:56"
	}
];
var seedMessages = [
	{
		id: "m1",
		conversation: "sovereign",
		author: "Maya Chen",
		initials: "MC",
		text: "A quieter place for a good conversation.\nWelcome to our little corner of EpoCanvas.",
		time: "10:38",
		own: false
	},
	{
		id: "m2",
		conversation: "sovereign",
		author: "You",
		initials: "AL",
		text: "I like that the details are here when I need them — and out of the way when I don’t.",
		time: "10:40",
		own: true,
		state: "send.source-admitted"
	},
	{
		id: "m3",
		conversation: "sovereign",
		author: "Maya Chen",
		initials: "MC",
		text: "Exactly. A saved draft, an accepted send, and a read message all mean different things. They should look different, too.",
		time: "10:41",
		own: false
	},
	{
		id: "m4",
		conversation: "sovereign",
		author: "Maya Chen",
		initials: "MC",
		text: "Here’s the field note for our next conversation.",
		time: "10:42",
		own: false,
		attachment: true
	},
	{
		id: "e1",
		conversation: "encrypted",
		author: "Noah Park",
		initials: "NP",
		text: "Welcome to product-design. This channel has its own E2EE membership. A Space link is navigation, not permission.",
		time: "10:36",
		own: false
	},
	{
		id: "e2",
		conversation: "encrypted",
		author: "Maya Chen",
		initials: "MC",
		text: "Let’s make every status specific, calm, and understandable.",
		time: "10:38",
		own: false
	},
	{
		id: "p1",
		conversation: "public",
		author: "Community team",
		initials: "CT",
		text: "This is a server-readable, semi-public channel. Please read and acknowledge the disclosure before participating.",
		time: "09:56",
		own: false
	}
];
// shared/ecipc-client/client.ts
/** Strict byte-channel client. Owner authorization is always rechecked by the core. */
var EcipcClient = class {
	transport;
	context = null;
	counter = 1n;
	generation = 0;
	pending = /* @__PURE__ */ new Map();
	streams = /* @__PURE__ */ new Map();
	decoder = new FrameDecoder("core-to-client");
	monitorListeners = /* @__PURE__ */ new Set();
	runtimeListeners = /* @__PURE__ */ new Set();
	monitorId = 0;
	nonce = null;
	connectPromise = null;
	connectResolve = null;
	connectReject = null;
	disposed = false;
	unsubscribe;
	constructor(transport) {
		this.transport = transport;
		this.unsubscribe = transport.subscribe((bytes) => this.receive(bytes), (reason) => this.fail(new EcipcError("V25_IPC_SCHEMA_INVALID", reason, true)));
	}
	get snapshot() {
		return {
			connected: !!this.context,
			nextRequestId: this.counter.toString(),
			outstanding: this.pending.size,
			runtimeId: this.context?.runtime_id ?? null,
			accountEpoch: this.context?.account_epoch ?? null,
			generation: this.generation,
			streams: this.streams.size,
			qualification: this.transport.qualification
		};
	}
	subscribeMonitor(listener) {
		this.monitorListeners.add(listener);
		return () => this.monitorListeners.delete(listener);
	}
	subscribeRuntime(listener) {
		this.runtimeListeners.add(listener);
		return () => this.runtimeListeners.delete(listener);
	}
	monitor(direction, frame, bytes, note) {
		const record = {
			id: ++this.monitorId,
			at: Date.now(),
			direction,
			frame,
			bytes,
			...note ? { note } : {}
		};
		for (const listener of this.monitorListeners) listener(record);
	}
	connect(mode = "local-interactive") {
		if (this.connectPromise) return this.connectPromise;
		if (this.disposed) return Promise.reject(new EcipcError("V25_IPC_SCHEMA_INVALID", "Channel was closed", true));
		this.nonce = this.transport.createHandshakeNonce();
		this.connectPromise = new Promise((resolve, reject) => {
			this.connectResolve = resolve;
			this.connectReject = reject;
		});
		try {
			this.write({
				v: "ECIPC/1",
				type: "hello",
				nonce: this.nonce,
				mode
			});
		} catch (error) {
			this.fail(error instanceof Error ? error : new Error(String(error)));
		}
		return this.connectPromise;
	}
	async request(method, params) {
		await this.connect();
		if (!this.context || this.disposed) throw new EcipcError("V25_IPC_SCHEMA_INVALID", "No live channel", true);
		try {
			if (method === "draft.save") assertDraft(params.text);
			if (this.counter > 18446744073709551615n) {
				this.close();
				throw new EcipcError("V25_IPC_SCHEMA_INVALID", "Request ID exhausted", true);
			}
			if (this.pending.size >= LIMITS.outstanding) throw new EcipcError("V25_IPC_LIMIT", "Client request queue is full; no frame written.");
			const request = {
				...this.context,
				type: "request",
				request_id: this.counter.toString(),
				method,
				params
			};
			assertFrame(request);
			const bytes = encodeFrame(request, "client-to-core");
			if ([...this.pending.values()].reduce((n, item) => n + item.bytes, 0) + bytes.length > LIMITS.requestQueue) throw new EcipcError("V25_IPC_LIMIT", "Client request-byte queue is full; no frame written.");
			this.counter++;
			return await new Promise((resolve, reject) => {
				this.pending.set(request.request_id, {
					method,
					bytes: bytes.length,
					generation: this.generation,
					resolve: (value) => resolve(value),
					reject
				});
				try {
					this.monitor("client→core", request, bytes.length);
					this.transport.send(bytes);
				} catch (error) {
					const failure = error instanceof Error ? error : new Error(String(error));
					this.pending.delete(request.request_id);
					reject(failure);
					this.fail(failure);
				}
			});
		} catch (error) {
			if (error instanceof EcipcError) this.monitor("local", {
				type: "local",
				code: error.code,
				message: error.message
			}, 0);
			throw error;
		}
	}
	write(frame) {
		const bytes = encodeFrame(frame, "client-to-core");
		this.monitor("client→core", frame, bytes.length);
		this.transport.send(bytes);
	}
	receive(bytes) {
		if (this.disposed) return;
		try {
			for (const frame of this.decoder.feed(bytes)) {
				this.monitor("core→client", frame, encodeFrame(frame, "core-to-client").length);
				this.accept(frame);
			}
		} catch (error) {
			this.fail(error instanceof Error ? error : new Error(String(error)));
		}
	}
	accept(frame) {
		if (frame.type === "hello-result") {
			if (this.context || frame.nonce !== this.nonce) throw new EcipcError("V25_IPC_SCHEMA_INVALID", "Handshake nonce/context mismatch", true);
			this.context = {
				v: "ECIPC/1",
				ipc_session_id: frame.ipc_session_id,
				runtime_id: frame.runtime_id,
				account_epoch: frame.account_epoch
			};
			this.connectResolve?.();
			this.connectResolve = null;
			this.connectReject = null;
			return;
		}
		if (!this.context || !("ipc_session_id" in frame) || frame.ipc_session_id !== this.context.ipc_session_id || frame.runtime_id !== this.context.runtime_id || frame.account_epoch !== this.context.account_epoch) throw new EcipcError("V25_IPC_SCHEMA_INVALID", "Foreign or stale channel/runtime/epoch frame", true);
		if (frame.type === "runtime-changed") {
			this.generation++;
			this.invalidate(new EcipcError("V24_ADMISSION_BINDING", "Owner generation changed; previous releases retired."));
			this.context = {
				...this.context,
				runtime_id: frame.next_runtime_id,
				account_epoch: frame.next_account_epoch
			};
			for (const listener of this.runtimeListeners) listener(frame);
			return;
		}
		if (frame.type === "result" || frame.type === "error") {
			const pending = this.pending.get(frame.request_id);
			if (!pending || pending.generation !== this.generation) throw new EcipcError("V25_IPC_SCHEMA_INVALID", "Unsolicited/replayed/stale response", true);
			if (frame.type === "error") {
				this.pending.delete(frame.request_id);
				pending.reject(new EcipcError(frame.errcode, frame.errcode, false, frame.retry_class));
				return;
			}
			if (frame.method !== pending.method) throw new EcipcError("V25_IPC_SCHEMA_INVALID", "Response method differs from original intent", true);
			if (frame.method === "message.read" || frame.method === "attachment.open") this.createStream(frame.result.stream_id, frame.request_id, frame.result.total_bytes);
			this.pending.delete(frame.request_id);
			pending.resolve(frame.result);
			return;
		}
		if (frame.type === "stream-data" || frame.type === "stream-end") {
			const stream = this.streams.get(frame.stream_id);
			if (!stream || stream.finished || stream.generation !== this.generation || stream.requestId !== frame.request_id) throw new EcipcError("V25_IPC_SCHEMA_INVALID", "Unbound stream frame", true);
			if (frame.type === "stream-data") {
				if (BigInt(frame.sequence) !== stream.sequence || stream.credit <= 0) throw new EcipcError("V25_IPC_SCHEMA_INVALID", "Stream sequence/credit violation", true);
				const decoded = decodeBase64Url(frame.data_b64, frame.decoded_bytes);
				if ([...this.streams.values()].reduce((n, s) => n + s.chunks.reduce((m, c) => m + c.length, 0), 0) + decoded.length > LIMITS.streamBytes) throw new EcipcError("V25_IPC_LIMIT", "Bounded demo text-reader buffer exceeded", true);
				stream.received += BigInt(decoded.length);
				if (stream.received > stream.expected) throw new EcipcError("V25_IPC_SCHEMA_INVALID", "Stream exceeded immutable total length", true);
				stream.chunks.push(decoded);
				stream.sequence++;
				stream.credit--;
				if (stream.reading) this.ack(frame.stream_id, stream);
			} else {
				if (BigInt(frame.next_sequence) !== stream.sequence || BigInt(frame.total_bytes) !== stream.expected || stream.received !== stream.expected) throw new EcipcError("V25_IPC_SCHEMA_INVALID", "Stream final length/sequence mismatch", true);
				stream.finished = true;
				const joined = new Uint8Array(Number(stream.received));
				let position = 0;
				for (const chunk of stream.chunks) {
					joined.set(chunk, position);
					position += chunk.length;
					chunk.fill(0);
				}
				stream.chunks = [];
				try {
					stream.text = new TextDecoder("utf-8", { fatal: true }).decode(joined);
				} finally {
					joined.fill(0);
				}
				stream.resolve(stream.text);
				if (stream.reading) this.streams.delete(frame.stream_id);
			}
			return;
		}
		throw new EcipcError("V25_IPC_SCHEMA_INVALID", "Unexpected inbound frame", true);
	}
	createStream(id, requestId, bytes) {
		if (this.streams.size >= LIMITS.streams || this.streams.has(id)) throw new EcipcError("V25_IPC_LIMIT", "Stream slot limit exceeded", true);
		let resolve;
		let reject;
		const promise = new Promise((yes, no) => {
			resolve = yes;
			reject = no;
		});
		promise.catch(() => void 0);
		this.streams.set(id, {
			requestId,
			generation: this.generation,
			expected: BigInt(bytes),
			received: 0n,
			sequence: 0n,
			credit: 1,
			chunks: [],
			reading: false,
			finished: false,
			resolve,
			reject,
			promise
		});
	}
	ack(id, stream) {
		if (!this.context || stream.sequence === 0n || stream.credit !== 0 || stream.finished || stream.received === stream.expected) return;
		const frame = {
			...this.context,
			type: "stream-ack",
			request_id: stream.requestId,
			stream_id: id,
			acknowledged_sequence: (stream.sequence - 1n).toString(),
			window_blocks: 1
		};
		stream.credit = 1;
		this.write(frame);
	}
	readStream(streamId) {
		const stream = this.streams.get(streamId);
		if (!stream || stream.generation !== this.generation) return Promise.reject(new EcipcError("V24_ADMISSION_BINDING", "Stream no longer belongs to this owner generation"));
		stream.reading = true;
		if (stream.finished) this.streams.delete(streamId);
		else this.ack(streamId, stream);
		return stream.promise;
	}
	invalidate(error) {
		for (const pending of this.pending.values()) pending.reject(error);
		this.pending.clear();
		for (const stream of this.streams.values()) {
			for (const chunk of stream.chunks) chunk.fill(0);
			delete stream.text;
			stream.reject(error);
		}
		this.streams.clear();
	}
	fail(error) {
		if (this.disposed) return;
		this.monitor("local", {
			type: "local",
			code: error instanceof EcipcError ? error.code : "V25_IPC_SCHEMA_INVALID",
			message: error.message
		}, 0);
		this.connectReject?.(error);
		this.connectReject = null;
		this.connectResolve = null;
		this.invalidate(error);
		this.context = null;
		this.decoder.reset();
		this.disposed = true;
		this.transport.close();
	}
	close() {
		this.fail(new EcipcError("V25_IPC_SCHEMA_INVALID", "Channel closed", true));
		this.unsubscribe();
	}
	/** Useful for nonsecret protocol inspection; never log real protected payloads in a qualified build. */
	serializeForInspector(record) {
		return canonicalize(record.frame);
	}
};
// shared/view-model/fence.ts
function sameFence(a, b) {
	return a.accountEpoch === b.accountEpoch && a.contextGeneration === b.contextGeneration && a.disclosureGeneration === b.disclosureGeneration;
}
function nextDisclosure(fence) {
	return {
		...fence,
		contextGeneration: fence.contextGeneration + 1,
		disclosureGeneration: fence.disclosureGeneration + 1
	};
}
// adapters/testing/synthetic-owner/index.ts
function sameConsentDisclosure(a, b) {
	return Boolean(a && b && a.authority === b.authority && a.accountId === b.accountId && a.deviceId === b.deviceId && a.roomId === b.roomId && a.effectivePrivacyEpoch === b.effectivePrivacyEpoch && a.postureEventId === b.postureEventId && a.revision === b.revision && a.operator === b.operator && a.recipientScope === b.recipientScope && a.reason === b.reason);
}
var defaultFaults = () => ({
	tls: "valid",
	crl: "current",
	release: "test-only",
	policy: "current",
	ssr: "standard",
	backlog: false,
	uv: true,
	locked: false,
	offline: false
});
function sourceProjection(variant) {
	const base = {
		variant,
		binding: "match",
		signature: "valid",
		signer: "accepted",
		history: "complete_for_declared_refs",
		auxiliary: "not_checked",
		verdict: "verified",
		failureReason: null
	};
	if (variant === "revoked") return {
		...base,
		signer: "revoked",
		verdict: "untrusted",
		failureReason: null
	};
	if (variant === "mismatch") return {
		...base,
		binding: "mismatch",
		auxiliary: "candidate_found",
		verdict: "failed",
		failureReason: "PV_ASSET_MISMATCH"
	};
	if (variant === "partial") return {
		...base,
		history: "partial",
		verdict: "verified",
		failureReason: null
	};
	if (variant === "absent") return {
		variant,
		binding: "not_checked",
		signature: "not_checked",
		signer: "unknown",
		history: "not_declared",
		auxiliary: "not_checked",
		verdict: "absent",
		failureReason: null
	};
	return base;
}
function initial() {
	return {
		mode: "synthetic-owner",
		fence: {
			accountEpoch: 1,
			contextGeneration: 1,
			disclosureGeneration: 1
		},
		faults: defaultFaults(),
		session: {
			status: "unlocked",
			login: "idle",
			account: "Alex Lin · synthetic account",
			credentialPurpose: "No real credentials accepted"
		},
		pairing: {
			stage: "idle",
			ceremony: "none",
			deadline: null,
			remaining: 300,
			compared: false,
			imported: false,
			dropped: false,
			originalResultAvailable: false
		},
		migration: {
			step: 0,
			choice: "add",
			status: "idle",
			formalSession: false,
			importProgress: 0,
			outbox: "unknown"
		},
		devices: [
			{
				id: "demo-win-01",
				name: "This Windows workstation",
				kind: "windows",
				current: true,
				status: "mature",
				daysRemaining: 0,
				wipe: "none"
			},
			{
				id: "demo-android-02",
				name: "Pixel · companion device",
				kind: "android",
				current: false,
				status: "observation",
				daysRemaining: 23,
				wipe: "none"
			},
			{
				id: "demo-ios-03",
				name: "iPhone · deferred native profile",
				kind: "ios",
				current: false,
				status: "observation",
				daysRemaining: 30,
				wipe: "none"
			}
		],
		mnemonic: {
			mode: "genesis",
			stage: "idle",
			secondsRemaining: 60,
			deadline: null,
			question: 0,
			activeIdentityPreserved: false,
			seedGeneration: 0
		},
		attachment: {
			stage: "placeholder",
			progress: 0,
			previewOpen: false,
			previewText: null,
			readReceiptCount: 0,
			format: "text",
			generation: 1
		},
		source: sourceProjection("verified"),
		export: {
			stage: "idle",
			legacy: false,
			output: null
		},
		backup: {
			stage: "idle",
			progress: 0,
			shbf: "default",
			mihr: "idle"
		},
		consent: {
			requested: false,
			accepted: false,
			acknowledged: false,
			channel: null
		},
		events: [],
		notice: ""
	};
}
/** Synthetic GUI facts which are deliberately absent from the frozen ECIPC wire.
* No keys, OS access, plaintext database or cryptographic implementation live here.
* Timer-driven updates are bounded by disclosure/context fences.
*/
var SyntheticOwnerAdapter = class {
	clock;
	kind = "synthetic-owner";
	snapshot = initial();
	listeners = /* @__PURE__ */ new Set();
	sequence = 0;
	ceremonySequence = 0;
	downloadAt = null;
	verificationAt = null;
	backupAt = null;
	migrationAt = null;
	downloadStartProgress = 0;
	wipeDeadlines = /* @__PURE__ */ new Map();
	disposed = false;
	testPrincipalId = null;
	testConsentContexts = /* @__PURE__ */ new Map();
	constructor(clock = () => Date.now()) {
		this.clock = clock;
	}
	getSnapshot = () => this.snapshot;
	subscribe = (listener) => {
		this.listeners.add(listener);
		return () => this.listeners.delete(listener);
	};
	dispose() {
		this.disposed = true;
		this.listeners.clear();
		this.downloadAt = null;
		this.verificationAt = null;
		this.backupAt = null;
		this.migrationAt = null;
		this.wipeDeadlines.clear();
		this.testConsentContexts.clear();
		this.snapshot = initial();
	}
	commit(patch) {
		if (this.disposed) return;
		const previousFence = this.snapshot.fence;
		this.snapshot = {
			...this.snapshot,
			...patch
		};
		if (previousFence.accountEpoch !== this.snapshot.fence.accountEpoch || previousFence.disclosureGeneration !== this.snapshot.fence.disclosureGeneration) this.snapshot = {
			...this.snapshot,
			consent: initial().consent
		};
		if (!this.snapshot.attachment.previewOpen || this.snapshot.session.status !== "unlocked" || this.snapshot.faults.locked || this.snapshot.faults.release !== "test-only") this.snapshot = {
			...this.snapshot,
			attachment: {
				...this.snapshot.attachment,
				previewText: null
			}
		};
		this.listeners.forEach((listener) => listener());
	}
	/** Isolated test account selection; deliberately absent from UiOwnerPort and ordinary product actions. */
	setTestPrincipal(principal) {
		const previous = this.snapshot.fence;
		this.testPrincipalId = principal.accountId ?? null;
		this.testConsentContexts.clear();
		this.downloadAt = null;
		this.verificationAt = null;
		this.backupAt = null;
		this.migrationAt = null;
		this.wipeDeadlines.clear();
		const fresh = initial();
		this.commit({
			...fresh,
			fence: {
				accountEpoch: previous.accountEpoch + 1,
				contextGeneration: previous.contextGeneration + 1,
				disclosureGeneration: previous.disclosureGeneration + 1
			},
			session: {
				...fresh.session,
				account: `${principal.displayName} · synthetic account`
			},
			devices: [{
				...fresh.devices[0],
				id: principal.deviceId,
				name: principal.deviceName
			}],
			events: []
		});
	}
	/** Retire account-local disclosures after a test authority change without granting a capability. */
	retireTestAuthority() {
		const fresh = initial();
		this.downloadAt = null;
		this.verificationAt = null;
		this.backupAt = null;
		this.migrationAt = null;
		this.commit({
			fence: nextDisclosure(this.snapshot.fence),
			consent: fresh.consent,
			attachment: fresh.attachment,
			export: fresh.export,
			events: [],
			notice: ""
		});
	}
	/** Isolated authority change for regression tests only; absent from UiOwnerPort, ECIPC and the product controls. */
	setTestConsentContext(channel, context) {
		if (!channel || !/^[1-9][0-9]*$/.test(context.effectivePrivacyEpoch) || !context.postureEventId || !context.revision) throw Error("Invalid isolated consent context.");
		const previous = this.testConsentContexts.get(channel);
		if (previous?.effectivePrivacyEpoch === context.effectivePrivacyEpoch && previous.postureEventId === context.postureEventId && previous.revision === context.revision) return;
		this.testConsentContexts.set(channel, { ...context });
		if (this.snapshot.consent.channel === channel) this.commit({
			fence: nextDisclosure(this.snapshot.fence),
			consent: initial().consent
		});
	}
	currentConsentDisclosure(channel) {
		const s = this.snapshot, device = s.devices.find((d) => d.current);
		if (!device || device.status === "retired" || s.faults.locked || s.session.status !== "unlocked" || s.faults.release === "runtime-blocked" || s.faults.release === "unqualified") return;
		const context = this.testConsentContexts.get(channel) ?? {
			effectivePrivacyEpoch: "7",
			postureEventId: `demo-posture-${s.fence.accountEpoch}-${channel}`,
			revision: "group-semipublic-risk-v2"
		};
		if (context.revision !== "group-semipublic-risk-v2") return;
		return {
			authority: "synthetic-unverified",
			accountId: this.testPrincipalId ?? s.session.account,
			deviceId: device.id,
			roomId: channel,
			effectivePrivacyEpoch: context.effectivePrivacyEpoch,
			postureEventId: context.postureEventId,
			operator: "Demo community operator",
			recipientScope: "Invited channel members (synthetic)",
			reason: "admin_policy",
			revision: context.revision
		};
	}
	/** Test application binding only: bytes came from an actual acknowledged ECIPC stream. */
	publishPreviewText(text, disclosureGeneration, attachmentGeneration) {
		const s = this.snapshot;
		if (s.fence.disclosureGeneration !== disclosureGeneration || s.attachment.generation !== attachmentGeneration || !s.attachment.previewOpen || s.attachment.stage !== "ready" || s.session.status !== "unlocked" || s.faults.locked || s.faults.release !== "test-only") return;
		if (new TextEncoder().encode(text).length > 262144) throw Error("Bounded native text projection exceeded.");
		this.commit({ attachment: {
			...s.attachment,
			previewText: text
		} });
	}
	event(intent, detail, state = "confirmed") {
		const entry = {
			id: ++this.sequence,
			at: this.clock(),
			source: "SyntheticOwnerAdapter",
			intent,
			detail,
			state,
			generation: this.snapshot.fence.contextGeneration
		};
		this.commit({
			events: [...this.snapshot.events.slice(-199), entry],
			notice: detail
		});
	}
	lock() {
		this.downloadAt = null;
		this.verificationAt = null;
		this.backupAt = null;
		this.commit({
			fence: nextDisclosure(this.snapshot.fence),
			faults: {
				...this.snapshot.faults,
				locked: true
			},
			session: {
				...this.snapshot.session,
				status: "locked"
			},
			consent: {
				...this.snapshot.consent,
				accepted: false,
				acknowledged: false
			},
			mnemonic: {
				...this.snapshot.mnemonic,
				stage: "closed",
				deadline: null,
				question: 0
			},
			attachment: {
				...this.snapshot.attachment,
				previewOpen: false,
				stage: this.snapshot.attachment.stage === "downloading" || this.snapshot.attachment.stage === "verifying" ? "paused" : this.snapshot.attachment.stage,
				generation: this.snapshot.attachment.generation + 1
			}
		});
	}
	mayAct() {
		const f = this.snapshot.faults;
		return !f.locked && this.snapshot.session.status !== "locked" && this.snapshot.session.status !== "logged-out" && f.tls === "valid" && !f.offline && f.release === "test-only" && f.policy === "current";
	}
	requireAvailable() {
		if (this.mayAct()) return true;
		this.event("permission_denied", "The affected owner operation is blocked by the active lock, TLS, release or policy prerequisite.", "failed");
		return false;
	}
	requireBusiness() {
		if (!this.requireAvailable()) return false;
		if (this.snapshot.session.status === "unlocked") return true;
		this.event("permission_denied", "Bootstrap is pairing-only. This owner action requires the activated business session.", "failed");
		return false;
	}
	requireUv(business = true) {
		if (business ? !this.requireBusiness() : !this.requireAvailable()) return false;
		if (this.snapshot.faults.uv) return true;
		this.event("permission_denied", "Independent user verification is unavailable. A second-tier password alone cannot authorize this sensitive release.", "failed");
		return false;
	}
	async dispatch(action) {
		if (this.disposed) return;
		this.tick();
		const s = this.snapshot;
		switch (action.type) {
			case "demo-boundary":
				this.event("permission_denied", `DEMO / TEST ONLY: ${action.attempt} is forbidden on this test surface. No credential was collected and no recovery/login was initiated.`, "failed");
				return;
			case "fault": {
				if (action.name === "release" && action.value === "installation-verified") {
					this.event("permission_denied", "Synthetic owner cannot assert client.installation-verified. Real installation qualification is unavailable in this test build.", "failed");
					return;
				}
				const faults = {
					...s.faults,
					[action.name]: action.value
				};
				this.commit({ faults });
				if (action.name === "locked" && action.value === true) this.lock();
				if (action.name === "release" && action.value === "runtime-blocked") this.commit({
					fence: nextDisclosure(this.snapshot.fence),
					attachment: {
						...this.snapshot.attachment,
						previewOpen: false
					},
					mnemonic: {
						...this.snapshot.mnemonic,
						stage: "closed",
						deadline: null
					}
				});
				this.event("fault", `Synthetic ${action.name} = ${String(action.value)}. No native qualification is asserted.`);
				return;
			}
			case "reset-faults":
				this.commit({
					faults: {
						...defaultFaults(),
						locked: s.faults.locked || s.session.status === "locked" || s.session.status === "logged-out"
					},
					session: s.session,
					fence: nextDisclosure(s.fence)
				});
				this.event("reset", "Scenario faults cleared; current session lock and authority remain unchanged. Use explicit local unlock if needed.");
				return;
			case "session-existing":
				if (!this.requireAvailable()) return;
				this.commit({ session: {
					...s.session,
					login: "confirmed",
					status: "unlocked",
					credentialPurpose: "Registered-device proof → login password → TOTP (all simulated)"
				} });
				this.event("begin_flow:account_login", "Synthetic registered-device proof accepted before simulated password/TOTP. No secret was collected.");
				return;
			case "session-drop-result":
				this.commit({ session: {
					...s.session,
					login: "result-lost"
				} });
				this.event("begin_flow:account_login", "Original login result retained in this synthetic runtime; response delivery was lost.", "uncertain");
				return;
			case "session-reconcile":
				if (s.session.login !== "result-lost") {
					this.event("reconcile", "No lost original login result exists.");
					return;
				}
				this.commit({ session: {
					...s.session,
					login: "confirmed",
					status: "unlocked"
				} });
				this.event("reconcile", "Recovered the same original login result. No repeated KDF/TOTP consumption; no new login.");
				return;
			case "session-lock":
				this.lock();
				this.event("confirm", "EpoCanvas is locked. Your conversations are hidden. Unlocking the operating system does not unlock EpoCanvas.");
				return;
			case "session-unlock":
				if (s.faults.release === "runtime-blocked" || s.faults.policy === "stale") {
					this.event("confirm", "Local disclosure is blocked by runtime integrity or the current explicit policy. Resolve that local prerequisite before unlocking.", "failed");
					return;
				}
				this.commit({
					faults: {
						...s.faults,
						locked: false
					},
					session: {
						...s.session,
						status: "unlocked",
						credentialPurpose: "Simulated second-tier password: local unlock only"
					},
					fence: nextDisclosure(s.fence)
				});
				this.event("confirm", "EpoCanvas is unlocked on this device.");
				return;
			case "session-recover":
				this.event("begin_flow:account_recovery", "Recovery is simulated. A real 24-word RK cannot be entered in this test workbench. Protected native owner is still unqualified.");
				return;
			case "session-logout":
				this.lock();
				this.commit({
					fence: {
						...this.snapshot.fence,
						accountEpoch: this.snapshot.fence.accountEpoch + 1
					},
					session: {
						...s.session,
						status: "logged-out",
						login: "idle"
					},
					consent: {
						requested: false,
						accepted: false,
						acknowledged: false,
						channel: null
					}
				});
				this.event("confirm", "Account epoch changed; old context callbacks are invalid.");
				return;
			case "pair-begin":
				if (!this.requireAvailable()) return;
				this.commit({
					pairing: {
						stage: "provision",
						ceremony: `DEMO-NSL-${++this.ceremonySequence}`,
						deadline: this.clock() + 3e5,
						remaining: 300,
						compared: false,
						imported: false,
						dropped: false,
						originalResultAvailable: false
					},
					session: {
						...s.session,
						status: "bootstrap"
					}
				});
				this.event("begin_flow:device_pair", "Restricted bootstrap provisioned. No chat, history or prekey privileges; deadline is absolute 300 seconds.", "pending");
				return;
			case "pair-compare":
				if (!this.requireAvailable()) return;
				if (!["provision", "compare"].includes(s.pairing.stage)) return;
				this.commit({ pairing: {
					...s.pairing,
					compared: true,
					stage: "import"
				} });
				this.event("confirm", "Original ceremony SAS / out-of-band comparison acknowledged.");
				return;
			case "pair-import":
				if (!s.pairing.compared || s.pairing.stage !== "import") return;
				if (!this.requireUv(false)) return;
				this.commit({ pairing: {
					...s.pairing,
					imported: true,
					stage: "ready"
				} });
				this.event("confirm", "Synthetic protected-owner transfer completed. No RK entered the renderer.");
				return;
			case "pair-drop-result":
				if (!this.requireAvailable()) return;
				if (s.pairing.stage !== "ready") return;
				this.commit({ pairing: {
					...s.pairing,
					dropped: true,
					originalResultAvailable: true,
					stage: "result-lost"
				} });
				this.event("confirm", "Activation committed inside the synthetic owner; its original result response was dropped.", "uncertain");
				return;
			case "pair-finish":
				if (!this.requireAvailable()) return;
				if (s.pairing.stage !== "ready" || !s.pairing.compared || !s.pairing.imported) return;
				this.commit({
					pairing: {
						...s.pairing,
						stage: "active",
						originalResultAvailable: true,
						deadline: null
					},
					session: {
						...s.session,
						status: "unlocked"
					}
				});
				this.event("confirm", "Fresh synthetic device activated. Maturity starts from zero.");
				return;
			case "pair-reconcile":
				if (!this.requireAvailable()) return;
				if (s.pairing.stage !== "result-lost" || !s.pairing.originalResultAvailable || !s.pairing.deadline || this.clock() >= s.pairing.deadline) return;
				this.commit({
					pairing: {
						...s.pairing,
						stage: "active",
						deadline: null
					},
					session: {
						...s.session,
						status: "unlocked"
					}
				});
				this.event("reconcile", "Same ceremony, runtime and key; fresh proof retrieves the original activation. Deadline was not extended.");
				return;
			case "pair-expire":
				this.commit({ pairing: {
					...s.pairing,
					stage: "expired",
					remaining: 0,
					deadline: null,
					originalResultAvailable: false
				} });
				this.event("cancel", "Login expired. A new ceremony is required; historical data is not declared lost.", "failed");
				return;
			case "migration-inspect":
				if (!this.requireBusiness()) return;
				this.commit({ migration: {
					...s.migration,
					step: 1,
					status: "inspected",
					formalSession: false,
					importProgress: 0
				} });
				this.event("begin_flow:account_migration", "Bounded plan inspected: source identity, account continuity, authenticated history, 3 old operations with unknown outcomes. No bulk bootstrap import.");
				return;
			case "migration-new-device":
				if (!this.requireAvailable()) return;
				if (s.migration.step !== 1) return;
				this.commit({ migration: {
					...s.migration,
					step: 2,
					status: "new-device"
				} });
				this.event("confirm", "Fresh V8 device plan created. No live V7.4 ratchets, prekeys or maturity are reused.");
				return;
			case "migration-choice":
				this.commit({ migration: {
					...s.migration,
					choice: action.choice,
					status: s.migration.step >= 2 && action.choice === "replace" ? "cutover-pending" : s.migration.status
				} });
				this.event("edit_draft", `Migration plan choice: ${action.choice}. No side effect yet.`);
				return;
			case "migration-cutover":
				if (s.migration.step !== 2 || !this.requireUv()) return;
				this.migrationAt = this.clock();
				this.commit({
					migration: {
						...s.migration,
						step: 3,
						status: "complete",
						formalSession: true,
						importProgress: 0
					},
					devices: s.migration.choice === "replace" ? s.devices.map((d) => d.id === "demo-android-02" ? {
						...d,
						status: "retired"
					} : d) : s.devices
				});
				this.event("confirm", s.migration.choice === "replace" ? "Synthetic atomic cutover retired the explicitly named source. Formal session now exists; history imports asynchronously." : "Fresh companion device activated. Formal session now exists; history imports asynchronously.");
				return;
			case "migration-reconcile":
				this.commit({ migration: {
					...s.migration,
					outbox: "reconciled"
				} });
				this.event("reconcile", "Original source operation inspected. One source admission found, two outcomes remain unknown. Nothing was resent or re-encrypted.");
				return;
			case "device-revoke":
				if (!s.devices.some((d) => d.id === action.id)) throw new Error("V24_ADMISSION_BINDING: Device is not disclosed in this account.");
				if (!this.requireUv()) return;
				this.commit({ devices: s.devices.map((d) => d.id === action.id ? {
					...d,
					status: "retired"
				} : d) });
				if (s.devices.some((d) => d.id === action.id && d.current)) this.lock();
				this.event("begin_flow:device_revoke", `Synthetic device ${action.id} retired. Remote data deletion is not asserted.`);
				return;
			case "device-wipe":
				if (!s.devices.some((d) => d.id === action.id)) throw new Error("V24_ADMISSION_BINDING: Device is not disclosed in this account.");
				if (!this.requireUv()) return;
				this.wipeDeadlines.set(action.id, this.clock() + 2e3);
				this.commit({ devices: s.devices.map((d) => d.id === action.id ? {
					...d,
					wipe: "wipe_requested"
				} : d) });
				this.event("begin_flow:device_wipe", "Wipe request queued. Physical deletion on the remote device cannot be established.", "pending");
				return;
			case "mnemonic-begin":
				if (!this.requireUv()) return;
				this.commit({ mnemonic: {
					mode: action.mode,
					stage: "reading",
					secondsRemaining: 60,
					deadline: this.clock() + 6e4,
					question: 0,
					activeIdentityPreserved: action.mode === "review",
					seedGeneration: s.mnemonic.seedGeneration + (action.mode === "genesis" ? 1 : 0)
				} });
				this.event("begin_flow:mnemonic", `Synthetic ${action.mode} demonstration opened. Only invalid DEMO-WORD labels exist; no mnemonic words or answers enter event logs.`);
				return;
			case "mnemonic-quiz":
				if (s.mnemonic.stage !== "reading") return;
				this.commit({ mnemonic: {
					...s.mnemonic,
					stage: "quiz",
					deadline: null,
					question: 0
				} });
				return;
			case "mnemonic-answer":
				if (s.mnemonic.stage !== "quiz") return;
				if (!action.correct) this.commit({ mnemonic: {
					...s.mnemonic,
					stage: "failed",
					deadline: null,
					question: 0,
					activeIdentityPreserved: s.mnemonic.mode === "review"
				} });
				else if (s.mnemonic.question >= 4) this.commit({ mnemonic: {
					...s.mnemonic,
					stage: "passed",
					deadline: null,
					question: 0,
					activeIdentityPreserved: true
				} });
				else this.commit({ mnemonic: {
					...s.mnemonic,
					question: s.mnemonic.question + 1
				} });
				return;
			case "mnemonic-close":
				this.commit({ mnemonic: {
					...s.mnemonic,
					stage: "closed",
					deadline: null,
					question: 0
				} });
				return;
			case "attachment-fetch":
				if (!this.requireBusiness()) return;
				this.downloadAt = this.clock();
				this.downloadStartProgress = 0;
				this.verificationAt = null;
				this.commit({ attachment: {
					...s.attachment,
					stage: "downloading",
					progress: 0,
					format: "text",
					previewOpen: false,
					generation: s.attachment.generation + 1
				} });
				this.event("fetch_attachment", "Synthetic APR v2 byte transfer began. Download and preview do not create a read receipt.", "pending");
				return;
			case "attachment-pause":
				if (s.attachment.stage !== "downloading") return;
				this.downloadAt = null;
				this.commit({ attachment: {
					...s.attachment,
					stage: "paused"
				} });
				this.event("cancel", "Transfer paused at a verified chunk boundary; no partial content is published.");
				return;
			case "attachment-resume":
				if (s.attachment.stage !== "paused" || !this.requireBusiness()) return;
				this.downloadStartProgress = s.attachment.progress;
				this.downloadAt = this.clock();
				this.commit({ attachment: {
					...s.attachment,
					stage: "downloading"
				} });
				this.event("fetch_attachment", "Original attachment transfer resumed. No read acknowledgment was emitted.", "pending");
				return;
			case "attachment-cancel":
				this.downloadAt = null;
				this.verificationAt = null;
				this.commit({ attachment: {
					...s.attachment,
					stage: "cancelled",
					previewOpen: false,
					generation: s.attachment.generation + 1
				} });
				this.event("cancel", "Transfer cancelled. Previous-generation completion cannot republish the asset.");
				return;
			case "attachment-preview":
				if (s.attachment.stage !== "ready" || !this.requireBusiness()) return;
				this.commit({ attachment: {
					...s.attachment,
					previewOpen: true
				} });
				this.event("confirm", "Escaped synthetic text opened in the constrained preview shell. OS sandbox qualification is not asserted.");
				return;
			case "attachment-close-preview":
				this.commit({ attachment: {
					...s.attachment,
					previewOpen: false
				} });
				return;
			case "attachment-unsupported":
				this.downloadAt = null;
				this.verificationAt = null;
				this.commit({ attachment: {
					...s.attachment,
					stage: "unsupported",
					format: "pdf",
					previewOpen: false
				} });
				this.event("confirm", "Unqualified PDF viewer refused. No host program, external protocol or fallback opener was called.", "failed");
				return;
			case "source-variant":
				this.commit({ source: sourceProjection(action.variant) });
				this.event("reconcile", `Synthetic SourceReceiptV1 projection: ${action.variant}. Five independent axes; no cryptographic verification performed by the renderer.`);
				return;
			case "export-begin":
				if (s.attachment.stage !== "ready" || !this.requireBusiness()) {
					this.event("confirm", "An attachment must be fully validated before explicit export.", "failed");
					return;
				}
				this.commit({ export: {
					stage: "warning",
					legacy: action.legacy,
					output: null
				} });
				this.event("begin_flow", "Export requested. Plaintext leaves the protected owner only after explicit confirmation.");
				return;
			case "export-confirm":
				if (!this.requireAvailable()) return;
				if (s.export.stage === "warning" && s.export.legacy) {
					this.commit({ export: {
						...s.export,
						stage: "identity-disclosure"
					} });
					return;
				}
				if (s.export.stage !== "warning" && s.export.stage !== "identity-disclosure") return;
				this.commit({ export: {
					...s.export,
					stage: "confirmed",
					output: "DEMO export pair: asset.bin + source-receipt.json. Synthetic fixture only; not a cryptographic receipt."
				} });
				this.event("confirm", "Synthetic export pair prepared together. Signed historical bytes are not rewritten; omitting a sidecar cannot promise anonymity.");
				return;
			case "export-cancel":
				this.commit({ export: {
					...s.export,
					stage: "cancelled",
					output: null
				} });
				this.event("cancel", "Export cancelled; no output pair published.");
				return;
			case "backup-verify":
				if (!this.requireBusiness()) return;
				this.backupAt = this.clock();
				this.commit({ backup: {
					...s.backup,
					stage: "verifying",
					progress: 0
				} });
				this.event("begin_flow:backup", "Synthetic authenticated backup inspection started. No filesystem or real recovery material is accessed.", "pending");
				return;
			case "backup-restore":
				if (s.backup.stage !== "verified") {
					this.event("begin_flow:restore", "Verify the selected backup before requesting restore.", "failed");
					return;
				}
				this.commit({ backup: {
					...s.backup,
					stage: "restore-confirm"
				} });
				return;
			case "backup-confirm-restore":
				if (s.backup.stage !== "restore-confirm" || !this.requireUv()) return;
				this.lock();
				this.commit({ backup: {
					...s.backup,
					stage: "restored"
				} });
				this.event("confirm", "Synthetic restore completed into a locked context. Old live ratchets and maturity are not restored.");
				return;
			case "shbf-check":
				this.commit({ backup: {
					...s.backup,
					shbf: s.faults.uv && s.faults.policy === "current" ? "eligible" : "blocked"
				} });
				this.event("reconcile", "Synthetic SHBF eligibility checked for this account only. Temporary hosting is not a general trust claim.");
				return;
			case "mihr-request":
				this.commit({ backup: {
					...s.backup,
					mihr: "unavailable"
				} });
				this.event("begin_flow:mihr", "MIHR belongs to a separately qualified managed recovery profile. This public test renderer cannot grant managed recovery.", "failed");
				return;
			case "consent-request": {
				const disclosure = this.currentConsentDisclosure(action.channel);
				if (!disclosure) {
					this.commit({
						fence: {
							...s.fence,
							contextGeneration: s.fence.contextGeneration + 1
						},
						consent: initial().consent
					});
					this.event("request_consent", "The current account, device or disclosure is unavailable. Sending remains blocked.", "failed");
					return;
				}
				if (s.consent.requested && s.consent.channel === action.channel && sameConsentDisclosure(s.consent.disclosure, disclosure)) return;
				this.commit({
					fence: {
						...s.fence,
						contextGeneration: s.fence.contextGeneration + 1
					},
					consent: {
						requested: true,
						accepted: false,
						acknowledged: false,
						channel: action.channel,
						disclosure
					}
				});
				this.event("request_consent", "Server-readable channel disclosure requires explicit consent before composer access.", "pending");
				return;
			}
			case "consent-confirm": {
				const disclosure = s.consent.disclosure;
				if (!s.consent.requested || !s.consent.channel || !sameConsentDisclosure(disclosure, this.currentConsentDisclosure(s.consent.channel)) || !this.requireBusiness()) return;
				if (s.consent.acknowledged) return;
				const fence = { ...s.fence }, channel = s.consent.channel;
				this.commit({ consent: {
					...s.consent,
					accepted: true
				} });
				await Promise.resolve();
				const current = this.snapshot;
				if (!sameFence(fence, current.fence) || !current.consent.requested || !current.consent.accepted || current.consent.channel !== channel || !sameConsentDisclosure(disclosure, current.consent.disclosure) || !sameConsentDisclosure(disclosure, this.currentConsentDisclosure(channel)) || !this.mayAct()) return;
				if (current.consent.acknowledged) return;
				this.commit({ consent: {
					...current.consent,
					acknowledged: true
				} });
				this.event("confirm", "Synthetic owner ACK received for this exact server-readable channel. Composer may now be enabled.");
				return;
			}
			case "consent-leave":
				this.commit({
					fence: nextDisclosure(s.fence),
					consent: {
						requested: false,
						accepted: false,
						acknowledged: false,
						channel: null
					}
				});
				this.event("cancel", "Synthetic channel membership removed; local synthetic disclosure cleared. No remote native purge or physical deletion is asserted.");
				return;
			case "consent-cancel":
				this.commit({
					fence: {
						...s.fence,
						contextGeneration: s.fence.contextGeneration + 1
					},
					consent: {
						...s.consent,
						accepted: false,
						acknowledged: false,
						requested: false
					}
				});
				this.event("cancel", "Consent declined. The server-readable channel composer stays locked.");
				return;
			case "unqualified-intent":
				this.event("begin_flow", "PV_GENERATION_UNQUALIFIED: new DASW generation and asset-consent authority are not implemented by this renderer.", "failed");
				return;
		}
	}
	tick(now = this.clock()) {
		if (this.disposed) return;
		let s = this.snapshot;
		const p = s.pairing;
		if (p.deadline !== null && !["active", "expired"].includes(p.stage)) {
			const remaining = Math.max(0, Math.ceil((p.deadline - now) / 1e3));
			if (remaining !== p.remaining) this.commit({ pairing: {
				...p,
				remaining,
				...remaining === 0 ? {
					stage: "expired",
					deadline: null,
					originalResultAvailable: false
				} : {}
			} });
		}
		s = this.snapshot;
		if (s.mnemonic.stage === "reading" && s.mnemonic.deadline !== null) {
			const secondsRemaining = Math.max(0, Math.ceil((s.mnemonic.deadline - now) / 1e3));
			if (secondsRemaining !== s.mnemonic.secondsRemaining) this.commit({ mnemonic: {
				...s.mnemonic,
				secondsRemaining,
				...secondsRemaining === 0 ? {
					stage: "closed",
					deadline: null
				} : {}
			} });
		}
		s = this.snapshot;
		if (s.attachment.stage === "downloading" && this.downloadAt !== null && this.mayAct()) {
			const progress = Math.min(100, this.downloadStartProgress + Math.floor((now - this.downloadAt) / 70));
			if (progress === 100) {
				this.verificationAt = now;
				this.downloadAt = null;
				this.commit({ attachment: {
					...s.attachment,
					stage: "verifying",
					progress
				} });
			} else if (progress !== s.attachment.progress) this.commit({ attachment: {
				...s.attachment,
				progress
			} });
		}
		s = this.snapshot;
		if (s.attachment.stage === "verifying" && this.verificationAt !== null && now - this.verificationAt >= 1200 && this.mayAct()) {
			this.verificationAt = null;
			this.commit({ attachment: {
				...s.attachment,
				stage: "ready"
			} });
			this.event("confirm", "Synthetic APR content validation completed. Full text publication is now permitted; read-receipt count remains zero.");
		}
		s = this.snapshot;
		if (s.backup.stage === "verifying" && this.backupAt !== null && this.mayAct()) {
			const progress = Math.min(100, Math.floor((now - this.backupAt) / 30));
			this.commit({ backup: {
				...s.backup,
				progress,
				stage: progress === 100 ? "verified" : "verifying"
			} });
			if (progress === 100) {
				this.backupAt = null;
				this.event("confirm", "Synthetic backup structure and authority fixture verified. Real cryptography remains core-owned.");
			}
		}
		s = this.snapshot;
		if (s.migration.formalSession && s.migration.importProgress < 100 && this.migrationAt !== null) this.commit({ migration: {
			...s.migration,
			importProgress: Math.min(100, Math.floor((now - this.migrationAt) / 100))
		} });
		for (const [id, deadline] of this.wipeDeadlines) if (now >= deadline) {
			this.wipeDeadlines.delete(id);
			this.commit({ devices: this.snapshot.devices.map((d) => d.id === id ? {
				...d,
				wipe: "wipe_outcome_unknown"
			} : d) });
		}
	}
};
// test-environment/fixtures/community-earlier.ts
/** Earlier community history supplied by the isolated account service; never imported by a product view. */
var earlierChannelTopics = {
	"harbor-lounge": [
		"I left a bag of oranges on the kitchen table. Please help yourselves.",
		"Lovely, thank you. I took two for the afternoon break.",
		"Does anyone know where the little glass vase went?",
		"It is on the windowsill with the rosemary cuttings.",
		"Found it. I brought a few flowers from the market.",
		"They make the whole room feel brighter."
	],
	"harbor-announcements": [
		"The shared cupboard will be reorganized on Wednesday morning.",
		"Please put a name on any materials you want to keep together.",
		"Unclaimed cardboard will go to the recycling collection at the end of the week.",
		"The downstairs kettle is being replaced; the upstairs kitchen is available.",
		"There are spare reusable cups beside the noticeboard.",
		"Thank you to everyone who stayed to clear the courtyard after the last event."
	],
	"harbor-introductions": [
		"Hello everyone, I am Lian. I recently moved into the neighborhood.",
		"Welcome, Lian. What do you like working on?",
		"Mostly small paper models of buildings I pass on my walks.",
		"That sounds wonderful. Have you made the old post office?",
		"Not yet. I need to find a good photograph of the roof.",
		"I have one from last spring and can bring a print when we meet."
	],
	"harbor-lunch": [
		"I made more lentil stew than I can possibly eat by myself.",
		"Would you like some help with that very serious problem?",
		"Please. There is enough for three bowls, and I brought bread.",
		"I can bring the leftover salad from the fridge.",
		"Shall we take lunch outside while the sun is on the courtyard?",
		"Yes, I will wipe the small table and bring out the chairs."
	],
	"harbor-links": [
		"There is an interview with a local bookbinder in this month’s library magazine.",
		"I picked up a copy yesterday. The photographs of the workshop are lovely.",
		"The wooden press looks older than the building.",
		"Apparently it came from her grandfather’s shop.",
		"I would like to learn the simple stitching she describes.",
		"Let’s keep the magazine beside the paper shelf for anyone who wants to try."
	],
	"harbor-studio": [
		"我把上次討論的牆面尺寸整理好了，下午會帶尺再確認一次。",
		"入口左邊那面牆可以先留白，讓人進來時有一點停頓。",
		"同意。中間那張照片如果往右移，旁邊的文字會更好讀。",
		"作品說明要不要放在同一個高度？",
		"可以，我會用紙先排一次，大家再一起看看。",
		"謝謝。明天我帶兩種不同厚度的裱板過來比較。"
	],
	"harbor-website": [
		"The studio portrait still shows the old shelves.",
		"We should take another photograph while the room is tidy.",
		"Morning light would be best; the window reflections are softer.",
		"I am free before ten on Wednesday and can bring the camera.",
		"Could we include someone working at the long table?",
		"I will ask the morning group whether they would like to be in it."
	],
	"harbor-print": [
		"The new ink arrived in smaller tins than I expected.",
		"That may be easier for keeping the unused colors clean.",
		"I will put a separate palette knife beside each tin.",
		"Could we mix the warm gray before people arrive?",
		"Yes. I saved the proportions from our last session.",
		"Good, I will lay out a few sample sheets so everyone can choose a paper."
	],
	"harbor-garden": [
		"The wind knocked over two of the empty pots overnight.",
		"Nothing broke. I moved them against the brick wall.",
		"Would a low wooden crate keep the smaller ones together?",
		"There is one under the stairs that we are not using.",
		"I measured it and it fits the corner beside the water tap.",
		"Let’s give it a coat of oil before we take it upstairs."
	],
	"harbor-workshop": [
		"How long should we allow for the first workshop session?",
		"About two hours, with a short break in the middle.",
		"I can welcome people at the door while you set up.",
		"Thank you. A few participants are coming straight from work.",
		"I will leave space near the entrance for bags and coats.",
		"A small sign pointing to the sink would also be helpful."
	],
	"harbor-budget": [
		"The paper supplier sent three options for the next order.",
		"The middle weight should cover both drawing and simple printing.",
		"Buying a larger pack would leave us enough for the autumn sessions.",
		"Please keep the delivery charge visible in the comparison.",
		"I have added it as a separate line beside each option.",
		"We can make the final choice after the workshop numbers are confirmed."
	],
	"harbor-schedule": [
		"Could I move my Thursday booking from the morning to the afternoon?",
		"I only need the room until one, so that should work.",
		"Great, I will arrive at two and leave time for you to clear up.",
		"The folding screen is still in the room if you need it.",
		"That would help with the portraits. I will leave it in the same place.",
		"Thanks. The key is in the usual envelope at the desk."
	],
	"harbor-open-call": [
		"A few neighbors asked whether children could take part in the next afternoon.",
		"We could make a low table for drawing postcards.",
		"I have a box of colored pencils and several blank cards.",
		"A place to hang the finished drawings would be nice too.",
		"We can tie a line between the courtyard posts and use wooden clips.",
		"I will include that idea when we collect suggestions at the studio."
	],
	"harbor-board": [
		"The landlord sent the measurements for the additional storage room.",
		"It is a little narrower than the room we saw in person.",
		"Could we ask whether the shelving is included?",
		"I will add that question to the list for Friday’s call.",
		"We should also check when the current agreement ends.",
		"I found the date in last year’s signed copy and added it to the agenda."
	],
	"weekend-saturday": [
		"I walked past the old bridge this morning. The river is much lower now.",
		"Was the path muddy near the steps?",
		"Only a short stretch. The upper path is completely dry.",
		"We can take that way if anyone is wearing lighter shoes.",
		"I would also like to stop by the little garden behind the mill.",
		"There is a bench there with a good view across the water."
	],
	"weekend-dinner": [
		"How many people should I include when I ask about a table?",
		"There will be six of us if Grace can finish work on time.",
		"I will check with her before lunch tomorrow.",
		"A round table would make it easier for everyone to talk.",
		"The upstairs room had one the last time I went.",
		"Then I will ask about that room when we have the final number."
	],
	"weekend-travel": [
		"I found a guesthouse within walking distance of the station.",
		"Does it have somewhere we could sit together in the evening?",
		"There is a small shared kitchen and a covered terrace.",
		"That sounds more comfortable than meeting in someone’s room.",
		"I will ask whether they can keep two rooms on the same floor.",
		"Please also check the arrival time before we choose a train."
	],
	"weekend-rides": [
		"I finally replaced the worn grip on my handlebar.",
		"Your hands will thank you on the longer rides.",
		"Do we want to start with the flat route next time?",
		"Yes, I have not been out for a couple of weeks.",
		"We can turn around at the reservoir and keep the distance flexible.",
		"That suits me. I would rather have time for a long breakfast afterward."
	],
	"weekend-coffee": [
		"I noticed a stack of old maps on the shelf at the corner café.",
		"The owner collects them. Some show streets that no longer exist.",
		"I spent ages looking for my building on the oldest one.",
		"Was it there?",
		"No, that whole block was still a vegetable garden.",
		"We should ask whether we can look through the rest next time."
	],
	"weekend-photos": [
		"The reflections in the station windows changed every few minutes this morning.",
		"Did you find a spot where you could avoid your own reflection?",
		"Eventually. I stood beside the last pillar and waited for a cloud.",
		"I like how the buildings and trees overlap in that frame.",
		"I almost deleted it because I thought the edges were too busy.",
		"Keep it for a while. Sometimes those details are what make a picture interesting."
	],
	"weekend-cooking": [
		"Does anyone have a way to use half a bunch of parsley?",
		"Chop it with lemon zest and stir it into warm potatoes.",
		"That sounds good. Would olive oil be enough?",
		"Yes, and a little mustard if you like it.",
		"I tried it with dinner and there were no leftovers.",
		"Excellent. That is usually the best review a potato can receive."
	],
	"weekend-listening": [
		"I moved the speakers away from the wall and the room sounds quite different.",
		"The bass can build up in the corners. How far did you move them?",
		"Only a little, but the voices are much easier to hear.",
		"Try the acoustic record we listened to last month.",
		"I did. I could hear a chair creak between the songs.",
		"That little sound always makes it feel like being in the room with them."
	],
	"cedar-updates": [
		"The spare entrance key is back in its labeled envelope.",
		"Thanks. The person checking the smoke alarms returned it this afternoon.",
		"Did they need another appointment for the upstairs landing?",
		"No, they finished both floors while everyone was home.",
		"I have put the next inspection date on the kitchen calendar.",
		"That is helpful. I will be away that week but can leave access arrangements."
	],
	"cedar-repairs": [
		"The bathroom shelf is starting to tilt on one side.",
		"Please leave the heavy bottles on the floor for the moment.",
		"I can check the wall fixing after dinner.",
		"There are spare plugs and screws in the blue toolbox.",
		"The left fixing was loose. I have replaced it and leveled the shelf.",
		"Thank you. I will put the lighter things back first."
	],
	"cedar-deliveries": [
		"The courier left two small boxes with me this afternoon.",
		"One should be the replacement lamp for the hallway.",
		"The longer box has your name on it; the square one is addressed upstairs.",
		"I will collect mine when I come down for dinner.",
		"Could we keep the entrance shelf clear of empty packaging?",
		"I have flattened the cardboard and put it with the recycling."
	],
	"cedar-garden": [
		"早上看到小番茄旁邊長了一株不認識的苗。",
		"先留著吧，我晚一點拍張照片問問苗圃的人。",
		"好，我沒有動它，只把旁邊的落葉清掉了。",
		"後門那盆迷迭香也需要多一點陽光。",
		"我可以把它移到階梯旁邊，走路還是有足夠空間。",
		"謝謝，記得在盆底放個小托盤，澆水比較不會弄濕地板。"
	],
	"cedar-swap": [
		"I found a few duplicate books while sorting the living-room shelves.",
		"Bring them along. We can start a small exchange table by the window.",
		"Should people take a book only if they bring one?",
		"No need. It would be nice if anyone could find something to read.",
		"I will make a simple sign explaining that.",
		"Please leave a little space for people to sit and browse."
	],
	"cedar-market": [
		"The fruit stall would like to use two tables next month.",
		"We can put them together along the sunny wall.",
		"That still leaves a wide path through the courtyard.",
		"I will measure it with the tables in place on Saturday.",
		"Could we borrow a few more chairs for the volunteers?",
		"The studio has four folding chairs we can collect the day before."
	],
	"cedar-supper": [
		"The long serving spoon went home in someone’s dish last time.",
		"I think I have it. Mine is much shorter than the one in my drawer.",
		"That would explain why I could not find it.",
		"I will bring it back with the casserole dish this evening.",
		"No rush. We should put a small ribbon on the shared utensils.",
		"Good idea, especially when everyone is carrying things home at once."
	],
	"fieldnotes-current": [
		"I borrowed the paperback edition, so my page numbers may be different.",
		"We can refer to chapters when we discuss particular passages.",
		"The opening scene has stayed with me all week.",
		"I keep thinking about the sound of the empty station.",
		"It makes the later conversation feel very close and quiet.",
		"I marked that section to read again before our meeting."
	],
	"fieldnotes-essays": [
		"Would anyone like to choose a short piece for next week?",
		"I have an essay about walking the same route in different seasons.",
		"That sounds like a nice follow-up to the travel writing we read.",
		"It is only a few pages, so there would be time to read it twice.",
		"Could you bring an extra copy? I read more slowly on paper.",
		"Of course. I will leave a few copies beside the kettle."
	],
	"fieldnotes-recommendations": [
		"I am looking for a book with a strong sense of place.",
		"Do you want something set in a city or somewhere quieter?",
		"A small town, perhaps. I want to get to know the streets.",
		"The novel about the coastal bakery might suit you.",
		"I remember the cover but have never opened it.",
		"I can lend it to you. There is a hand-drawn map at the beginning."
	],
	"fieldnotes-writing": [
		"I wrote a page about a bus stop, but it feels as though nothing happens.",
		"What made you want to write about that particular stop?",
		"Someone had left a folded paper boat on the bench.",
		"That is a lovely detail. Perhaps you could begin there.",
		"I had buried it in the middle of the paragraph.",
		"Move it up and see which other sentences you still need."
	],
	"fieldnotes-photography": [
		"I am trying to record the small shops before the street changes again.",
		"Have you spoken to the woman who runs the repair shop?",
		"Only briefly. She said she has worked there for nearly forty years.",
		"She might have older photographs of the same corner.",
		"I will ask whether she would like to look at my contact sheets.",
		"Take a printed copy she can keep if she wants one."
	],
	"fieldnotes-sketchbook": [
		"My new sketchbook has paper that feels much rougher than I expected.",
		"Does it work better with pencil than with your usual pen?",
		"Yes, the softer pencil catches the texture in an interesting way.",
		"Try drawing something with large areas of shade.",
		"I spent half an hour on the folds of my coat this morning.",
		"That sounds like a good way to get to know the paper."
	],
	"unlisted-research": [
		"I have sorted the notes from our last visit by location.",
		"Please keep the original dates alongside the extracts.",
		"They are in the margin, and I left a separate page for uncertain names.",
		"I can compare those names with the handwritten register.",
		"The photocopy is in the brown folder beside the reading lamp.",
		"I will return it there before I leave tomorrow."
	]
};
// test-environment/fixtures/community-conversations.ts
/** Ordinary conversations for the isolated account service, never product component constants. */
var mayaConversation = [
	"Are you still up for the exhibition on Saturday?",
	"Definitely. I checked the opening hours — the doors open at eleven.",
	"Perfect. Shall we meet outside the station a little before that?",
	"How about 10:30 by the north exit? There’s a bakery across the road.",
	"The one with the blue awning? I’ve been meaning to try it.",
	"That’s the one. I’ll get there early enough to pick up coffee.",
	"Tea for me, please. I’ll bring the tickets.",
	"Done. Did you hear back from Iris about joining us?",
	"She has a class in the morning, but she might come for lunch.",
	"Great. There’s a quiet noodle place behind the gallery.",
	"I remember it! They have those little tables in the courtyard.",
	"Yes, and the owner said we can book a table if we’re more than four.",
	"I’ll check with Noah tonight and let you know the final number.",
	"No hurry. The weather forecast is looking much better now.",
	"那太好了，我想順便走到河邊拍幾張照片。",
	"好呀！我會帶相機，也幫你留一張空白記憶卡。",
	"Thanks. Mine is somewhere in the very organized pile on my desk.",
	"A familiar kind of organization. I found my sketchbook under a plant yesterday.",
	"At least it was somewhere peaceful.",
	"The plant seemed to enjoy the drawings.",
	"Small update: Noah is coming, so there will be four of us for lunch.",
	"I’ll book a table for 13:30. That should give us plenty of time.",
	"Would you mind asking if they have a vegetarian option for Iris?",
	"Already checked — they have mushroom noodles and a few vegetable dishes.",
	"Excellent. I’ll send her the details.",
	"I put together a short route from the station. The side street has less traffic.",
	"That looks much nicer. Is the footbridge open again?",
	"It reopened last week. I walked across it on my way home yesterday.",
	"Then let’s take that route after lunch.",
	"One thought: the gallery shop has a small collection of local photo books.\n\nI’d like to spend a little time there at the end, but please don’t feel you have to wait. We can meet back in the courtyard.",
	"I’d like to browse too. I’m looking for a present for my sister.",
	"There’s a lovely book about old shopfronts that she might enjoy.",
	"Good idea. She always stops to photograph signs when we travel.",
	"I’ll point it out if I see it.",
	"週六如果有點下雨也沒關係，我會帶兩把傘。",
	"謝謝！那我們就照原定時間，不用臨時改來改去。",
	"All set then. I’ll charge my phone tonight.",
	"And I’ll remember the extra camera battery this time.",
	"See you by the north exit at 10:30.",
	"See you Saturday. Looking forward to a slow morning together."
];
/** A purpose, an actual question and a concrete decision for every independently governed Channel. */
var channelTopics = {
	"harbor-lounge": {
		description: "Everyday conversation around the studio table.",
		lines: [
			"Has anyone seen the little blue mug?",
			"It’s drying beside the sink. I washed it after lunch.",
			"Thank you! I thought I had taken it home.",
			"I’m bringing fresh coffee tomorrow if anyone wants some.",
			"Could we keep one shelf free for everyone’s tea?",
			"Good idea. I’ll label a small basket this afternoon."
		]
	},
	"harbor-announcements": {
		description: "Studio opening hours, shared dates and essential notices.",
		lines: [
			"The studio will open at noon this Friday while the front door is repaired.",
			"The side entrance will remain available for booked sessions.",
			"Please collect any parcels from the front desk before Thursday evening.",
			"Saturday’s open afternoon is confirmed for 14:00–17:00.",
			"Visitors can leave bicycles beside the courtyard gate.",
			"The next shared studio meeting is on the first Tuesday of the month."
		]
	},
	"harbor-introductions": {
		description: "Say hello and tell the community what you enjoy making.",
		lines: [
			"Hi, I’m new here. I make small ceramic pieces on weekends.",
			"Welcome! There are a few potters in the studio too.",
			"I’d love to see what everyone is working on.",
			"We usually share work at the Saturday open afternoon.",
			"I’ll bring a few cups and some photographs of the process.",
			"That sounds lovely. Come as you are; no presentation needed."
		]
	},
	"harbor-lunch": {
		description: "Lunch plans and good places within a short walk.",
		lines: [
			"Anyone joining me for noodles at 12:30?",
			"I can come. Is the place near the bookshop open today?",
			"Yes, I called them this morning.",
			"I’ll meet you outside the studio after this call.",
			"Could someone save me a seat? I’ll be ten minutes late.",
			"Of course. We’ll order a few shared sides while we wait."
		]
	},
	"harbor-links": {
		description: "Useful links, books and interesting things we find.",
		lines: [
			"I found a short film about hand-painted shop signs.",
			"The lettering in the opening scene is beautiful.",
			"It reminded me of the old cinema near my grandparents’ house.",
			"There’s a book on that tradition in the studio library.",
			"I’ll look for it after lunch. Thanks for the tip.",
			"I added the title to our reading note so it’s easier to find."
		]
	},
	"harbor-studio": {
		description: "Planning and preparing our summer exhibition.",
		lines: [
			"The exhibition prints arrived this morning.",
			"Great. Can we lay them out on the long table after lunch?",
			"I’ve cleared the table and brought the floor plan.",
			"The smaller photographs work well together near the entrance.",
			"Agreed. Let’s leave the large wall for the landscape series.",
			"I’ll update the hanging plan and bring it on Saturday."
		]
	},
	"harbor-website": {
		description: "Refreshing the studio website and opening-day information.",
		lines: [
			"I rewrote the visiting page with the new opening hours.",
			"The directions are much clearer now.",
			"Could we add a photo of the side entrance?",
			"I’ll take one tomorrow in daylight.",
			"The mobile version is easy to read on my phone.",
			"Thanks for checking. I’ll add the bus stop name before we finish."
		]
	},
	"harbor-print": {
		description: "Printmaking sessions, materials and shared equipment.",
		lines: [
			"We have enough paper for twelve people this Saturday.",
			"I can cut a few extra sheets for test prints.",
			"Thank you. The smaller rollers are clean and ready.",
			"Does anyone have spare aprons we could borrow?",
			"There are four hanging behind the workshop door.",
			"Perfect. I’ll put everything on the trolley before noon."
		]
	},
	"harbor-garden": {
		description: "Growing herbs and caring for the rooftop garden.",
		lines: [
			"The basil is looking happier after yesterday’s rain.",
			"I watered the sheltered pots this morning.",
			"The mint needs a bigger container.",
			"There’s a terracotta pot behind the storage bench.",
			"I’ll move it gently this weekend.",
			"We should pick a little mint for tea before it gets too tall."
		]
	},
	"harbor-workshop": {
		description: "Questions and practical information about our open workshops.",
		lines: [
			"Is the Saturday workshop suitable for someone who has never tried printing?",
			"Absolutely. We’ll start with a simple demonstration.",
			"Do I need to bring any materials?",
			"Everything is provided. Wear clothes you don’t mind getting ink on.",
			"Thanks! I’ll arrive a little early.",
			"The courtyard door will be open from 13:45."
		]
	},
	"harbor-budget": {
		description: "Published budgets and purchasing updates for studio members.",
		lines: [
			"The revised materials budget is ready to read.",
			"Paper and ink are listed separately so the workshop costs are clear.",
			"The replacement kettle came in below the amount we set aside.",
			"We’ll carry the difference into the next shared purchase.",
			"Receipts for this month are in the meeting notes.",
			"Questions can be collected before the next studio meeting."
		]
	},
	"harbor-schedule": {
		description: "Shared room bookings and studio schedules.",
		lines: [
			"Is the small meeting room free on Wednesday afternoon?",
			"It’s available after two. I’ve finished my booking by then.",
			"Thanks, I’ll use it from 14:30 to 16:00.",
			"Could you leave the chairs in a circle afterward?",
			"Of course. How many do you need?",
			"Eight should be plenty. Thank you for checking."
		]
	},
	"harbor-open-call": {
		description: "An open invitation to propose a future neighborhood event.",
		lines: [
			"We’re collecting ideas for next month’s neighborhood afternoon.",
			"A repair table could be useful.",
			"I can help with basic bicycle adjustments.",
			"A clothes-mending corner would go well beside it.",
			"Let’s write down the space and materials each activity needs.",
			"We can choose a date once the courtyard booking is confirmed."
		]
	},
	"harbor-board": {
		description: "Private steering-group meeting records.",
		lines: [
			"The room booking for our next meeting is confirmed.",
			"I’ll circulate the agenda before Wednesday.",
			"Please leave time to discuss the new lease.",
			"Agreed. I’ve moved that item to the beginning.",
			"The signed notes will be filed after everyone has reviewed them.",
			"Thank you. I’ll bring the printed copies."
		]
	},
	"weekend-saturday": {
		description: "Routes, meeting points and plans for our Saturday walks.",
		lines: [
			"Shall we take the riverside path this Saturday?",
			"Yes, the section by the old bridge is open again.",
			"Let’s meet at the north station exit at 10:30.",
			"I’ll bring a thermos and a few spare cups.",
			"There’s a shaded place for a break halfway along.",
			"Perfect. We can decide over tea whether to continue to the gardens."
		]
	},
	"weekend-dinner": {
		description: "Finding a table and planning our next meal together.",
		lines: [
			"Would Thursday evening work for dinner?",
			"It works for me after seven.",
			"The little restaurant by the park has a quiet upstairs room.",
			"Could we check whether they have a vegetarian main?",
			"They do — I asked when I called about a table.",
			"Lovely. I’ll put the address in our note."
		]
	},
	"weekend-travel": {
		description: "Ideas and practical arrangements for the autumn trip.",
		lines: [
			"The early train is still available for our travel date.",
			"I’d rather take that one and have the afternoon free.",
			"Same here. We could leave our bags at the guesthouse.",
			"The owner said that would be fine.",
			"I’ll write up the train times and the short walk from the station.",
			"Thanks. Let’s book once everyone has confirmed their day off."
		]
	},
	"weekend-rides": {
		description: "Morning cycling routes, weather and meeting points.",
		lines: [
			"The forecast looks dry for Sunday morning.",
			"Would anyone like to try the route past the reservoir?",
			"I’m in, as long as we keep it relaxed.",
			"Definitely. We’ll stop at the café before the hill.",
			"I’ll check the tyre pump and bring a spare tube.",
			"See you by the bridge at eight."
		]
	},
	"weekend-coffee": {
		description: "Coffee breaks, cafés and small discoveries.",
		lines: [
			"The café on the corner has reopened with a new roaster.",
			"I tried the filter coffee yesterday. It was lovely.",
			"Do they still have the long table by the window?",
			"Yes, and it’s quiet before eleven.",
			"Let’s go there on Tuesday morning.",
			"I’ll bring the book I promised to lend you."
		]
	},
	"weekend-photos": {
		description: "Photo walks and pictures we want to share.",
		lines: [
			"The morning light under the railway arches was beautiful today.",
			"I love the soft shadows in your second picture.",
			"Thank you. I waited for the bus to move out of the frame.",
			"We should do an early walk there together.",
			"I’m free next Wednesday before work.",
			"Let’s start with coffee and see where the light takes us."
		]
	},
	"weekend-cooking": {
		description: "Recipes, kitchen questions and things worth sharing.",
		lines: [
			"I finally tried the tomato soup recipe.",
			"How did it turn out?",
			"Really good. Roasting the tomatoes first made a difference.",
			"I add a little lemon juice at the end.",
			"I’ll try that next time. I made enough for tomorrow too.",
			"It’s even nicer the next day with toasted bread."
		]
	},
	"weekend-listening": {
		description: "Music, live shows and records for a quiet evening.",
		lines: [
			"Has anyone listened to the new live recording?",
			"Yes — the piano is especially lovely on the second track.",
			"I listened on the way home and missed my stop.",
			"That sounds like a strong recommendation.",
			"I’ll bring the record on Sunday if you want to hear it properly.",
			"Please do. We can make tea and leave the afternoon open."
		]
	},
	"cedar-updates": {
		description: "Important household updates and shared arrangements.",
		lines: [
			"The plumber will visit on Monday between nine and eleven.",
			"I’ll be home and can let them in.",
			"Thank you. The issue is with the tap in the shared kitchen.",
			"I’ve left a note beside it so nobody needs to explain again.",
			"The hallway light has also been replaced.",
			"It’s much brighter now. Thanks for sorting it out."
		]
	},
	"cedar-repairs": {
		description: "Reporting small repairs and coordinating the work.",
		lines: [
			"The cupboard door beside the fridge is a little loose.",
			"I noticed that too. It looks like the top hinge needs tightening.",
			"I have the right screwdriver and can do it this evening.",
			"Thanks. Could you check the lower hinge while you’re there?",
			"Both are secure now. It closes properly again.",
			"Wonderful. One less small thing to worry about."
		]
	},
	"cedar-deliveries": {
		description: "Coordinating parcels without leaving them in the hallway.",
		lines: [
			"A parcel arrived for the upstairs flat this morning.",
			"Thanks, that’s mine. I’ll collect it after work.",
			"I put it on the shelf by the entrance.",
			"I’m expecting a large delivery on Friday. Is anyone home around noon?",
			"I should be here until two.",
			"That’s a great help. I’ll message when the courier gives me a time."
		]
	},
	"cedar-garden": {
		description: "Looking after the shared garden through the seasons.",
		lines: [
			"The first tomatoes are turning red.",
			"I picked two this morning and left them in the kitchen.",
			"They smell amazing. Shall we plant more herbs in the empty bed?",
			"Parsley and chives would be useful.",
			"I’ll see what the nursery has this weekend.",
			"Let’s leave some space for flowers as well."
		]
	},
	"cedar-swap": {
		description: "A neighborhood book exchange and reading recommendations.",
		lines: [
			"I’m bringing a box of novels to the book swap on Sunday.",
			"Are children’s books welcome too?",
			"Of course. We’ll keep a separate table at a lower height.",
			"I have a few picture books in good condition.",
			"Lovely. Please write a small note if one is a particular favorite.",
			"That will make choosing a new book much more fun."
		]
	},
	"cedar-market": {
		description: "Stalls, opening times and practical details for the Sunday market.",
		lines: [
			"The courtyard market will open at ten this Sunday.",
			"I can help put the tables out from nine.",
			"Thank you. The bakery stall needs a spot near the gate.",
			"I’ll mark the table positions with chalk.",
			"Do we have enough umbrellas if it drizzles?",
			"There are three in the storage room. I’ll check them on Saturday."
		]
	},
	"cedar-supper": {
		description: "Planning the next shared supper at Cedar House.",
		lines: [
			"Shall we make this month’s supper a bring-a-dish evening?",
			"That sounds easy and welcoming.",
			"I’ll make a big salad and bring bread.",
			"I can make a vegetable curry.",
			"We should label anything with nuts or dairy.",
			"Good call. I’ll put some cards and pens on the serving table."
		]
	},
	"fieldnotes-current": {
		description: "Reading and discussing this month’s book together.",
		lines: [
			"I’ve just finished chapter four and need to talk about that ending.",
			"I’m a little behind — could we save the details for Thursday?",
			"Of course. No spoilers here.",
			"I liked the description of the station in the first chapter.",
			"It made the whole town feel familiar somehow.",
			"Let’s start with that passage when we meet."
		]
	},
	"fieldnotes-essays": {
		description: "Short essays for the time between bigger books.",
		lines: [
			"I found a thoughtful essay about keeping a daily notebook.",
			"The part about writing down ordinary details stayed with me.",
			"Same here. I started noticing the sounds on my street.",
			"I wrote three lines about my bus journey this morning.",
			"That’s a good place to start. It doesn’t have to become a project.",
			"I’ll bring a few favorites to our next meeting."
		]
	},
	"fieldnotes-recommendations": {
		description: "Books we have enjoyed and why we would recommend them.",
		lines: [
			"Does anyone have a short novel to recommend for a train journey?",
			"I enjoyed the one we discussed in spring. It’s about two hundred pages.",
			"Was that the story set in a lighthouse?",
			"Yes. The writing is quiet but never slow.",
			"That sounds perfect. I’ll check the library this afternoon.",
			"You can borrow my copy if theirs is out."
		]
	},
	"fieldnotes-writing": {
		description: "A supportive place to exchange writing and work in progress.",
		lines: [
			"I rewrote the opening paragraph after our last conversation.",
			"The new first sentence brings us straight into the scene.",
			"Thank you. I was worried about cutting too much context.",
			"The small details do that work without explaining everything.",
			"I’ll leave it for a day and read it aloud tomorrow.",
			"That usually helps me hear where a sentence is doing too much."
		]
	},
	"fieldnotes-photography": {
		description: "Photographs, observations and the stories behind them.",
		lines: [
			"I found these old negatives while sorting a drawer.",
			"The shopfront in the third frame looks familiar.",
			"It used to be opposite the station before the road changed.",
			"My father remembers buying records there.",
			"Would he mind if I asked him a few questions about it?",
			"He’d love that. I’ll put you in touch when he’s back this weekend."
		]
	},
	"fieldnotes-sketchbook": {
		description: "Sketches, materials and unfinished things worth sharing.",
		lines: [
			"I tried drawing the same tree every day this week.",
			"The last sketch feels much looser than the first.",
			"I stopped trying to fit every branch onto the page.",
			"That’s a useful lesson. I keep running out of space too.",
			"A smaller pen helped me slow down a little.",
			"I’ll try that during our next park visit."
		]
	},
	"unlisted-research": {
		description: "A private working record for separately admitted members.",
		lines: [
			"The meeting room is available on Wednesday.",
			"I’ll bring the documents we agreed to review.",
			"Please leave the marked copy on the middle table.",
			"I have added comments to the final section.",
			"We can compare notes after everyone has read it.",
			"Thank you. I’ll allow an extra half hour."
		]
	}
};
var contactTopics = {
	noah: [
		"Did your new bookshelf arrive?",
		"Yes, I put it together last night.",
		"Does everything fit the way you hoped?",
		"Almost. I need to move the lamp a little.",
		"I can come by on Sunday and help with the heavier books.",
		"That would be lovely. I’ll make lunch."
	],
	iris: [
		"How was your first pottery class?",
		"Much messier than I expected, but I loved it.",
		"Did you make something you can keep?",
		"A very uneven bowl. It has a lot of personality.",
		"I look forward to meeting it.",
		"You’ll recognize it immediately. It leans to the left."
	],
	eli: [
		"Are you free to look at the bike this evening?",
		"Yes, bring it around after six.",
		"Thank you. The rear brake is making a strange sound.",
		"We’ll have a look before it gets dark.",
		"I’ll bring the spare cable as well.",
		"Good idea. See you later."
	],
	zoe: [
		"Your postcards arrived today.",
		"Oh good! I wondered how long they would take.",
		"The picture of the harbor is my favorite.",
		"I sat on that bench for nearly an hour.",
		"It looks like a good place to do very little.",
		"It was exactly what I needed."
	],
	leo: [
		"Could I borrow your small camera tripod?",
		"Of course. It’s in the bag by my desk.",
		"I’m trying a few night photographs this weekend.",
		"Take the remote shutter cable too. It helps with long exposures.",
		"Thanks, I’ll be careful with both.",
		"Have fun. I’d love to see what you make."
	],
	nina: [
		"I found the recipe card from your grandmother.",
		"I thought it had disappeared! Where was it?",
		"Inside the cookbook you lent me last winter.",
		"That is exactly where I would have put it.",
		"I’ll bring it when we meet for coffee.",
		"Thank you. I’ll make the biscuits to celebrate."
	],
	daniel: [
		"The library has the book you were looking for.",
		"Really? I checked last month and it was unavailable.",
		"They have a new copy. I saw it on the returns shelf.",
		"I’ll stop there on my way home.",
		"It closes at seven today.",
		"Plenty of time. Thanks for remembering."
	],
	ava: [
		"How did the presentation go?",
		"Better than I expected. The questions were useful.",
		"I’m glad. You put a lot of thought into it.",
		"The rehearsal helped me slow down.",
		"We should celebrate with lunch next week.",
		"I’d like that. Tuesday?"
	],
	mia: [
		"The plants look happy in their new spot.",
		"They get a little morning sun there.",
		"I might move mine away from the afternoon heat too.",
		"Try it for a week and see how the leaves respond.",
		"Good idea. I’ll send you a photo afterward.",
		"Please do. I’m invested in this little garden now."
	],
	oliver: [
		"Did you find a quiet place to work today?",
		"The upstairs room at the café was almost empty.",
		"I might try it tomorrow.",
		"Go before ten if you want the table near a socket.",
		"Thanks for the tip.",
		"I may see you there after my morning appointment."
	],
	grace: [
		"Would you like the spare ticket for Friday’s concert?",
		"Yes, if you’re sure you won’t need it.",
		"I’m sure. My sister can’t make it this time.",
		"Thank you. What time shall we meet?",
		"Around seven outside the hall.",
		"Perfect. I’ll get there a little early."
	]
};
// test-environment/fixtures/community.ts
var groupAdmin = {
	discover: true,
	joined: true,
	role: "Group administrator",
	permissions: [
		"metadata",
		"read",
		"viewMembers",
		"manageMembers",
		"managePolicy"
	]
};
var groupMember = {
	discover: true,
	joined: true,
	role: "Group member",
	permissions: [
		"metadata",
		"read",
		"viewMembers"
	]
};
var member = {
	discover: true,
	joined: true,
	role: "Channel member",
	permissions: [
		"metadata",
		"read",
		"send",
		"viewMembers"
	]
};
var moderator = {
	discover: true,
	joined: true,
	role: "Channel moderator",
	permissions: [
		"metadata",
		"read",
		"send",
		"viewMembers",
		"manageMembers"
	]
};
var reader = {
	discover: true,
	joined: true,
	role: "Read-only member",
	permissions: ["metadata", "read"]
};
var directory = {
	discover: true,
	joined: false,
	role: "Not a Channel member",
	permissions: ["metadata"]
};
var channelAdmin = {
	discover: true,
	joined: true,
	role: "Channel administrator",
	permissions: [
		"metadata",
		"read",
		"send",
		"viewMembers",
		"manageMembers",
		"managePolicy"
	]
};
var handles = (number) => number.toString(16).padStart(64, "0");
var people = [
	[
		"maya",
		"Maya Chen",
		"MC"
	],
	[
		"noah",
		"Noah Park",
		"NP"
	],
	[
		"iris",
		"Iris Wu",
		"IW"
	],
	[
		"eli",
		"Eli Tan",
		"ET"
	],
	[
		"zoe",
		"Zoe Lin",
		"ZL"
	],
	[
		"leo",
		"Leo Wang",
		"LW"
	],
	[
		"nina",
		"Nina Huang",
		"NH"
	],
	[
		"daniel",
		"Daniel Lee",
		"DL"
	],
	[
		"ava",
		"Ava Chang",
		"AC"
	],
	[
		"mia",
		"Mia Tsai",
		"MT"
	],
	[
		"oliver",
		"Oliver Su",
		"OS"
	],
	[
		"grace",
		"Grace Yu",
		"GY"
	]
];
function createCommunityFixture() {
	const principals = {
		alex: {
			accountId: "alex",
			displayName: "Alex Lin",
			initials: "AL",
			deviceId: "demo-win",
			deviceName: "Alex’s test workstation"
		},
		maya: {
			accountId: "maya",
			displayName: "Maya Chen",
			initials: "MC",
			deviceId: "demo-maya",
			deviceName: "Maya’s test workstation"
		},
		sam: {
			accountId: "sam",
			displayName: "Sam Rivera",
			initials: "SR",
			deviceId: "demo-sam",
			deviceName: "Sam’s test notebook"
		}
	};
	const groups = [
		{
			id: "harbor",
			name: "Harbor Collective",
			initials: "HC",
			description: "A neighborhood studio for people making useful things together.",
			grants: {
				alex: groupAdmin,
				maya: groupMember,
				sam: groupMember
			}
		},
		{
			id: "weekend",
			name: "Weekend People",
			initials: "WP",
			description: "Walks, good food and small adventures with friends.",
			grants: {
				alex: groupMember,
				maya: groupAdmin,
				sam: groupMember
			}
		},
		{
			id: "cedar",
			name: "Cedar House",
			initials: "CH",
			description: "Our shared home, garden and monthly gatherings.",
			grants: {
				alex: groupMember,
				maya: groupMember
			}
		},
		{
			id: "fieldnotes",
			name: "Field Notes",
			initials: "FN",
			description: "A reading circle and a place to exchange observations.",
			grants: {
				alex: groupMember,
				maya: groupMember
			}
		},
		{
			id: "confidential-group",
			name: "Unlisted Research Circle",
			initials: "UR",
			description: "A separate private membership.",
			grants: { maya: groupAdmin }
		}
	];
	const spaces = [
		{
			id: "harbor-everyday",
			groupId: "harbor",
			name: "Everyday",
			description: "Studio conversations and practical updates."
		},
		{
			id: "harbor-projects",
			groupId: "harbor",
			name: "Projects",
			description: "Small teams, independent Channel memberships."
		},
		{
			id: "harbor-operations",
			groupId: "harbor",
			name: "Operations",
			description: "Studio schedules and shared arrangements.",
			channelIds: [
				"harbor-budget",
				"harbor-schedule",
				"harbor-studio",
				"harbor-board"
			]
		},
		{
			id: "weekend-plans",
			groupId: "weekend",
			name: "Plans",
			description: "Find something to look forward to."
		},
		{
			id: "weekend-interests",
			groupId: "weekend",
			name: "Interests",
			description: "Shared interests without extra organization."
		},
		{
			id: "cedar-home",
			groupId: "cedar",
			name: "At home",
			description: "Practical household conversations."
		},
		{
			id: "cedar-community",
			groupId: "cedar",
			name: "Community",
			description: "Neighbors and shared events."
		},
		{
			id: "fieldnotes-reading",
			groupId: "fieldnotes",
			name: "Reading room",
			description: "Books, essays and conversations."
		},
		{
			id: "fieldnotes-making",
			groupId: "fieldnotes",
			name: "Making",
			description: "Pictures, writing and experiments."
		},
		{
			id: "secret-space",
			groupId: "confidential-group",
			name: "Unlisted planning",
			description: "Not authorized for the other test accounts."
		}
	];
	const channels = [
		[
			"harbor-lounge",
			"harbor",
			"harbor-everyday",
			"studio-lounge",
			"group-e2ee"
		],
		[
			"harbor-announcements",
			"harbor",
			"harbor-everyday",
			"announcements",
			"group-e2ee"
		],
		[
			"harbor-introductions",
			"harbor",
			"harbor-everyday",
			"introductions",
			"semi-public"
		],
		[
			"harbor-lunch",
			"harbor",
			"harbor-everyday",
			"lunch-table",
			"group-e2ee"
		],
		[
			"harbor-links",
			"harbor",
			"harbor-everyday",
			"good-finds",
			"group-e2ee"
		],
		[
			"harbor-studio",
			"harbor",
			"harbor-projects",
			"summer-exhibition",
			"group-e2ee"
		],
		[
			"harbor-website",
			"harbor",
			"harbor-projects",
			"website-refresh",
			"group-e2ee"
		],
		[
			"harbor-print",
			"harbor",
			"harbor-projects",
			"print-workshop",
			"group-e2ee"
		],
		[
			"harbor-garden",
			"harbor",
			"harbor-projects",
			"rooftop-garden",
			"group-e2ee"
		],
		[
			"harbor-workshop",
			"harbor",
			"harbor-projects",
			"open-workshop",
			"semi-public"
		],
		[
			"harbor-budget",
			"harbor",
			"harbor-operations",
			"budget-notes",
			"group-e2ee"
		],
		[
			"harbor-schedule",
			"harbor",
			"harbor-operations",
			"studio-schedule",
			"group-e2ee"
		],
		[
			"harbor-open-call",
			"harbor",
			null,
			"open-call",
			"semi-public"
		],
		[
			"harbor-board",
			"harbor",
			"harbor-operations",
			"PRIVATE-BOARD-METADATA",
			"group-e2ee"
		],
		[
			"weekend-saturday",
			"weekend",
			"weekend-plans",
			"saturday-walk",
			"group-e2ee"
		],
		[
			"weekend-dinner",
			"weekend",
			"weekend-plans",
			"dinner-plans",
			"group-e2ee"
		],
		[
			"weekend-travel",
			"weekend",
			"weekend-plans",
			"autumn-trip",
			"group-e2ee"
		],
		[
			"weekend-rides",
			"weekend",
			"weekend-plans",
			"morning-rides",
			"group-e2ee"
		],
		[
			"weekend-coffee",
			"weekend",
			"weekend-interests",
			"coffee-corner",
			"group-e2ee"
		],
		[
			"weekend-photos",
			"weekend",
			"weekend-interests",
			"photo-walks",
			"group-e2ee"
		],
		[
			"weekend-cooking",
			"weekend",
			"weekend-interests",
			"home-cooking",
			"group-e2ee"
		],
		[
			"weekend-listening",
			"weekend",
			"weekend-interests",
			"listening-room",
			"group-e2ee"
		],
		[
			"cedar-updates",
			"cedar",
			"cedar-home",
			"house-updates",
			"group-e2ee"
		],
		[
			"cedar-repairs",
			"cedar",
			"cedar-home",
			"repairs",
			"group-e2ee"
		],
		[
			"cedar-deliveries",
			"cedar",
			"cedar-home",
			"deliveries",
			"group-e2ee"
		],
		[
			"cedar-garden",
			"cedar",
			"cedar-home",
			"garden",
			"group-e2ee"
		],
		[
			"cedar-swap",
			"cedar",
			"cedar-community",
			"book-swap",
			"semi-public"
		],
		[
			"cedar-market",
			"cedar",
			"cedar-community",
			"sunday-market",
			"semi-public"
		],
		[
			"cedar-supper",
			"cedar",
			"cedar-community",
			"shared-supper",
			"group-e2ee"
		],
		[
			"fieldnotes-current",
			"fieldnotes",
			"fieldnotes-reading",
			"this-month",
			"group-e2ee"
		],
		[
			"fieldnotes-essays",
			"fieldnotes",
			"fieldnotes-reading",
			"short-reads",
			"group-e2ee"
		],
		[
			"fieldnotes-recommendations",
			"fieldnotes",
			"fieldnotes-reading",
			"recommendations",
			"group-e2ee"
		],
		[
			"fieldnotes-writing",
			"fieldnotes",
			"fieldnotes-making",
			"writing-desk",
			"group-e2ee"
		],
		[
			"fieldnotes-photography",
			"fieldnotes",
			"fieldnotes-making",
			"photography",
			"group-e2ee"
		],
		[
			"fieldnotes-sketchbook",
			"fieldnotes",
			"fieldnotes-making",
			"sketchbook",
			"group-e2ee"
		],
		[
			"independent-garden",
			"cedar",
			"cedar-home",
			"herb-table",
			"group-e2ee"
		],
		[
			"unlisted-research",
			"confidential-group",
			"secret-space",
			"PRIVATE-RESEARCH-METADATA",
			"group-e2ee"
		]
	].map(([id, groupId, spaceId, name, kind], index) => ({
		id,
		groupId,
		spaceId,
		name,
		kind,
		handle: handles(4096 + index),
		description: (channelTopics[id] ?? channelTopics["cedar-garden"]).description,
		grants: {
			alex: id === "harbor-board" || id === "unlisted-research" || id === "independent-garden" ? void 0 : id === "harbor-open-call" ? directory : id === "harbor-announcements" || id === "harbor-budget" ? reader : member,
			maya: id === "independent-garden" ? void 0 : id === "harbor-board" || id === "unlisted-research" ? channelAdmin : id === "harbor-studio" ? moderator : member,
			sam: [
				"harbor-lounge",
				"weekend-saturday",
				"independent-garden"
			].includes(id) ? member : id === "harbor-announcements" ? reader : id === "harbor-open-call" ? directory : void 0
		}
	}));
	const contacts = people.map(([id, name, initials], index) => ({
		id,
		name,
		initials,
		conversationId: `dm-${id}`,
		handle: handles(8192 + index),
		accounts: index < 5 ? [
			"alex",
			"maya",
			"sam"
		] : ["alex", "maya"]
	}));
	const messages = [];
	const lastRead = {
		alex: {},
		maya: {},
		sam: {}
	};
	const base = Date.UTC(2026, 11, 12, 7, 0);
	for (const [ownerIndex, ownerId] of Object.keys(principals).entries()) for (const [index, contact] of contacts.entries()) {
		if (!contact.accounts.includes(ownerId) || contact.id === ownerId) continue;
		const history = contact.id === "maya" ? mayaConversation : contactTopics[contact.id] ?? contactTopics.noah;
		history.forEach((text, indexInHistory) => messages.push({
			id: `dm-event-${ownerId}-${index}-${indexInHistory + 1}`,
			ownerId,
			conversation: contact.conversationId,
			sender: indexInHistory % 2 === 0 ? contact.id : ownerId,
			text,
			at: base + index * 18e4 + indexInHistory * 15e4 + ownerIndex * 1e3,
			sequence: indexInHistory + 1,
			...indexInHistory === 25 ? { attachment: true } : {}
		}));
		lastRead[ownerId][contact.conversationId] = Math.max(0, history.length - (index % 5 === 0 ? 3 : 0));
	}
	for (const [index, channel] of channels.entries()) {
		const contact = contacts[index % contacts.length];
		if (!channel.grants[contact.id]) channel.grants[contact.id] = { ...member };
		const writers = Object.entries(channel.grants).filter(([, grant]) => grant?.joined && grant.permissions.includes("send")).map(([id]) => id);
		if (!writers.length) throw Error("A seed Channel must have an explicitly authorized writer.");
		const lines = (channelTopics[channel.id] ?? channelTopics["cedar-garden"]).lines;
		const earlier = earlierChannelTopics[channel.id] ?? earlierChannelTopics["cedar-garden"];
		earlier.forEach((text, i) => {
			const sender = writers[i % writers.length];
			if (!channel.grants[sender]?.permissions.includes("send")) throw Error("Historical seed event has no Channel write grant.");
			messages.push({
				id: `channel-history-${index}-${i + 1}`,
				conversation: channel.id,
				sender,
				text,
				at: base - 864e5 + index * 24e4 + i * 15e4,
				sequence: i + 1
			});
		});
		lines.forEach((text, i) => {
			const sender = writers[i % writers.length];
			if (!channel.grants[sender]?.permissions.includes("send")) throw Error("Seed event has no independent Channel write grant.");
			messages.push({
				id: `channel-event-${index}-${i + 1}`,
				conversation: channel.id,
				sender,
				text,
				at: base + index * 24e4 + i * 15e4,
				sequence: earlier.length + i + 1,
				...i === 8 ? { attachment: true } : {}
			});
		});
		for (const principal of Object.keys(lastRead)) lastRead[principal][channel.id] = Math.max(0, earlier.length + lines.length - (index % 5 === 0 ? 3 : 0));
	}
	return {
		principals,
		groups,
		spaces,
		channels,
		contacts,
		messages,
		lastRead
	};
}
// adapters/testing/organization/index.ts
var permissions = [
	"metadata",
	"read",
	"send",
	"viewMembers",
	"manageMembers",
	"managePolicy"
];
/** In-memory Owner test authority. Its grants are intentionally independent per DAG. */
var SyntheticOrganizationAuthority = class {
	fixture;
	principalId = "alex";
	revision = 1;
	currentGroupId = null;
	currentSpaceId = null;
	outgoing = [];
	preferences = /* @__PURE__ */ new Map();
	constructor(fixture = createCommunityFixture()) {
		this.fixture = fixture;
	}
	get principal() {
		return this.fixture.principals[this.principalId];
	}
	decision(kind, id, grant) {
		return Object.fromEntries(permissions.map((permission) => {
			const allowed = !!grant?.permissions.includes(permission) && (permission === "metadata" || !!grant.joined) && (kind !== "group" || permission !== "send");
			return [permission, {
				allowed,
				reason: allowed ? "Explicit permission from this object’s synthetic authority." : kind === "group" && permission === "send" ? "Groups organize independent Channels and have no message timeline." : !grant?.joined ? "Separate membership in this Channel is required." : permission === "send" ? "Your Channel membership does not grant sending." : `Your ${kind === "group" ? "Group" : "Channel"} role does not grant this operation.`,
				scope: {
					kind,
					id
				}
			}];
		}));
	}
	members(grants) {
		return Object.entries(grants).filter(([, grant]) => grant?.joined).flatMap(([id, grant]) => {
			const person = this.fixture.principals[id];
			const contact = this.fixture.contacts.find((c) => c.id === id);
			return person || contact ? [{
				id,
				name: person?.displayName ?? contact.name,
				initials: person?.initials ?? contact.initials,
				role: grant.role
			}] : [];
		});
	}
	projection() {
		const groups = this.fixture.groups.filter((g) => g.grants[this.principalId]?.discover).map((g) => {
			const grant = g.grants[this.principalId];
			const effectivePermissions = this.decision("group", g.id, grant);
			return {
				id: g.id,
				name: g.name,
				initials: g.initials,
				description: g.description,
				membership: grant.joined ? "joined" : "not-joined",
				role: grant.role,
				effectivePermissions,
				...effectivePermissions.viewMembers.allowed ? { members: this.members(g.grants) } : {}
			};
		});
		const visibleGroups = new Set(groups.map((g) => g.id));
		const channels = this.fixture.channels.filter((c) => c.grants[this.principalId]?.discover).map((c) => {
			const grant = c.grants[this.principalId];
			const effectivePermissions = this.decision("channel", c.id, grant);
			return {
				id: c.id,
				groupId: visibleGroups.has(c.groupId) ? c.groupId : null,
				spaceId: visibleGroups.has(c.groupId) ? c.spaceId : null,
				name: c.name,
				description: c.description,
				kind: c.kind,
				membership: grant.joined ? "joined" : "not-joined",
				role: grant.role,
				effectivePermissions,
				...effectivePermissions.viewMembers.allowed ? { members: this.members(c.grants) } : {}
			};
		});
		const spaces = this.fixture.spaces.filter((s) => visibleGroups.has(s.groupId)).map((s) => ({
			...s,
			channelIds: (s.channelIds ?? this.fixture.channels.filter((c) => c.spaceId === s.id).map((c) => c.id)).filter((id) => channels.some((c) => c.id === id && c.groupId === s.groupId)),
			authority: "group-local-display-only"
		}));
		const contacts = this.fixture.contacts.filter((c) => c.accounts.includes(this.principalId) && c.id !== this.principalId).map((c) => ({
			id: c.id,
			name: c.name,
			initials: c.initials,
			conversationId: c.conversationId,
			canStart: {
				allowed: true,
				reason: "An existing Sovereign room is explicitly authorized by the synthetic account Owner.",
				scope: {
					kind: "sovereign",
					id: c.conversationId
				}
			}
		}));
		return {
			authority: "synthetic-unverified",
			revision: this.revision,
			currentGroupId: this.currentGroupId,
			currentSpaceId: this.currentSpaceId,
			principal: { ...this.principal },
			groups,
			spaces,
			channels,
			contacts
		};
	}
	canRead(id) {
		return this.projection().channels.some((c) => c.id === id && c.effectivePermissions.read.allowed) || this.projection().contacts.some((c) => c.conversationId === id && c.canStart.allowed);
	}
	canSend(id) {
		return this.projection().channels.some((c) => c.id === id && c.effectivePermissions.send.allowed) || this.projection().contacts.some((c) => c.conversationId === id && c.canStart.allowed);
	}
	selectIndependentChannels() {
		this.currentGroupId = null;
		this.currentSpaceId = null;
	}
	selectGroup(id) {
		if (!this.projection().groups.some((g) => g.id === id && g.effectivePermissions.read.allowed)) throw Error("V24_ADMISSION_DENIED: This organization is not authorized.");
		this.currentGroupId = id;
		this.currentSpaceId = null;
	}
	selectSpace(groupId, spaceId) {
		if (!this.projection().groups.some((g) => g.id === groupId && g.effectivePermissions.read.allowed) || spaceId !== null && !this.projection().spaces.some((s) => s.id === spaceId && s.groupId === groupId)) throw Error("V24_ADMISSION_DENIED: This display scope is not authorized.");
		this.currentGroupId = groupId;
		this.currentSpaceId = spaceId;
	}
	selectConversation(id) {
		if (!this.canRead(id)) throw Error("V24_ADMISSION_DENIED: This conversation is not authorized.");
		const projection = this.projection();
		const channel = projection.channels.find((c) => c.id === id);
		const retainedSpace = projection.spaces.find((s) => s.id === this.currentSpaceId && s.groupId === channel?.groupId && s.channelIds?.includes(id));
		this.currentGroupId = channel?.groupId ?? null;
		this.currentSpaceId = retainedSpace?.id ?? channel?.spaceId ?? null;
		const last = this.events().filter((m) => m.conversation === id).at(-1);
		if (last) this.fixture.lastRead[this.principalId][id] = last.sequence;
	}
	applyControl(action) {
		if (action.type === "switch-principal") {
			if (!Object.hasOwn(this.fixture.principals, action.principalId)) throw Error("Unknown isolated test account.");
			this.principalId = action.principalId;
			this.currentGroupId = null;
			this.currentSpaceId = null;
		} else {
			const channel = this.fixture.channels.find((c) => c.id === action.channelId);
			const principal = action.principalId ?? this.principalId;
			if (!channel || !Object.hasOwn(this.fixture.principals, principal)) throw Error("Unknown isolated test authority target.");
			delete channel.grants[principal];
		}
		this.revision++;
	}
	events() {
		return [...this.fixture.messages, ...this.outgoing].filter((m) => (m.ownerId === void 0 || m.ownerId === this.principalId) && (m.state === void 0 || m.sender === this.principalId || m.state === "send.source-admitted")).sort((a, b) => a.at - b.at);
	}
	/** Records an actual application submission/result, never a preselected success scenario. */
	recordMessage(message, sender = this.principalId) {
		const old = this.outgoing.find((m) => m.id === message.id);
		if (old && old.sender !== sender) throw Error("Owner record binding mismatch.");
		const privateRoom = this.fixture.contacts.some((c) => c.conversationId === message.conversation);
		const record = {
			id: message.id,
			conversation: message.conversation,
			sender,
			text: message.text,
			at: message.sentAt ?? Date.now(),
			sequence: old?.sequence ?? Math.max(0, ...[...this.fixture.messages, ...this.outgoing].filter((m) => m.conversation === message.conversation && (m.ownerId === void 0 || m.ownerId === sender)).map((m) => m.sequence)) + 1,
			...privateRoom ? { ownerId: sender } : {},
			state: message.state,
			operationId: message.operationId,
			operationHandle: message.operationHandle,
			sentAt: message.sentAt,
			quote: message.quote ? { ...message.quote } : void 0
		};
		this.outgoing = [...this.outgoing.filter((m) => m.id !== record.id), record];
	}
	setPreference(conversationId, preference, value) {
		if (!this.canRead(conversationId)) throw Error("V24_ADMISSION_DENIED: This conversation is not authorized.");
		const key = `${this.principalId}:${conversationId}`;
		this.preferences.set(key, {
			...this.preferences.get(key),
			[preference]: value
		});
	}
	conversations() {
		const projection = this.projection();
		const palette = [
			"sage",
			"mauve",
			"slate",
			"blue",
			"amber"
		];
		return [...projection.contacts.map((c, i) => {
			const record = this.fixture.contacts.find((r) => r.id === c.id);
			return {
				id: record.conversationId,
				handle: record.handle,
				name: record.name,
				initials: record.initials,
				kind: "sovereign",
				subtitle: "Private conversation",
				hue: palette[i % palette.length]
			};
		}), ...projection.channels.filter((c) => c.effectivePermissions.read.allowed).map((c, i) => ({
			id: c.id,
			handle: this.fixture.channels.find((r) => r.id === c.id).handle,
			name: c.name,
			initials: c.name.slice(0, 2).toUpperCase(),
			kind: c.kind,
			subtitle: c.kind === "semi-public" ? "Server-readable Channel" : "Encrypted Channel",
			hue: palette[i % palette.length],
			groupId: c.groupId,
			spaceId: c.spaceId
		}))].map((c) => {
			const events = this.events().filter((m) => m.conversation === c.id);
			const last = events.at(-1);
			const lastRead = this.fixture.lastRead[this.principalId]?.[c.id] ?? 0;
			return {
				...c,
				...this.preferences.get(`${this.principalId}:${c.id}`),
				...last?.sender === this.principalId && last.state ? { latestSendState: last.state } : {},
				unread: events.filter((m) => m.sequence > lastRead && m.sender !== this.principalId).length,
				preview: last?.text ?? "",
				time: last ? new Intl.DateTimeFormat("en-GB", {
					hour: "2-digit",
					minute: "2-digit",
					timeZone: "UTC"
				}).format(last.at) : "",
				activityAt: last?.at ?? 0
			};
		});
	}
	messages() {
		const readable = new Set(this.conversations().map((c) => c.id));
		return this.events().filter((m) => readable.has(m.conversation)).map((m) => {
			const person = this.fixture.principals[m.sender];
			const contact = this.fixture.contacts.find((c) => c.id === m.sender);
			return {
				id: m.id,
				conversation: m.conversation,
				author: person?.displayName ?? contact?.name ?? "Member",
				initials: person?.initials ?? contact?.initials ?? "M",
				text: m.text,
				time: new Intl.DateTimeFormat("en-GB", {
					hour: "2-digit",
					minute: "2-digit",
					timeZone: "UTC"
				}).format(m.at),
				sentAt: m.at,
				own: m.sender === this.principalId,
				...m.sender === this.principalId && m.state ? {
					state: m.state,
					operationId: m.operationId,
					operationHandle: m.operationHandle,
					quote: m.quote
				} : {},
				...m.attachment ? { attachment: true } : {}
			};
		});
	}
	coreConversations() {
		return this.conversations().map((c) => ({
			handle: c.handle,
			label: c.name,
			lastMessageAt: c.activityAt ?? 0,
			canSend: this.canSend(c.id),
			text: this.events().filter((m) => m.conversation === c.id).at(-1)?.text ?? ""
		}));
	}
};
// adapters/testing/workbench/index.ts
/** Text-only terminal output. Never hands strings to a terminal emulator or HTML parser. */
function sanitizeTerminal(value) {
	return value.replace(/(?:\x1b\]|\u009d)[\s\S]*?(?:\x07|\x1b\\|\u009c|$)/g, "[terminal control removed]").replace(/(?:\x1b\[|\u009b)[0-?]*[ -/]*[@-~]/g, "").replace(/[\x00-\x08\x0b-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069]/g, "");
}
var Workbench = class {
	mock = new MockCoreAdapter();
	client = new EcipcClient(this.mock);
	synthetic = new SyntheticOwnerAdapter();
	owner;
	organization;
	testControl;
	organizationAuthority = null;
	requestGenerations = /* @__PURE__ */ new Map();
	listeners = /* @__PURE__ */ new Set();
	state = {
		ready: false,
		connection: "connecting",
		nextRequestId: "1",
		outstanding: 0,
		selected: "sovereign",
		conversations: seedConversations.map((c) => ({ ...c })),
		messages: seedMessages.map((m) => ({ ...m })),
		drafts: [],
		composers: [],
		viewports: [],
		pendingSends: [],
		traces: [],
		notice: "",
		holdSend: false,
		lastOperation: null,
		generation: 1
	};
	seq = 0;
	opSeq = 0;
	timeOffset = 0;
	start = null;
	seenOwnerEvent = 0;
	loginHandle = null;
	lastFaultKey = "";
	runtimeLocked = false;
	lastOwnerFence = "1:1:unlocked:false:false";
	draftWrites = /* @__PURE__ */ new Map();
	redactedFor = null;
	redacted = null;
	constructor(options = {}) {
		if (options.fixture === "community") {
			this.organizationAuthority = new SyntheticOrganizationAuthority();
			this.mock.setTestConversations(this.organizationAuthority.coreConversations());
			this.synthetic.setTestPrincipal(this.organizationAuthority.principal);
			this.state = {
				...this.state,
				selected: "dm-maya",
				conversations: this.organizationAuthority.conversations(),
				messages: this.organizationAuthority.messages(),
				organization: this.organizationAuthority.projection()
			};
		}
		this.organization = { dispatch: (action) => this.dispatchOrganization(action) };
		this.testControl = { dispatch: (action) => this.dispatchTestControl(action) };
		if (options.fixture === "empty") {
			this.mock.setEmptyFixture(true);
			this.state = {
				...this.state,
				selected: "",
				conversations: [],
				messages: []
			};
		}
		this.owner = {
			kind: "synthetic-owner",
			getSnapshot: () => this.synthetic.getSnapshot(),
			subscribe: (fn) => this.synthetic.subscribe(fn),
			tick: (now) => this.synthetic.tick(now),
			dispose: () => this.synthetic.dispose(),
			dispatch: (action) => this.dispatchOwner(action)
		};
		this.client.subscribeMonitor((event) => {
			const frame = event.frame;
			const requestId = "request_id" in frame ? String(frame.request_id) : null;
			if (frame.type === "request" && requestId) this.requestGenerations.set(requestId, this.state.generation);
			if (requestId && this.requestGenerations.get(requestId) !== this.state.generation) {
				this.trace("ECIPC/1", event.direction, "retired authority frame", event.bytes, {
					type: frame.type,
					request_id: requestId,
					redacted: true
				});
				if (frame.type === "result" || frame.type === "error" || frame.type === "stream-end") this.requestGenerations.delete(requestId);
				return;
			}
			const value = typeof frame === "object" && frame !== null ? frame : {};
			const label = String(value.method ?? value.type ?? event.note ?? "transport");
			this.trace("ECIPC/1", event.direction, label, event.bytes, frame);
			if (requestId && (frame.type === "error" || frame.type === "stream-end" || frame.type === "result" && frame.method !== "message.read" && frame.method !== "attachment.open")) this.requestGenerations.delete(requestId);
		});
		this.client.subscribeRuntime((event) => {
			this.runtimeLocked = true;
			this.retireDisclosure(`${event.state}: previous disclosure generation retired.`);
		});
		const initialOwner = this.synthetic.getSnapshot();
		this.lastOwnerFence = `${initialOwner.fence.accountEpoch}:${initialOwner.fence.disclosureGeneration}:${initialOwner.session.status}:${initialOwner.faults.locked}:${initialOwner.faults.release === "runtime-blocked" || initialOwner.faults.release === "unqualified"}`;
		this.synthetic.subscribe(() => {
			const s = this.synthetic.getSnapshot();
			const fenceKey = `${s.fence.accountEpoch}:${s.fence.disclosureGeneration}:${s.session.status}:${s.faults.locked}:${s.faults.release === "runtime-blocked" || s.faults.release === "unqualified"}`;
			if (fenceKey !== this.lastOwnerFence) {
				this.lastOwnerFence = fenceKey;
				this.retireDisclosure();
			}
			const admitted = (id) => this.state.conversations.find((c) => c.id === id)?.kind !== "semi-public" || s.consent.acknowledged && s.consent.channel === id;
			if (this.state.composers.some((c) => !admitted(c.conversation))) this.patch({ composers: this.state.composers.filter((c) => admitted(c.conversation)) });
			for (const event of s.events) if (event.id > this.seenOwnerEvent) {
				this.trace("SyntheticOwner", "owner → view", event.intent, 0, event);
				this.seenOwnerEvent = event.id;
			}
			const key = JSON.stringify(s.faults) + s.session.status;
			if (key !== this.lastFaultKey) {
				this.lastFaultKey = key;
				this.mock.setFaults({
					offline: s.faults.offline,
					tlsFailure: s.faults.tls === "failed",
					locked: s.faults.locked || s.session.status === "locked" || s.session.status === "bootstrap" || s.session.status === "logged-out",
					sendPending: this.state.holdSend || s.faults.ssr === "hardened" || s.faults.backlog,
					policyStale: s.faults.policy === "stale",
					updateBlocked: s.faults.release !== "test-only",
					recoveryFrozen: s.faults.ssr === "recovery"
				});
			}
		});
	}
	getSnapshot = () => {
		const owner = this.synthetic.getSnapshot();
		if (!this.runtimeLocked && !owner.faults.locked && owner.session.status === "unlocked" && owner.faults.release !== "runtime-blocked" && owner.faults.release !== "unqualified") return this.state;
		if (this.redactedFor !== this.state) {
			this.redactedFor = this.state;
			this.redacted = {
				...this.state,
				selected: "",
				organization: void 0,
				lastOperation: null,
				conversations: [],
				messages: [],
				drafts: [],
				composers: [],
				viewports: [],
				pendingSends: [],
				notice: "",
				traces: this.state.traces.map((t) => ({
					...t,
					value: { redacted: "Locked/bootstrap disclosure generation: metadata only." }
				}))
			};
		}
		return this.redacted;
	};
	subscribe = (fn) => {
		this.listeners.add(fn);
		return () => this.listeners.delete(fn);
	};
	patch(data) {
		const next = {
			...this.state,
			...data
		};
		if (data.composers || data.drafts) next.conversations = next.conversations.map((c) => {
			const composer = next.composers.find((item) => item.conversation === c.id);
			const saved = next.drafts.find((item) => item.conversation === c.id);
			const text = composer?.text ?? saved?.text ?? "";
			const { draftStatus: _status, draftPreview: _preview, ...plain } = c;
			if (!text && !composer?.quote) return plain;
			return {
				...plain,
				draftStatus: saved?.text === text && !composer?.quote ? "saved" : "editing",
				draftPreview: text
			};
		});
		this.state = next;
		for (const fn of this.listeners) fn();
	}
	retireDisclosure(notice = "") {
		this.patch({
			generation: this.state.generation + 1,
			composers: [],
			viewports: [],
			pendingSends: [],
			notice,
			traces: this.state.traces.map((t) => {
				const value = t.value !== null && typeof t.value === "object" ? t.value : {};
				return {
					...t,
					value: {
						...typeof value.type === "string" ? { type: value.type } : {},
						...typeof value.method === "string" ? { method: value.method } : {},
						...typeof value.request_id === "string" ? { request_id: value.request_id } : {},
						redacted: "Previous disclosure generation retired."
					}
				};
			})
		});
	}
	localAuthorized() {
		const s = this.synthetic.getSnapshot();
		return !this.runtimeLocked && !s.faults.locked && s.session.status === "unlocked" && s.faults.release !== "runtime-blocked" && s.faults.release !== "unqualified";
	}
	trace(source, direction, label, bytes, value) {
		const snap = this.client.snapshot;
		this.patch({
			traces: [...this.state.traces, {
				id: ++this.seq,
				at: Date.now(),
				source,
				direction,
				label,
				bytes,
				value
			}].slice(-300),
			nextRequestId: snap.nextRequestId,
			outstanding: snap.outstanding
		});
	}
	opId() {
		return `90000000-0000-4000-8000-${(++this.opSeq).toString(16).padStart(12, "0")}`;
	}
	fail(error) {
		const text = error instanceof EcipcError ? `${error.code}: ${error.message}` : error instanceof Error ? error.message : String(error);
		this.patch({ notice: text });
		throw error;
	}
	initialize() {
		if (!this.start) this.start = (async () => {
			try {
				await this.client.connect();
				await this.client.request("session.status", {});
				await this.client.request("conversation.list", {
					cursor: null,
					limit: 20
				});
				this.patch({
					ready: true,
					connection: "ready"
				});
				if (this.organizationAuthority && this.localAuthorized() && this.state.selected) await this.selectConversation(this.state.selected);
			} catch (e) {
				this.patch({
					connection: "error",
					notice: String(e)
				});
			}
		})();
		return this.start;
	}
	async selectConversation(id) {
		if (!this.localAuthorized() || !this.state.conversations.some((c) => c.id === id)) {
			if (this.organizationAuthority) throw Error("V24_ADMISSION_DENIED: This conversation is not authorized.");
			return;
		}
		const generation = this.state.generation;
		if (this.organizationAuthority) {
			this.organizationAuthority.selectConversation(id);
			this.patch({ organization: this.organizationAuthority.projection() });
		}
		this.patch({
			selected: id,
			notice: "",
			conversations: this.state.conversations.map((c) => c.id === id ? {
				...c,
				unread: 0
			} : c)
		});
		if (!this.state.ready) return;
		try {
			const item = this.state.conversations.find((c) => c.id === id);
			const result = await this.client.request("message.read", {
				conversation_handle: item.handle,
				message_handle: DEMO_HANDLES.messages.welcome
			});
			await this.client.readStream(result.stream_id);
			if (generation !== this.state.generation || !this.state.conversations.some((c) => c.id === id)) throw Error("V24_ADMISSION_BINDING: Retired message read.");
		} catch (e) {
			if (generation === this.state.generation && this.state.selected === id && this.localAuthorized()) this.patch({ notice: String(e) });
		}
	}
	setComposer(conversation, text, quote, expectedRevision, expectedGeneration = this.state.generation) {
		if (expectedGeneration !== this.state.generation || !this.localAuthorized()) return;
		if (!this.state.conversations.some((c) => c.id === conversation) || this.organizationAuthority && !this.organizationAuthority.canSend(conversation)) return;
		const s = this.synthetic.getSnapshot();
		if (this.state.conversations.find((c) => c.id === conversation)?.kind === "semi-public" && (!s.consent.acknowledged || s.consent.channel !== conversation)) return;
		if (this.organizationAuthority && quote && !this.state.messages.some((m) => m.id === quote.id && m.conversation === conversation)) return;
		const previous = this.state.composers.find((c) => c.conversation === conversation);
		if (expectedRevision !== void 0 && (previous?.revision ?? 0) !== expectedRevision) return;
		const safeQuote = quote ? Object.freeze({
			id: quote.id,
			author: quote.author,
			text: quote.text
		}) : void 0;
		this.patch({ composers: [...this.state.composers.filter((c) => c.conversation !== conversation), {
			conversation,
			text,
			quote: safeQuote,
			revision: (previous?.revision ?? 0) + 1
		}] });
	}
	rememberViewport(conversation, scrollTop, atBottom, expectedGeneration = this.state.generation) {
		if (expectedGeneration !== this.state.generation || !this.localAuthorized() || !this.state.conversations.some((c) => c.id === conversation) || !Number.isFinite(scrollTop)) return;
		const previous = this.state.viewports.find((v) => v.conversation === conversation);
		const top = Math.max(0, scrollTop);
		if (previous?.scrollTop === top && previous.atBottom === atBottom) return;
		this.patch({ viewports: [...this.state.viewports.filter((v) => v.conversation !== conversation), {
			conversation,
			scrollTop: top,
			atBottom
		}] });
	}
	allowed(action = "send", conversation = this.state.selected) {
		const s = this.synthetic.getSnapshot();
		if (!this.localAuthorized()) throw new Error("V24_ADMISSION_BINDING: local disclosure is locked, restricted or bootstrap-only.");
		if (!this.state.conversations.some((c) => c.id === conversation)) throw new Error("V24_ADMISSION_BINDING: conversation is not authorized.");
		if (this.organizationAuthority && !this.organizationAuthority.canSend(conversation)) throw new Error("V24_ADMISSION_DENIED: Your independent Channel permission does not allow sending or composition.");
		if (action === "send" && s.devices.some((d) => d.current && d.status === "retired")) throw new Error("V24_ADMISSION_DENIED: current device is retired; local read does not authorize a new send.");
		if (action === "send" && s.faults.offline) throw new Error("V24_ROLLBACK_PREFLIGHT_REQUIRED: source service unreachable; preserve local draft.");
		if (action === "send" && s.faults.tls === "failed") throw new Error("Transport TLS failed. Sending is blocked.");
		if (action === "send" && (s.faults.release !== "test-only" || s.faults.policy === "stale" || s.faults.ssr === "recovery")) throw new Error("Owner policy blocks this action. Reconcile the named prerequisite.");
		if (this.state.conversations.find((c) => c.id === conversation)?.kind === "semi-public" && (!s.consent.acknowledged || s.consent.channel !== conversation)) throw new Error("Consent requires an owner acknowledgement before sending.");
	}
	async writeDraft(conversation, text, generation) {
		const previousWrite = this.draftWrites.get(conversation);
		const writing = (async () => {
			if (previousWrite) try {
				await previousWrite;
			} catch {}
			if (generation !== this.state.generation) throw new Error("V24_ADMISSION_BINDING: stale draft context was retired.");
			this.allowed("draft", conversation);
			const c = this.state.conversations.find((x) => x.id === conversation);
			const previous = this.state.drafts.find((x) => x.conversation === conversation);
			const result = await this.client.request("draft.save", {
				conversation_handle: c.handle,
				draft_handle: previous?.handle ?? null,
				expected_revision: previous?.revision ?? null,
				text
			});
			if (generation !== this.state.generation) throw new Error("V24_ADMISSION_BINDING: stale draft result discarded after authority change.");
			this.allowed("draft", conversation);
			const draft = {
				handle: result.draft_handle,
				revision: result.revision,
				conversation,
				text
			};
			this.patch({
				drafts: [...this.state.drafts.filter((d) => d.conversation !== conversation), draft],
				...this.state.selected === conversation ? { notice: "send.draft-saved" } : {}
			});
			this.trace("ViewModel", "projection", "send.draft-saved", 0, {
				state: "send.draft-saved",
				icon: "conversation",
				semantic: "neutral",
				encrypted: false,
				qualification: "mock-only"
			});
			return draft;
		})();
		this.draftWrites.set(conversation, writing);
		try {
			return await writing;
		} finally {
			if (this.draftWrites.get(conversation) === writing) this.draftWrites.delete(conversation);
		}
	}
	async saveDraft(text) {
		try {
			await this.writeDraft(this.state.selected, text, this.state.generation);
		} catch (e) {
			this.fail(e);
		}
	}
	async sendMessage(text, quote) {
		const conversation = this.state.selected;
		const generation = this.state.generation;
		const sender = this.organizationAuthority?.principal.accountId;
		const composerRevision = this.state.composers.find((c) => c.conversation === conversation)?.revision ?? 0;
		if (this.state.pendingSends.includes(conversation)) throw new Error("The original send request is still being submitted. Wait for its result.");
		try {
			if (!text.trim()) throw new Error("Enter a new message first.");
			this.allowed("send", conversation);
			if (this.organizationAuthority && quote && !this.state.messages.some((m) => m.id === quote.id && m.conversation === conversation && m.text === quote.text && m.author === quote.author)) throw Error("V24_ADMISSION_BINDING: Reply context is not authorized for this conversation.");
			this.patch({ pendingSends: [...this.state.pendingSends, conversation] });
			const draft = await this.writeDraft(conversation, text, generation);
			if (generation !== this.state.generation) throw new Error("V24_ADMISSION_BINDING: stale send discarded before intent.");
			this.allowed("send", conversation);
			const operationId = this.opId();
			const localId = `send-${this.opSeq}`;
			const sentAt = Date.now() + this.timeOffset;
			const message = {
				id: localId,
				conversation,
				author: this.organizationAuthority?.principal.displayName ?? "You",
				initials: this.organizationAuthority?.principal.initials ?? "AL",
				text,
				time: new Intl.DateTimeFormat("en-GB", {
					hour: "2-digit",
					minute: "2-digit"
				}).format(/* @__PURE__ */ new Date()),
				own: true,
				state: "send.witness-pending",
				operationId,
				sentAt,
				quote: quote ? { ...quote } : void 0
			};
			this.organizationAuthority?.recordMessage(message, sender);
			this.patch({
				messages: [...this.state.messages, message],
				notice: "",
				conversations: this.state.conversations.map((c) => c.id === conversation ? {
					...c,
					preview: text,
					time: message.time,
					activityAt: sentAt,
					latestSendState: "send.witness-pending"
				} : c)
			});
			const result = await this.client.request("message.send", {
				draft_handle: draft.handle,
				draft_revision: draft.revision,
				client_operation_id: operationId
			});
			if (generation !== this.state.generation) throw new Error("V24_ADMISSION_BINDING: stale send response discarded after authority change.");
			this.allowed("draft", conversation);
			const ownerAdmitted = this.mock.operationSnapshot().some((op) => op.handle === result.operation_handle && op.state === "committed");
			const sendState = ownerAdmitted ? "send.source-admitted" : this.synthetic.getSnapshot().faults.backlog ? "send.backlog" : "send.witness-pending";
			if (ownerAdmitted) this.trace("SyntheticOwner", "owner → view", "synthetic source admission", 0, {
				operationId,
				fact: "accepted_by_service",
				delivery_state: "not-asserted",
				scope: "synthetic fixture, not inferred from ECIPC committed"
			});
			this.organizationAuthority?.recordMessage({
				...message,
				operationHandle: result.operation_handle,
				state: sendState
			}, sender);
			this.patch({
				lastOperation: result.operation_handle,
				messages: this.state.messages.map((m) => m.id === localId ? {
					...m,
					operationHandle: result.operation_handle,
					state: sendState
				} : m),
				drafts: this.state.drafts.filter((d) => d.conversation !== conversation),
				conversations: this.state.conversations.map((c) => c.id === conversation ? {
					...c,
					latestSendState: sendState
				} : c)
			});
			this.setComposer(conversation, "", void 0, composerRevision, generation);
		} catch (e) {
			this.fail(e);
		} finally {
			if (generation === this.state.generation) this.patch({ pendingSends: this.state.pendingSends.filter((c) => c !== conversation) });
		}
	}
	async reconcile(id) {
		const m = this.state.messages.find((m) => m.id === id);
		if (!m) return;
		if (!m.operationHandle) throw new Error("Original operation reference is not available yet. Wait for the original result; do not send again.");
		try {
			this.allowed("draft", m.conversation);
			const generation = this.state.generation;
			this.mock.settleOperations();
			const result = await this.client.request("operation.query", { operation_handle: m.operationHandle });
			if (generation !== this.state.generation) throw new Error("V24_ADMISSION_BINDING: stale reconciliation discarded.");
			this.allowed("draft", m.conversation);
			if (result.state === "committed" && this.mock.operationSnapshot().some((op) => op.handle === result.operation_handle && op.state === "committed")) {
				this.trace("SyntheticOwner", "owner → view", "original source admission reconciled", 0, {
					operationId: m.operationId,
					operationHandle: m.operationHandle,
					delivery_state: result.delivery_state,
					newSend: false
				});
				this.organizationAuthority?.recordMessage({
					...m,
					state: "send.source-admitted"
				});
				this.patch({
					messages: this.state.messages.map((row) => row.id === id ? {
						...row,
						state: "send.source-admitted"
					} : row),
					conversations: this.state.conversations.map((c) => c.id === m.conversation ? {
						...c,
						latestSendState: "send.source-admitted"
					} : c),
					notice: "Original operation reconciled. No new send, no re-encryption."
				});
			}
		} catch (e) {
			this.fail(e);
		}
	}
	setHoldSend(value) {
		this.patch({ holdSend: value });
		const f = this.synthetic.getSnapshot().faults;
		this.mock.setFaults({ sendPending: value || f.backlog || f.ssr === "hardened" });
	}
	fastForwardSend() {
		this.timeOffset += 31e3;
		this.trace("ViewModel", "demo clock", "Advance send clock +31 s", 0, { syntheticClock: true });
		this.advance();
	}
	advance() {
		const now = Date.now() + this.timeOffset;
		let changed = false;
		const messages = this.state.messages.map((m) => {
			if ((m.state === "send.witness-pending" || m.state === "send.backlog") && m.sentAt && now - m.sentAt >= 3e4) {
				changed = true;
				const retired = {
					...m,
					state: "send.uncertain"
				};
				this.organizationAuthority?.recordMessage(retired);
				return retired;
			}
			return m;
		});
		if (changed) {
			this.patch({
				messages,
				conversations: this.state.conversations.map((c) => {
					const latest = messages.filter((m) => m.conversation === c.id && m.own).at(-1);
					return latest?.state ? {
						...c,
						latestSendState: latest.state
					} : c;
				})
			});
			this.trace("ViewModel", "projection", "30s → send.uncertain", 0, {
				reEncrypted: false,
				newSend: false
			});
		}
	}
	clearNotice() {
		this.patch({ notice: "" });
	}
	clearTraces() {
		this.patch({ traces: [] });
	}
	async dispatchOwner(action) {
		try {
			await this.initialize();
			const state = this.synthetic.getSnapshot();
			const generation = this.state.generation;
			if (this.organizationAuthority && action.type === "consent-request" && !this.state.conversations.some((c) => c.id === action.channel && c.kind === "semi-public")) throw Error("V24_ADMISSION_DENIED: This disclosure scope is not authorized.");
			let previewText = null;
			if (action.type === "session-existing") {
				this.mock.setFaults({ locked: false });
				const r = await this.client.request("account.login", {
					source_origin: "https://demo.epocanvas.invalid",
					intent: "existing-device"
				});
				this.loginHandle = r.login_handle;
			}
			if (action.type === "pair-begin") {
				this.mock.setFaults({ locked: false });
				const r = await this.client.request("account.login", {
					source_origin: "https://demo.epocanvas.invalid",
					intent: "new-device"
				});
				this.loginHandle = r.login_handle;
			}
			if ((action.type === "pair-finish" || action.type === "pair-drop-result") && state.pairing.stage === "ready" && this.loginHandle) await this.client.request("account.enroll", { login_handle: this.loginHandle });
			if (action.type === "session-lock") await this.client.request("account.lock", {});
			if (action.type === "fault" && action.name === "locked" && action.value === true) await this.client.request("account.lock", {});
			if (action.type === "session-unlock") {
				this.mock.setFaults({ locked: false });
				await this.client.request("account.unlock", {});
			}
			if (action.type === "session-logout") await this.client.request("account.logout", {});
			if (action.type === "session-recover") await this.client.request("account.recover", {
				source_origin: "https://demo.epocanvas.invalid",
				recovery_mode: "registered-recovery"
			});
			if (action.type === "attachment-preview" && state.attachment.stage === "ready" && state.attachment.format === "text") {
				const result = await this.client.request("attachment.open", { attachment_handle: DEMO_HANDLES.attachment });
				previewText = await this.client.readStream(result.stream_id);
				if (generation !== this.state.generation) throw Error("V24_ADMISSION_BINDING: Retired attachment disclosure.");
			}
			if (action.type === "export-confirm" && (state.export.stage === "identity-disclosure" || state.export.stage === "warning" && !state.export.legacy)) await this.client.request("attachment.export", {
				attachment_handle: DEMO_HANDLES.attachment,
				client_operation_id: this.opId()
			});
			if (action.type === "consent-leave" && state.consent.channel && this.organizationAuthority) {
				await this.dispatchTestControl({
					type: "revoke-channel",
					channelId: state.consent.channel
				});
				return;
			}
			if (action.type === "consent-leave" && state.consent.channel) {
				const channel = state.consent.channel;
				const old = this.state.conversations.find((c) => c.id === channel);
				if (old) {
					this.mock.retireTestConversation(old.handle);
					const remaining = this.state.conversations.filter((c) => c.id !== channel);
					this.patch({
						conversations: remaining,
						selected: this.state.selected === channel ? remaining[0]?.id ?? "" : this.state.selected,
						messages: this.state.messages.filter((m) => m.conversation !== channel),
						drafts: this.state.drafts.filter((d) => d.conversation !== channel),
						composers: this.state.composers.filter((c) => c.conversation !== channel),
						viewports: this.state.viewports.filter((v) => v.conversation !== channel),
						pendingSends: this.state.pendingSends.filter((c) => c !== channel),
						traces: []
					});
				}
			}
			await this.synthetic.dispatch(action);
			if (previewText !== null) this.synthetic.publishPreviewText(previewText, state.fence.disclosureGeneration, state.attachment.generation);
			if ((action.type === "session-unlock" || action.type === "session-existing" || action.type === "pair-finish" || action.type === "pair-reconcile" || action.type === "reset-faults") && this.synthetic.getSnapshot().session.status === "unlocked") this.runtimeLocked = false;
			this.patch({});
		} catch (e) {
			this.patch({ notice: e instanceof Error ? e.message : String(e) });
			throw e;
		}
	}
	async dispatchOrganization(action) {
		const generation = this.state.generation;
		await this.initialize();
		if (generation !== this.state.generation || !this.localAuthorized()) throw Error("V24_ADMISSION_BINDING: This organization context was retired.");
		const authority = this.organizationAuthority;
		if (!authority) throw Error("Organization Owner is unavailable in this legacy test profile.");
		if (action.type === "select-independent-channels") {
			authority.selectIndependentChannels();
			this.patch({
				selected: "",
				organization: authority.projection(),
				notice: ""
			});
			return;
		}
		if (action.type === "select-group") {
			authority.selectGroup(action.groupId);
			this.patch({
				selected: "",
				organization: authority.projection(),
				notice: ""
			});
			return;
		}
		if (action.type === "select-space") {
			authority.selectSpace(action.groupId, action.spaceId);
			this.patch({
				selected: "",
				organization: authority.projection(),
				notice: ""
			});
			return;
		}
		if (action.type === "open-contact") {
			const contact = authority.projection().contacts.find((c) => c.id === action.contactId);
			if (!contact?.conversationId || !contact.canStart.allowed) throw Error("V24_ADMISSION_DENIED: This contact is not authorized.");
			await this.selectConversation(contact.conversationId);
			return;
		}
		if (!authority.canRead(action.conversationId)) throw Error("V24_ADMISSION_DENIED: This conversation is not authorized.");
		authority.setPreference(action.conversationId, action.preference, action.value);
		this.patch({ conversations: this.state.conversations.map((c) => c.id === action.conversationId ? {
			...c,
			[action.preference]: action.value
		} : c) });
	}
	async dispatchTestControl(action) {
		const authority = this.organizationAuthority;
		if (!authority) throw Error("This isolated fixture has no organization controls.");
		const switching = action.type === "switch-principal";
		if (switching) {
			for (const message of this.state.messages) if (message.own && (message.state === "send.witness-pending" || message.state === "send.backlog")) {
				const original = this.mock.operationSnapshot().find((op) => op.clientId === message.operationId);
				authority.recordMessage({
					...message,
					state: "send.uncertain",
					operationHandle: message.operationHandle ?? original?.handle
				});
			}
		}
		authority.applyControl(action);
		const admitted = authority.conversations();
		const readable = new Set(admitted.map((c) => c.id));
		this.patch({
			generation: this.state.generation + 1,
			selected: !switching && readable.has(this.state.selected) ? this.state.selected : "",
			conversations: switching ? [] : admitted.map((c) => {
				const old = this.state.conversations.find((row) => row.id === c.id);
				return old ? {
					...c,
					pinned: old.pinned,
					archived: old.archived,
					muted: old.muted
				} : c;
			}),
			organization: switching ? void 0 : authority.projection(),
			messages: switching ? [] : this.state.messages.filter((m) => readable.has(m.conversation)),
			drafts: switching ? [] : this.state.drafts.filter((d) => readable.has(d.conversation)),
			composers: [],
			viewports: [],
			pendingSends: [],
			lastOperation: null,
			traces: [],
			notice: ""
		});
		if (switching) this.mock.switchTestAccount(authority.principal.accountId);
		this.mock.setTestConversations(authority.coreConversations());
		if (switching) {
			this.mock.changeEpoch("account-changed");
			this.synthetic.setTestPrincipal(authority.principal);
			this.runtimeLocked = false;
			const drafts = this.mock.listDrafts().flatMap((d) => {
				const c = admitted.find((c) => c.handle === d.conversation);
				return c ? [{
					handle: d.handle,
					revision: d.revision,
					conversation: c.id,
					text: d.text
				}] : [];
			});
			this.patch({
				selected: admitted[0]?.id ?? "",
				conversations: admitted,
				messages: authority.messages(),
				drafts,
				organization: authority.projection(),
				traces: [],
				notice: ""
			});
		} else {
			this.synthetic.retireTestAuthority();
			this.patch({
				organization: authority.projection(),
				traces: [],
				notice: ""
			});
		}
	}
	async executeCommand(command, context) {
		const clean = sanitizeTerminal(command.trim());
		const output = (lines, kind = "info") => ({
			command: clean,
			lines: lines.map(sanitizeTerminal),
			kind
		});
		const json = context.metadataOnly || /--json\b/.test(clean) || clean.includes("|");
		const high = /account (?:login|unlock|recover)|epocanvas-recovery/.test(clean);
		if (context.ssh && high) return output(["SSH / redirected TTY: high-sensitivity input refused.", "Use the locally attached protected owner TTY. No secret was collected."], "warning");
		if (json && /draft save|message (?:send|read)|account (?:login|unlock|recover)|epocanvas-recovery/.test(clean)) return output(["cli.metadata-only: plaintext/secret action refused in --json or pipe mode.", "Metadata output never silently releases plaintext."], "warning");
		try {
			if (clean === "help" || clean === "epocanvas --help") return output([
				"EpoCanvas / Ubuntu CLI — DEMO / TEST ONLY",
				"help · clear · demo osc52 · demo osc8",
				"epocanvas security status [--json]",
				"epocanvas account login | lock | unlock",
				"epocanvas chat [1|2|3]",
				"epocanvas draft save \"your demo message\"",
				"epocanvas draft list",
				"epocanvas message send [\"your demo message\"]",
				"epocanvas operation status",
				"epocanvas device list",
				"epocanvas backup verify",
				"epocanvas migrate --inspect",
				"epocanvas-recovery verify",
				"Tab completes · Up/Down history · Ctrl+L clears · Ctrl+C cancels input"
			]);
			if (clean === "demo osc52" || clean === "demo osc8") return output([
				"cli.sanitized: control sequence treated as data.",
				sanitizeTerminal(clean.endsWith("52") ? "\x1B]52;c;U0VDUkVU\x07safe visible text" : "\x1B]8;;https://attacker.invalid\x07untrusted label\x1B]8;;\x07"),
				"No clipboard write. No clickable terminal hyperlink."
			], "success");
			if (clean.startsWith("epocanvas security status")) {
				await this.client.request("session.status", {});
				const s = this.synthetic.getSnapshot();
				const axes = {
					Release: "TEST ONLY / UNQUALIFIED",
					TLS: s.faults.offline ? "OFFLINE / NO TLS ASSERTION" : s.faults.tls === "valid" ? "SIMULATED VALID" : "FAILED",
					Session: s.session.status,
					Rollback: "SYNTHETIC / NATIVE NOT QUALIFIED"
				};
				return output(json ? [JSON.stringify(axes, null, 2)] : Object.entries(axes).map(([k, v]) => `${k.padEnd(10)} ${v}`));
			}
			if (clean === "epocanvas account login") {
				await this.owner.dispatch({ type: "session-existing" });
				if (this.synthetic.getSnapshot().session.status !== "unlocked") return output(["Login has not completed. Unlock the local protected owner and resolve its prerequisites. No real credential input."], "warning");
				return output([
					"Protected core TTY (simulated): registered-device proof.",
					"Synthetic login password: [not echoed]",
					"Synthetic TOTP: [not echoed]",
					"Original ceremony completed. No real credential input."
				], "success");
			}
			if (clean === "epocanvas account lock") {
				await this.owner.dispatch({ type: "session-lock" });
				return output(["Local session locked. Disclosure generation invalidated."], "success");
			}
			if (clean === "epocanvas account unlock") {
				await this.owner.dispatch({ type: "session-unlock" });
				if (this.synthetic.getSnapshot().session.status !== "unlocked") return output(["The protected owner still refuses unlock. Resolve the named trust prerequisite."], "warning");
				return output(["Protected core TTY (simulated): second-tier password [not echoed].", "Demo local session unlocked. OS unlock is a separate event."], "success");
			}
			if (/^epocanvas chat(?:\s+[123])?$/.test(clean)) {
				const choice = clean.match(/\s([123])$/)?.[1];
				if (choice) await this.selectConversation(seedConversations[Number(choice) - 1].id);
				else await this.client.request("conversation.list", {
					cursor: null,
					limit: 20
				});
				return output(this.state.conversations.map((c, i) => `${i + 1}  ${c.name.padEnd(21)} ${c.kind}${this.state.selected === c.id ? "  [selected]" : ""}`));
			}
			if (clean.startsWith("epocanvas draft save")) {
				const text = clean.replace(/^epocanvas draft save\s*/, "").replace(/^(["'])([\s\S]*)\1$/, "$2");
				if (!text) return output(["Usage: epocanvas draft save \"demo text\""], "warning");
				await this.saveDraft(text);
				return output(["conversation / neutral — send.draft-saved", "Mock local draft saved. Not sent. No ratchet position consumed."], "success");
			}
			if (clean === "epocanvas draft list") return output(this.state.drafts.length ? this.state.drafts.map((d) => `${d.handle.slice(0, 12)}… revision=${d.revision} conversation=${d.conversation} bytes=${new TextEncoder().encode(d.text).length}`) : ["No saved draft. Local synthetic metadata projection; no draft.list RPC exists."]);
			if (clean.startsWith("epocanvas message send")) {
				const text = clean.replace(/^epocanvas message send\s*/, "").replace(/^(["'])([\s\S]*)\1$/, "$2") || this.state.drafts.find((d) => d.conversation === this.state.selected)?.text || "";
				await this.sendMessage(text);
				return output([
					"Original send operation submitted.",
					"delivery_state = not-asserted",
					"Use epocanvas operation status to reconcile the same operation."
				], "success");
			}
			if (clean === "epocanvas operation status") {
				if (!this.state.lastOperation) return output(["No original operation handle yet."]);
				const r = await this.client.request("operation.query", { operation_handle: this.state.lastOperation });
				return output([JSON.stringify(r, null, 2)]);
			}
			if (clean === "epocanvas device list") return output(this.synthetic.getSnapshot().devices.map((d) => `${d.name.padEnd(22)} ${d.status} ${d.current ? "[current]" : ""} ${d.wipe}`));
			if (clean === "epocanvas backup verify") {
				await this.owner.dispatch({ type: "backup-verify" });
				return output(["Synthetic backup verification started. Progress appears in Backup & restore.", "No real backup archive or recovery key was opened."], "success");
			}
			if (clean === "epocanvas migrate --inspect") {
				await this.owner.dispatch({ type: "migration-inspect" });
				return output([
					"Bounded V7.4 source plan inspected (synthetic).",
					"History bulk import waits for formal NSP.",
					"Old Outbox: unknown → reconcile original operations only. No automatic resend."
				], "success");
			}
			if (clean === "epocanvas-recovery verify") {
				await this.owner.dispatch({ type: "backup-verify" });
				return output(["DEMO recovery verifier: synthetic manifest accepted.", "Recovery material input is disabled. Native verifier qualification: NOT EXECUTED."], "warning");
			}
			return output([`Unknown demo command: ${clean}`, "Type help or press Tab. This terminal never runs an OS shell."], "error");
		} catch (e) {
			return output([e instanceof Error ? e.message : String(e)], "error");
		}
	}
	dispose() {
		this.client.close();
		this.synthetic.dispose();
		this.listeners.clear();
		this.draftWrites.clear();
		this.state = {
			...this.state,
			composers: [],
			viewports: [],
			pendingSends: []
		};
	}
};
var createWorkbench = (options = {}) => new Workbench(options);
// demo-runtime/server/intent.ts
function object(value) {
	if (!value || typeof value !== "object" || Array.isArray(value)) throw Error("Expected a JSON object.");
	return value;
}
function exact(value, required, optional = []) {
	if (required.some((k) => !(k in value)) || Object.keys(value).some((k) => !required.includes(k) && !optional.includes(k))) throw Error("Unknown or missing intent member.");
}
function string(value) {
	if (typeof value !== "string") throw Error("Expected text.");
	return value;
}
function boolean(value) {
	if (typeof value !== "boolean") throw Error("Expected boolean.");
	return value;
}
function choice(value, values) {
	if (!values.includes(value)) throw Error("Value outside closed union.");
}
function quote(value) {
	if (value === void 0) return;
	const q = object(value);
	exact(q, [
		"id",
		"author",
		"text"
	]);
	return {
		id: string(q.id),
		author: string(q.author),
		text: string(q.text)
	};
}
var plainActions = /* @__PURE__ */ new Set([
	"session-existing",
	"session-drop-result",
	"session-reconcile",
	"session-unlock",
	"session-lock",
	"session-recover",
	"session-logout",
	"pair-begin",
	"pair-compare",
	"pair-import",
	"pair-finish",
	"pair-drop-result",
	"pair-reconcile",
	"pair-expire",
	"migration-inspect",
	"migration-new-device",
	"migration-cutover",
	"migration-reconcile",
	"mnemonic-quiz",
	"mnemonic-close",
	"attachment-fetch",
	"attachment-pause",
	"attachment-resume",
	"attachment-cancel",
	"attachment-preview",
	"attachment-close-preview",
	"attachment-unsupported",
	"export-confirm",
	"export-cancel",
	"backup-verify",
	"backup-restore",
	"backup-confirm-restore",
	"shbf-check",
	"mihr-request",
	"reset-faults",
	"consent-confirm",
	"consent-cancel",
	"consent-leave"
]);
var faults = {
	tls: ["valid", "failed"],
	crl: ["current", "expired"],
	release: [
		"test-only",
		"unqualified",
		"update-required",
		"update-rejected",
		"runtime-blocked"
	],
	policy: ["current", "stale"],
	ssr: [
		"standard",
		"hardened",
		"recovery"
	],
	backlog: [true, false],
	uv: [true, false],
	locked: [true, false],
	offline: [true, false]
};
/** This parser validates a TEST harness intent, never an ECIPC method. */
function parseOwner(value) {
	const a = object(value);
	const type = string(a.type);
	if (plainActions.has(type)) {
		exact(a, ["type"]);
		return a;
	}
	switch (type) {
		case "fault":
			exact(a, [
				"type",
				"name",
				"value"
			]);
			if (!Object.hasOwn(faults, string(a.name))) throw Error("Unknown fault");
			choice(a.value, faults[string(a.name)]);
			break;
		case "demo-boundary":
			exact(a, ["type", "attempt"]);
			choice(a.attempt, [
				"production-login",
				"real-key-import",
				"real-credential-input"
			]);
			break;
		case "migration-choice":
			exact(a, ["type", "choice"]);
			choice(a.choice, ["add", "replace"]);
			break;
		case "device-revoke":
		case "device-wipe":
			exact(a, ["type", "id"]);
			string(a.id);
			break;
		case "mnemonic-begin":
			exact(a, ["type", "mode"]);
			choice(a.mode, ["genesis", "review"]);
			break;
		case "mnemonic-answer":
			exact(a, ["type", "correct"]);
			boolean(a.correct);
			break;
		case "source-variant":
			exact(a, ["type", "variant"]);
			choice(a.variant, [
				"verified",
				"revoked",
				"mismatch",
				"partial",
				"absent"
			]);
			break;
		case "export-begin":
			exact(a, ["type", "legacy"]);
			boolean(a.legacy);
			break;
		case "consent-request":
			exact(a, ["type", "channel"]);
			if (string(a.channel).length > 256) throw Error("Disclosure scope exceeds limit.");
			break;
		case "unqualified-intent":
			exact(a, ["type", "flow"]);
			choice(a.flow, ["dasw", "asset_consent"]);
			break;
		default: throw Error("Unknown Owner action.");
	}
	return a;
}
function parseIntent(value) {
	const a = object(value);
	const type = string(a.type);
	switch (type) {
		case "select-conversation":
		case "reconcile":
			exact(a, ["type", "id"]);
			string(a.id);
			break;
		case "compose":
			exact(a, [
				"type",
				"conversation",
				"text"
			], ["quote"]);
			string(a.conversation);
			string(a.text);
			quote(a.quote);
			break;
		case "save-draft":
			exact(a, ["type", "text"]);
			string(a.text);
			break;
		case "send-message":
			exact(a, ["type", "text"], ["quote"]);
			string(a.text);
			quote(a.quote);
			break;
		case "owner":
			exact(a, ["type", "action"]);
			return {
				type,
				action: parseOwner(a.action)
			};
		case "organization":
			exact(a, ["type", "action"]);
			return {
				type,
				action: parseOrganization(a.action)
			};
		case "clear-notice":
		case "advance-send-clock":
			exact(a, ["type"]);
			break;
		case "hold-send":
			exact(a, ["type", "value"]);
			boolean(a.value);
			break;
		default: throw Error("Unknown test intent. No arbitrary commands are accepted.");
	}
	return a;
}
/** Local/product organization intentions. These never become new ECIPC methods. */
function parseOrganization(value) {
	const a = object(value);
	switch (string(a.type)) {
		case "select-independent-channels":
			exact(a, ["type"]);
			break;
		case "select-group":
			exact(a, ["type", "groupId"]);
			string(a.groupId);
			break;
		case "select-space":
			exact(a, [
				"type",
				"groupId",
				"spaceId"
			]);
			string(a.groupId);
			if (a.spaceId !== null) string(a.spaceId);
			break;
		case "open-contact":
			exact(a, ["type", "contactId"]);
			string(a.contactId);
			break;
		case "conversation-preference":
			exact(a, [
				"type",
				"conversationId",
				"preference",
				"value"
			]);
			string(a.conversationId);
			choice(a.preference, [
				"pinned",
				"archived",
				"muted"
			]);
			boolean(a.value);
			break;
		default: throw Error("Unknown organization intent.");
	}
	if (Object.values(a).some((v) => typeof v === "string" && v.length > 256)) throw Error("Organization identifier exceeds limit.");
	return a;
}
/** Separate test-control token is required. Not part of ProductServices or the normal intent endpoint. */
function parseOrganizationControl(value) {
	const a = object(value);
	const type = string(a.type);
	if (type === "switch-principal") {
		exact(a, ["type", "principalId"]);
		choice(a.principalId, [
			"alex",
			"maya",
			"sam"
		]);
	} else if (type === "revoke-channel") {
		exact(a, ["type", "channelId"], ["principalId"]);
		if (string(a.channelId).length > 256) throw Error("Identifier exceeds limit.");
		if (a.principalId !== void 0) choice(a.principalId, [
			"alex",
			"maya",
			"sam"
		]);
	} else throw Error("Unknown isolated organization control.");
	return a;
}
// demo-runtime/server/application.ts
var qualification = "SYNTHETIC-BACKEND-ONLY";
var TTL = 9e5;
var BODY_LIMIT = 65536;
function opaque() {
	return Array.from(crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(32)), (b) => b.toString(16).padStart(2, "0")).join("");
}
function equal(a, b) {
	if (a.length !== b.length) return false;
	let difference = 0;
	for (let i = 0; i < a.length; i++) difference |= a.charCodeAt(i) ^ b.charCodeAt(i);
	return difference === 0;
}
var json = (value, status = 200) => new Response(JSON.stringify(value), {
	status,
	headers: {
		"Content-Type": "application/json; charset=utf-8",
		"Cache-Control": "no-store",
		"X-Content-Type-Options": "nosniff",
		"Referrer-Policy": "no-referrer"
	}
});
var error = (status, code, message) => json({
	error: {
		code,
		message
	},
	qualification
}, status);
/** Isolated application-service process. Its HTTP protocol is never ECIPC/1. */
var TestApplicationServer = class {
	build;
	now;
	sessions = /* @__PURE__ */ new Map();
	constructor(build, now = Date.now) {
		this.build = build;
		this.now = now;
	}
	envelope(s) {
		return {
			snapshot: s.services.getSnapshot(),
			owner: s.services.owner.getSnapshot(),
			revision: s.revision,
			build: this.build,
			qualification
		};
	}
	active(s) {
		return this.sessions.get(s.id) === s && s.expiresAt > this.now();
	}
	close(s) {
		if (this.sessions.get(s.id) !== s) return;
		s.unsub();
		s.services.dispose();
		this.sessions.delete(s.id);
		for (const fn of s.listeners) fn();
		s.listeners.clear();
		s.token = "";
		s.controlToken = null;
	}
	tick() {
		for (const s of this.sessions.values()) if (s.expiresAt <= this.now()) this.close(s);
		else {
			s.services.owner.tick();
			s.services.advance();
		}
	}
	dispose() {
		for (const s of this.sessions.values()) this.close(s);
	}
	get sessionCount() {
		return this.sessions.size;
	}
	async body(req) {
		if (!req.headers.get("content-type")?.startsWith("application/json")) throw Error("JSON content type required.");
		if (Number(req.headers.get("content-length") ?? 0) > BODY_LIMIT) throw Error("Request exceeds bounded test API limit.");
		if (!req.body) throw Error("JSON body required.");
		const reader = req.body.getReader();
		let count = 0;
		const chunks = [];
		try {
			for (;;) {
				const { done, value } = await reader.read();
				if (done) break;
				count += value.length;
				if (count > BODY_LIMIT) {
					await reader.cancel();
					throw Error("Request exceeds bounded test API limit.");
				}
				chunks.push(value);
			}
		} finally {
			reader.releaseLock();
		}
		const bytes = new Uint8Array(count);
		let offset = 0;
		for (const chunk of chunks) {
			bytes.set(chunk, offset);
			offset += chunk.length;
		}
		return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
	}
	async fetch(req) {
		const url = new URL(req.url);
		const origin = req.headers.get("origin");
		if (origin && origin !== url.origin) return error(403, "TEST_ORIGIN_REFUSED", "Cross-origin test service access is disabled.");
		if (req.headers.get("sec-fetch-site") === "cross-site") return error(403, "TEST_ORIGIN_REFUSED", "Cross-site access is disabled.");
		this.tick();
		if (url.pathname === "/v1/health" && req.method === "GET") return json({
			...this.build,
			profile: "synthetic",
			qualification
		});
		if (url.pathname === "/v1/sessions" && req.method === "POST") {
			let body;
			try {
				body = await this.body(req);
			} catch (e) {
				return error(400, "TEST_SCHEMA", String(e));
			}
			if (!body || typeof body !== "object" || Array.isArray(body)) return error(400, "TEST_SCHEMA", "Expected session configuration.");
			const config = body;
			if (Object.keys(config).some((k) => ![
				"profile",
				"fixture",
				"testControls"
			].includes(k)) || config.profile !== "synthetic" || ![
				"standard",
				"empty",
				"community"
			].includes(String(config.fixture ?? "standard")) || config.testControls !== void 0 && typeof config.testControls !== "boolean") return error(403, "TEST_PROFILE_ONLY", "Only explicitly synthetic test sessions are available. Production is not a test profile.");
			if (this.sessions.size >= 32) return error(429, "TEST_CAPACITY", "Test session capacity reached; wait for an idle session to expire.");
			const services = createWorkbench({ fixture: config.fixture === "community" ? "community" : config.fixture === "empty" ? "empty" : "standard" });
			const s = {
				id: opaque(),
				token: opaque(),
				controlToken: config.testControls === true ? opaque() : null,
				services,
				revision: 1,
				expiresAt: this.now() + TTL,
				listeners: /* @__PURE__ */ new Set(),
				unsub: () => {},
				busy: false,
				controlBusy: false,
				requests: 0,
				windowStart: this.now()
			};
			const notify = () => {
				s.revision++;
				for (const fn of s.listeners) fn();
			};
			const off1 = services.subscribe(notify), off2 = services.owner.subscribe(notify);
			s.unsub = () => {
				off1();
				off2();
			};
			this.sessions.set(s.id, s);
			await services.initialize();
			if (!services.getSnapshot().ready) {
				this.close(s);
				return error(503, "TEST_START_FAILED", "The actual test application did not initialize.");
			}
			return json({
				...this.envelope(s),
				sessionId: s.id,
				sessionToken: s.token,
				...s.controlToken ? { controlToken: s.controlToken } : {},
				expiresAt: s.expiresAt
			}, 201);
		}
		const match = url.pathname.match(/^\/v1\/sessions\/([a-f0-9]{64})(?:\/(intents|events|controls))?$/);
		if (!match) return error(404, "TEST_ROUTE", "No such test endpoint.");
		const s = this.sessions.get(match[1]);
		if (!s || match[2] === "controls" && !s.controlToken || !equal(req.headers.get("authorization") ?? "", `Bearer ${match[2] === "controls" ? s.controlToken : s.token}`)) return error(401, "TEST_SESSION", "Session missing, expired, or unauthorized. Reconnect explicitly; no automatic operation replay.");
		s.expiresAt = this.now() + TTL;
		if (this.now() - s.windowStart >= 6e4) {
			s.windowStart = this.now();
			s.requests = 0;
		}
		if (++s.requests > 600) return error(429, "TEST_RATE", "Bounded test request rate exceeded.");
		if (req.method === "DELETE" && !match[2]) {
			this.close(s);
			return new Response(null, { status: 204 });
		}
		if (req.method === "GET" && !match[2]) return json(this.envelope(s));
		if (req.method === "GET" && match[2] === "events") {
			if (s.listeners.size >= 4) return error(429, "TEST_SUBSCRIBERS", "At most four event subscribers per test session.");
			let off = () => {};
			const stream = new ReadableStream({
				start: (controller) => {
					const send = () => {
						if (!this.sessions.has(s.id)) {
							off();
							try {
								controller.close();
							} catch {}
							return;
						}
						if ((controller.desiredSize ?? 0) <= 0) {
							off();
							controller.error(Error("Slow event reader; fetch a current snapshot."));
							return;
						}
						controller.enqueue(new TextEncoder().encode(`event: snapshot\ndata: ${JSON.stringify(this.envelope(s))}\n\n`));
					};
					off = () => s.listeners.delete(send);
					s.listeners.add(send);
					req.signal.addEventListener("abort", () => {
						off();
						try {
							controller.close();
						} catch {}
					}, { once: true });
					send();
				},
				cancel: () => off()
			});
			return new Response(stream, { headers: {
				"Content-Type": "text/event-stream",
				"Cache-Control": "no-store",
				"X-Content-Type-Options": "nosniff"
			} });
		}
		if (req.method === "POST" && match[2] === "controls") {
			if (s.controlBusy) return error(409, "TEST_BUSY", "Another isolated authority control is executing.");
			s.controlBusy = true;
			try {
				let action;
				try {
					action = parseOrganizationControl(await this.body(req));
				} catch (e) {
					return error(400, "TEST_SCHEMA", e instanceof Error ? e.message : String(e));
				}
				if (!this.active(s) || req.signal.aborted) return error(401, "TEST_SESSION", "Control session retired.");
				await s.services.testControl.dispatch(action);
				if (!this.active(s) || req.signal.aborted) return error(401, "TEST_SESSION", "Control result retired.");
				return json(this.envelope(s));
			} catch {
				return error(409, "TEST_CONTROL_REJECTED", "The isolated authority rejected this control.");
			} finally {
				s.controlBusy = false;
			}
		}
		if (req.method === "POST" && match[2] === "intents") {
			if (s.busy) return error(409, "TEST_BUSY", "Another intent is executing. Do not replay a send automatically.");
			s.busy = true;
			const admittedGeneration = s.services.getSnapshot().generation;
			try {
				let intent;
				try {
					intent = parseIntent(await this.body(req));
				} catch (e) {
					return error(400, "TEST_SCHEMA", e instanceof Error ? e.message : String(e));
				}
				if (!this.active(s) || req.signal.aborted) return error(401, "TEST_SESSION", "Test session retired while the intent was pending. Reconnect explicitly; no operation was replayed.");
				const p = s.services;
				if (p.getSnapshot().generation !== admittedGeneration) return error(409, "TEST_CONTEXT_RETIRED", "Authority changed while the original intent body was pending. This operation was not executed.");
				const expectedGeneration = req.headers.get("x-epocanvas-test-generation");
				const expectedConversation = req.headers.get("x-epocanvas-test-conversation");
				if (expectedGeneration !== null && (!/^[1-9][0-9]*$/.test(expectedGeneration) || !Number.isSafeInteger(Number(expectedGeneration))) || expectedConversation !== null && (expectedGeneration === null || expectedConversation.length > 256)) return error(400, "TEST_SCHEMA", "Invalid test projection precondition.");
				const current = p.getSnapshot();
				if (expectedGeneration !== null && Number(expectedGeneration) !== current.generation || expectedConversation !== null && expectedConversation !== current.selected) return error(409, "TEST_CONTEXT_RETIRED", "The original conversation or disclosure generation changed. Review the current context; this operation was not executed.");
				switch (intent.type) {
					case "select-conversation":
						if (!p.getSnapshot().conversations.some((c) => c.id === intent.id)) return error(403, "TEST_CONTEXT", "Conversation is unavailable in this disclosure generation.");
						await p.selectConversation(intent.id);
						break;
					case "compose":
						p.setComposer(intent.conversation, intent.text, intent.quote);
						break;
					case "save-draft":
						await p.saveDraft(intent.text);
						break;
					case "send-message":
						if (p.getSnapshot().messages.filter((message) => message.operationId).length >= 400) return error(429, "TEST_CAPACITY", "Session message budget reached. Reset the isolated test session.");
						await p.sendMessage(intent.text, intent.quote);
						break;
					case "reconcile":
						await p.reconcile(intent.id);
						break;
					case "owner":
						await p.owner.dispatch(intent.action);
						break;
					case "organization":
						await p.organization.dispatch(intent.action);
						break;
					case "clear-notice":
						p.clearNotice();
						break;
					case "hold-send":
						p.setHoldSend(intent.value);
						break;
					case "advance-send-clock": p.fastForwardSend();
				}
				if (!this.active(s) || req.signal.aborted) return error(401, "TEST_SESSION", "Test session retired before its result could be disclosed. Reconnect explicitly; do not replay an uncertain operation.");
				return json(this.envelope(s));
			} catch (e) {
				return error(e instanceof EcipcError && e.code === "V25_IPC_LIMIT" ? 413 : 409, e instanceof EcipcError ? e.code : "TEST_INTENT_REJECTED", e instanceof Error ? e.message : String(e));
			} finally {
				s.busy = false;
			}
		}
		return error(405, "TEST_METHOD", "Method not accepted.");
	}
};
// demo-runtime/server/node.ts
var args = process.argv.slice(2);
function argument(name, fallback) {
	const i = args.indexOf(name);
	return i >= 0 ? args[i + 1] ?? fallback : fallback;
}
if (args.some((arg, i) => i % 2 === 0 && !["--port", "--static"].includes(arg))) {
	process.stderr.write("Usage: node test-server.mjs [--port 47831] [--static /absolute/site-build]\n");
	process.exit(64);
}
var port = Number(argument("--port", "47831"));
if (!Number.isInteger(port) || port < 1024 || port > 65535) throw Error("Port must be 1024..65535");
var assets = resolve(argument("--static", "dist"));
var build = {
	"version": "2.2.0",
	"commit": "9e46420f96307bad1cd7efa2c3d90857bc7d5a76",
	"checkoutCommit": "9e46420f96307bad1cd7efa2c3d90857bc7d5a76",
	"sourceDirty": false,
	"sourceFingerprint": "f7df1750d88de095f5b0f573faf1fdd917202b7f4ff3e5cd385afc203b89479e",
	"fingerprintScope": "authored-all-products-site-runtime-v1",
	"provenanceMode": "checkout",
	"recordedFingerprintMatches": false,
	"buildId": "eccp-v8-product-2.2.0+9e46420f9630",
	"profile": "test-only",
	"qualification": "SYNTHETIC-BACKEND-ONLY",
	"productionWeb": "BLOCKED_BY_R29_NC003",
	os: `${process.platform}/${process.arch}`
};
var app = new TestApplicationServer(build);
var mime = {
	".html": "text/html; charset=utf-8",
	".js": "application/javascript",
	".mjs": "application/javascript",
	".css": "text/css",
	".svg": "image/svg+xml",
	".json": "application/json",
	".png": "image/png",
	".zip": "application/zip",
	".md": "text/plain; charset=utf-8",
	".txt": "text/plain; charset=utf-8"
};
var server = createServer(async (req, res) => {
	try {
		if (![
			`127.0.0.1:${port}`,
			`localhost:${port}`,
			`10.0.2.2:${port}`
		].includes(req.headers.host ?? "")) {
			res.writeHead(403);
			res.end("Loopback Host required");
			return;
		}
		const origin = `http://${req.headers.host}`;
		const url = new URL(req.url ?? "/", origin);
		if (url.pathname.startsWith("/v1/")) {
			const abort = new AbortController();
			req.on("aborted", () => abort.abort());
			res.on("close", () => abort.abort());
			const request = new Request(url, {
				method: req.method,
				headers: req.headers,
				signal: abort.signal,
				...req.method === "GET" || req.method === "HEAD" ? {} : {
					body: Readable.toWeb(req),
					duplex: "half"
				}
			});
			const response = await app.fetch(request);
			res.writeHead(response.status, Object.fromEntries(response.headers));
			if (response.body) Readable.fromWeb(response.body).pipe(res);
			else res.end();
			return;
		}
		if (req.method !== "GET" && req.method !== "HEAD") {
			res.writeHead(405);
			res.end();
			return;
		}
		let file = resolve(assets, `.${decodeURIComponent(url.pathname)}`);
		if (file !== assets && !file.startsWith(assets + sep)) {
			res.writeHead(403);
			res.end();
			return;
		}
		try {
			if ((await stat(file)).isDirectory()) file = resolve(file, "index.html");
			await stat(file);
		} catch {
			file = resolve(assets, url.pathname.startsWith("/web/") ? "web/index.html" : "index.html");
		}
		const data = await readFile(file);
		res.writeHead(200, {
			"Content-Type": mime[extname(file)] ?? "application/octet-stream",
			"X-Content-Type-Options": "nosniff",
			"Cache-Control": "no-store"
		});
		res.end(req.method === "HEAD" ? void 0 : data);
	} catch {
		if (!res.headersSent) res.writeHead(500, { "Content-Type": "application/json" });
		res.end(JSON.stringify({ error: {
			code: "TEST_RUNTIME",
			message: "Test runtime failed; no operation was replayed."
		} }));
	}
});
var timer = setInterval(() => app.tick(), 250);
timer.unref();
server.listen(port, "127.0.0.1", () => process.stdout.write(JSON.stringify({
	event: "test-runtime-ready",
	...build,
	url: `http://127.0.0.1:${port}`,
	qualification: "SYNTHETIC-BACKEND-ONLY",
	memoryOnly: true
}) + "\n"));
var stop = () => {
	clearInterval(timer);
	app.dispose();
	server.close(() => process.exit(0));
};
process.once("SIGTERM", stop);
process.once("SIGINT", stop);
export {};
