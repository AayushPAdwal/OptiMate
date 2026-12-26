import { createRequire as e } from "node:module";
import { BrowserWindow as t, app as n, dialog as r, ipcMain as i, shell as a } from "electron";
import { access as o, copyFile as s, mkdir as c, readFile as l, writeFile as u } from "node:fs/promises";
import { execFile as d } from "node:child_process";
import * as f from "xlsx";
import { randomBytes as p, randomUUID as m, scrypt as h, timingSafeEqual as g } from "node:crypto";
import { promisify as _ } from "node:util";
import { PrismaBetterSqlite3 as v } from "@prisma/adapter-better-sqlite3";
import * as y from "node:path";
import { dirname as b, extname as x, join as S, resolve as C } from "node:path";
import { fileURLToPath as ee } from "node:url";
import { mkdirSync as w } from "node:fs";
import T from "better-sqlite3";
// \0rolldown/runtime.js
var E = Object.create, D = Object.defineProperty, O = Object.getOwnPropertyDescriptor, te = Object.getOwnPropertyNames, k = Object.getPrototypeOf, A = Object.prototype.hasOwnProperty, ne = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), re = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = te(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !A.call(e, s) && s !== n && D(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = O(t, s)) || r.enumerable
	});
	return e;
}, ie = (e, t, n) => (n = e == null ? {} : E(k(e)), re(t || !e || !e.__esModule || !A.call(e, "default") ? D(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), ae = /* @__PURE__ */ e(import.meta.url), j = /* @__PURE__ */ ne(((e, t) => {
	var n = Object.defineProperty, r = Object.getOwnPropertyDescriptor, i = Object.getOwnPropertyNames, a = Object.prototype.hasOwnProperty, o = (e, t) => {
		for (var r in t) n(e, r, {
			get: t[r],
			enumerable: !0
		});
	}, s = (e, t, o, s) => {
		if (t && typeof t == "object" || typeof t == "function") for (let c of i(t)) !a.call(e, c) && c !== o && n(e, c, {
			get: () => t[c],
			enumerable: !(s = r(t, c)) || s.enumerable
		});
		return e;
	}, c = (e) => s(n({}, "__esModule", { value: !0 }), e), l = {};
	o(l, {
		AnyNull: () => k,
		AnyNullClass: () => E,
		DbNull: () => O,
		DbNullClass: () => w,
		Decimal: () => At,
		JsonNull: () => te,
		JsonNullClass: () => T,
		NullTypes: () => D,
		ObjectEnumValue: () => S,
		PrismaClientInitializationError: () => f,
		PrismaClientKnownRequestError: () => p,
		PrismaClientRustError: () => g,
		PrismaClientRustPanicError: () => _,
		PrismaClientUnknownRequestError: () => v,
		PrismaClientValidationError: () => y,
		Sql: () => jt,
		empty: () => Nt,
		hasBatchIndex: () => u,
		isAnyNull: () => ie,
		isDbNull: () => ne,
		isJsonNull: () => re,
		isObjectEnumValue: () => A,
		join: () => K,
		raw: () => Mt,
		sql: () => Pt
	}), t.exports = c(l);
	function u(e) {
		return typeof e.batchRequestIdx == "number";
	}
	function d(e, t) {
		Object.defineProperty(e, "name", {
			value: t,
			configurable: !0
		});
	}
	var f = class e extends Error {
		clientVersion;
		errorCode;
		retryable;
		constructor(t, n, r) {
			super(t), this.name = "PrismaClientInitializationError", this.clientVersion = n, this.errorCode = r, Error.captureStackTrace(e);
		}
		get [Symbol.toStringTag]() {
			return "PrismaClientInitializationError";
		}
	};
	d(f, "PrismaClientInitializationError");
	var p = class extends Error {
		code;
		meta;
		clientVersion;
		batchRequestIdx;
		constructor(e, { code: t, clientVersion: n, meta: r, batchRequestIdx: i }) {
			super(e), this.name = "PrismaClientKnownRequestError", this.code = t, this.clientVersion = n, this.meta = r, Object.defineProperty(this, "batchRequestIdx", {
				value: i,
				enumerable: !1,
				writable: !0
			});
		}
		get [Symbol.toStringTag]() {
			return "PrismaClientKnownRequestError";
		}
	};
	d(p, "PrismaClientKnownRequestError");
	function m(e) {
		if (e.fields?.message) {
			let t = e.fields?.message;
			return e.fields?.file && (t += ` in ${e.fields.file}`, e.fields?.line && (t += `:${e.fields.line}`), e.fields?.column && (t += `:${e.fields.column}`)), e.fields?.reason && (t += `
${e.fields?.reason}`), t;
		}
		return "Unknown error";
	}
	function h(e) {
		return e.fields?.message === "PANIC";
	}
	var g = class extends Error {
		clientVersion;
		_isPanic;
		constructor({ clientVersion: e, error: t }) {
			let n = m(t);
			super(n ?? "Unknown error"), this._isPanic = h(t), this.clientVersion = e;
		}
		get [Symbol.toStringTag]() {
			return "PrismaClientRustError";
		}
		isPanic() {
			return this._isPanic;
		}
	};
	d(g, "PrismaClientRustError");
	var _ = class extends Error {
		clientVersion;
		constructor(e, t) {
			super(e), this.name = "PrismaClientRustPanicError", this.clientVersion = t;
		}
		get [Symbol.toStringTag]() {
			return "PrismaClientRustPanicError";
		}
	};
	d(_, "PrismaClientRustPanicError");
	var v = class extends Error {
		clientVersion;
		batchRequestIdx;
		constructor(e, { clientVersion: t, batchRequestIdx: n }) {
			super(e), this.name = "PrismaClientUnknownRequestError", this.clientVersion = t, Object.defineProperty(this, "batchRequestIdx", {
				value: n,
				writable: !0,
				enumerable: !1
			});
		}
		get [Symbol.toStringTag]() {
			return "PrismaClientUnknownRequestError";
		}
	};
	d(v, "PrismaClientUnknownRequestError");
	var y = class extends Error {
		name = "PrismaClientValidationError";
		clientVersion;
		constructor(e, { clientVersion: t }) {
			super(e), this.clientVersion = t;
		}
		get [Symbol.toStringTag]() {
			return "PrismaClientValidationError";
		}
	};
	d(y, "PrismaClientValidationError");
	var b = Symbol(), x = Symbol.for("prisma.objectEnumValue"), S = class {
		[x] = !0;
		#e;
		constructor(e) {
			this.#e = e === b ? `Prisma.${this._getName()}` : `new Prisma.${this._getNamespace()}.${this._getName()}()`;
		}
		_getName() {
			return this.constructor.name;
		}
		toString() {
			return this.#e;
		}
	};
	function C(e, t) {
		Object.defineProperty(e, "name", {
			value: t,
			configurable: !0
		});
	}
	var ee = class extends S {
		_getNamespace() {
			return "NullTypes";
		}
	}, w = class extends ee {};
	C(w, "DbNull");
	var T = class extends ee {};
	C(T, "JsonNull");
	var E = class extends ee {};
	C(E, "AnyNull");
	var D = {
		DbNull: w,
		JsonNull: T,
		AnyNull: E
	}, O = new w(b), te = new T(b), k = new E(b);
	function A(e) {
		return typeof e == "object" && !!e && e[x] === !0;
	}
	function ne(e) {
		return e === O;
	}
	function re(e) {
		return e === te;
	}
	function ie(e) {
		return e === k;
	}
	var ae = 9e15, j = 1e9, oe = "0123456789abcdef", se = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", ce = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", le = {
		precision: 20,
		rounding: 4,
		modulo: 1,
		toExpNeg: -7,
		toExpPos: 21,
		minE: -ae,
		maxE: ae,
		crypto: !1
	}, ue, de, M = !0, fe = "[DecimalError] ", pe = fe + "Invalid argument: ", me = fe + "Precision limit exceeded", he = fe + "crypto unavailable", N = "[object Decimal]", P = Math.floor, F = Math.pow, ge = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, _e = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, ve = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, ye = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, I = 1e7, L = 7, be = 9007199254740991, xe = se.length - 1, Se = ce.length - 1, R = { toStringTag: N };
	R.absoluteValue = R.abs = function() {
		var e = new this.constructor(this);
		return e.s < 0 && (e.s = 1), H(e);
	}, R.ceil = function() {
		return H(new this.constructor(this), this.e + 1, 2);
	}, R.clampedTo = R.clamp = function(e, t) {
		var n, r = this, i = r.constructor;
		if (e = new i(e), t = new i(t), !e.s || !t.s) return new i(NaN);
		if (e.gt(t)) throw Error(pe + t);
		return n = r.cmp(e), n < 0 ? e : r.cmp(t) > 0 ? t : new i(r);
	}, R.comparedTo = R.cmp = function(e) {
		var t, n, r, i, a = this, o = a.d, s = (e = new a.constructor(e)).d, c = a.s, l = e.s;
		if (!o || !s) return !c || !l ? NaN : c === l ? o === s ? 0 : !o ^ c < 0 ? 1 : -1 : c;
		if (!o[0] || !s[0]) return o[0] ? c : s[0] ? -l : 0;
		if (c !== l) return c;
		if (a.e !== e.e) return a.e > e.e ^ c < 0 ? 1 : -1;
		for (r = o.length, i = s.length, t = 0, n = r < i ? r : i; t < n; ++t) if (o[t] !== s[t]) return o[t] > s[t] ^ c < 0 ? 1 : -1;
		return r === i ? 0 : r > i ^ c < 0 ? 1 : -1;
	}, R.cosine = R.cos = function() {
		var e, t, n = this, r = n.constructor;
		return n.d ? n.d[0] ? (e = r.precision, t = r.rounding, r.precision = e + Math.max(n.e, n.sd()) + L, r.rounding = 1, n = Te(r, Ve(r, n)), r.precision = e, r.rounding = t, H(de == 2 || de == 3 ? n.neg() : n, e, t, !0)) : new r(1) : new r(NaN);
	}, R.cubeRoot = R.cbrt = function() {
		var e, t, n, r, i, a, o, s, c, l, u = this, d = u.constructor;
		if (!u.isFinite() || u.isZero()) return new d(u);
		for (M = !1, a = u.s * F(u.s * u, 1 / 3), !a || Math.abs(a) == 1 / 0 ? (n = Ce(u.d), e = u.e, (a = (e - n.length + 1) % 3) && (n += a == 1 || a == -2 ? "0" : "00"), a = F(n, 1 / 3), e = P((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), a == 1 / 0 ? n = "5e" + e : (n = a.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + e), r = new d(n), r.s = u.s) : r = new d(a.toString()), o = (e = d.precision) + 3;;) if (s = r, c = s.times(s).times(s), l = c.plus(u), r = V(l.plus(u).times(s), l.plus(c), o + 2, 1), Ce(s.d).slice(0, o) === (n = Ce(r.d)).slice(0, o)) {
			if (n = n.slice(o - 3, o + 1), n == "9999" || !i && n == "4999") {
				if (!i && (H(s, e + 1, 0), s.times(s).times(s).eq(u))) {
					r = s;
					break;
				}
				o += 4, i = 1;
			} else {
				(!+n || !+n.slice(1) && n.charAt(0) == "5") && (H(r, e + 1, 1), t = !r.times(r).times(r).eq(u));
				break;
			}
		}
		return M = !0, H(r, e, d.rounding, t);
	}, R.decimalPlaces = R.dp = function() {
		var e, t = this.d, n = NaN;
		if (t) {
			if (e = t.length - 1, n = (e - P(this.e / L)) * L, e = t[e], e) for (; e % 10 == 0; e /= 10) n--;
			n < 0 && (n = 0);
		}
		return n;
	}, R.dividedBy = R.div = function(e) {
		return V(this, new this.constructor(e));
	}, R.dividedToIntegerBy = R.divToInt = function(e) {
		var t = this, n = t.constructor;
		return H(V(t, new n(e), 0, 1, 1), n.precision, n.rounding);
	}, R.equals = R.eq = function(e) {
		return this.cmp(e) === 0;
	}, R.floor = function() {
		return H(new this.constructor(this), this.e + 1, 3);
	}, R.greaterThan = R.gt = function(e) {
		return this.cmp(e) > 0;
	}, R.greaterThanOrEqualTo = R.gte = function(e) {
		var t = this.cmp(e);
		return t == 1 || t === 0;
	}, R.hyperbolicCosine = R.cosh = function() {
		var e, t, n, r, i, a = this, o = a.constructor, s = new o(1);
		if (!a.isFinite()) return new o(a.s ? 1 / 0 : NaN);
		if (a.isZero()) return s;
		n = o.precision, r = o.rounding, o.precision = n + Math.max(a.e, a.sd()) + 4, o.rounding = 1, i = a.d.length, i < 32 ? (e = Math.ceil(i / 3), t = (1 / Be(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), a = ze(o, 1, a.times(t), new o(1), !0);
		for (var c, l = e, u = new o(8); l--;) c = a.times(a), a = s.minus(c.times(u.minus(c.times(u))));
		return H(a, o.precision = n, o.rounding = r, !0);
	}, R.hyperbolicSine = R.sinh = function() {
		var e, t, n, r, i = this, a = i.constructor;
		if (!i.isFinite() || i.isZero()) return new a(i);
		if (t = a.precision, n = a.rounding, a.precision = t + Math.max(i.e, i.sd()) + 4, a.rounding = 1, r = i.d.length, r < 3) i = ze(a, 2, i, i, !0);
		else {
			e = 1.4 * Math.sqrt(r), e = e > 16 ? 16 : e | 0, i = i.times(1 / Be(5, e)), i = ze(a, 2, i, i, !0);
			for (var o, s = new a(5), c = new a(16), l = new a(20); e--;) o = i.times(i), i = i.times(s.plus(o.times(c.times(o).plus(l))));
		}
		return a.precision = t, a.rounding = n, H(i, t, n, !0);
	}, R.hyperbolicTangent = R.tanh = function() {
		var e, t, n = this, r = n.constructor;
		return n.isFinite() ? n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + 7, r.rounding = 1, V(n.sinh(), n.cosh(), r.precision = e, r.rounding = t)) : new r(n.s);
	}, R.inverseCosine = R.acos = function() {
		var e = this, t = e.constructor, n = e.abs().cmp(1), r = t.precision, i = t.rounding;
		return n === -1 ? e.isZero() ? Oe(t, r + 4, i).times(.5) : (t.precision = r + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = r, t.rounding = i, e.times(2)) : n === 0 ? e.isNeg() ? Oe(t, r, i) : new t(0) : new t(NaN);
	}, R.inverseHyperbolicCosine = R.acosh = function() {
		var e, t, n = this, r = n.constructor;
		return n.lte(1) ? new r(n.eq(1) ? 0 : NaN) : n.isFinite() ? (e = r.precision, t = r.rounding, r.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4, r.rounding = 1, M = !1, n = n.times(n).minus(1).sqrt().plus(n), M = !0, r.precision = e, r.rounding = t, n.ln()) : new r(n);
	}, R.inverseHyperbolicSine = R.asinh = function() {
		var e, t, n = this, r = n.constructor;
		return !n.isFinite() || n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + 2 * Math.max(Math.abs(n.e), n.sd()) + 6, r.rounding = 1, M = !1, n = n.times(n).plus(1).sqrt().plus(n), M = !0, r.precision = e, r.rounding = t, n.ln());
	}, R.inverseHyperbolicTangent = R.atanh = function() {
		var e, t, n, r, i = this, a = i.constructor;
		return i.isFinite() ? i.e >= 0 ? new a(i.abs().eq(1) ? i.s / 0 : i.isZero() ? i : NaN) : (e = a.precision, t = a.rounding, r = i.sd(), Math.max(r, e) < 2 * -i.e - 1 ? H(new a(i), e, t, !0) : (a.precision = n = r - i.e, i = V(i.plus(1), new a(1).minus(i), n + e, 1), a.precision = e + 4, a.rounding = 1, i = i.ln(), a.precision = e, a.rounding = t, i.times(.5))) : new a(NaN);
	}, R.inverseSine = R.asin = function() {
		var e, t, n, r, i = this, a = i.constructor;
		return i.isZero() ? new a(i) : (t = i.abs().cmp(1), n = a.precision, r = a.rounding, t === -1 ? (a.precision = n + 6, a.rounding = 1, i = i.div(new a(1).minus(i.times(i)).sqrt().plus(1)).atan(), a.precision = n, a.rounding = r, i.times(2)) : t === 0 ? (e = Oe(a, n + 4, r).times(.5), e.s = i.s, e) : new a(NaN));
	}, R.inverseTangent = R.atan = function() {
		var e, t, n, r, i, a, o, s, c, l = this, u = l.constructor, d = u.precision, f = u.rounding;
		if (!l.isFinite()) {
			if (!l.s) return new u(NaN);
			if (d + 4 <= Se) return o = Oe(u, d + 4, f).times(.5), o.s = l.s, o;
		} else if (l.isZero()) return new u(l);
		else if (l.abs().eq(1) && d + 4 <= Se) return o = Oe(u, d + 4, f).times(.25), o.s = l.s, o;
		for (u.precision = s = d + 10, u.rounding = 1, n = Math.min(28, s / L + 2 | 0), e = n; e; --e) l = l.div(l.times(l).plus(1).sqrt().plus(1));
		for (M = !1, t = Math.ceil(s / L), r = 1, c = l.times(l), o = new u(l), i = l; e !== -1;) if (i = i.times(c), a = o.minus(i.div(r += 2)), i = i.times(c), o = a.plus(i.div(r += 2)), o.d[t] !== void 0) for (e = t; o.d[e] === a.d[e] && e--;);
		return n && (o = o.times(2 << n - 1)), M = !0, H(o, u.precision = d, u.rounding = f, !0);
	}, R.isFinite = function() {
		return !!this.d;
	}, R.isInteger = R.isInt = function() {
		return !!this.d && P(this.e / L) > this.d.length - 2;
	}, R.isNaN = function() {
		return !this.s;
	}, R.isNegative = R.isNeg = function() {
		return this.s < 0;
	}, R.isPositive = R.isPos = function() {
		return this.s > 0;
	}, R.isZero = function() {
		return !!this.d && this.d[0] === 0;
	}, R.lessThan = R.lt = function(e) {
		return this.cmp(e) < 0;
	}, R.lessThanOrEqualTo = R.lte = function(e) {
		return this.cmp(e) < 1;
	}, R.logarithm = R.log = function(e) {
		var t, n, r, i, a, o, s, c, l = this, u = l.constructor, d = u.precision, f = u.rounding, p = 5;
		if (e == null) e = new u(10), t = !0;
		else {
			if (e = new u(e), n = e.d, e.s < 0 || !n || !n[0] || e.eq(1)) return new u(NaN);
			t = e.eq(10);
		}
		if (n = l.d, l.s < 0 || !n || !n[0] || l.eq(1)) return new u(n && !n[0] ? -1 / 0 : l.s == 1 ? n ? 0 : 1 / 0 : NaN);
		if (t) {
			if (n.length > 1) a = !0;
			else {
				for (i = n[0]; i % 10 == 0;) i /= 10;
				a = i !== 1;
			}
		}
		if (M = !1, s = d + p, o = W(l, s), r = t ? U(u, s + 10) : W(e, s), c = V(o, r, s, 1), B(c.d, i = d, f)) do
			if (s += 10, o = W(l, s), r = t ? U(u, s + 10) : W(e, s), c = V(o, r, s, 1), !a) {
				+Ce(c.d).slice(i + 1, i + 15) + 1 == 0x5af3107a4000 && (c = H(c, d + 1, 0));
				break;
			}
		while (B(c.d, i += 10, f));
		return M = !0, H(c, d, f);
	}, R.minus = R.sub = function(e) {
		var t, n, r, i, a, o, s, c, l, u, d, f, p = this, m = p.constructor;
		if (e = new m(e), !p.d || !e.d) return !p.s || !e.s ? e = new m(NaN) : p.d ? e.s = -e.s : e = new m(e.d || p.s !== e.s ? p : NaN), e;
		if (p.s != e.s) return e.s = -e.s, p.plus(e);
		if (l = p.d, f = e.d, s = m.precision, c = m.rounding, !l[0] || !f[0]) {
			if (f[0]) e.s = -e.s;
			else if (l[0]) e = new m(p);
			else return new m(c === 3 ? -0 : 0);
			return M ? H(e, s, c) : e;
		}
		if (n = P(e.e / L), u = P(p.e / L), l = l.slice(), a = u - n, a) {
			for (d = a < 0, d ? (t = l, a = -a, o = f.length) : (t = f, n = u, o = l.length), r = Math.max(Math.ceil(s / L), o) + 2, a > r && (a = r, t.length = 1), t.reverse(), r = a; r--;) t.push(0);
			t.reverse();
		} else {
			for (r = l.length, o = f.length, d = r < o, d && (o = r), r = 0; r < o; r++) if (l[r] != f[r]) {
				d = l[r] < f[r];
				break;
			}
			a = 0;
		}
		for (d && (t = l, l = f, f = t, e.s = -e.s), o = l.length, r = f.length - o; r > 0; --r) l[o++] = 0;
		for (r = f.length; r > a;) {
			if (l[--r] < f[r]) {
				for (i = r; i && l[--i] === 0;) l[i] = I - 1;
				--l[i], l[r] += I;
			}
			l[r] -= f[r];
		}
		for (; l[--o] === 0;) l.pop();
		for (; l[0] === 0; l.shift()) --n;
		return l[0] ? (e.d = l, e.e = De(l, n), M ? H(e, s, c) : e) : new m(c === 3 ? -0 : 0);
	}, R.modulo = R.mod = function(e) {
		var t, n = this, r = n.constructor;
		return e = new r(e), !n.d || !e.s || e.d && !e.d[0] ? new r(NaN) : !e.d || n.d && !n.d[0] ? H(new r(n), r.precision, r.rounding) : (M = !1, r.modulo == 9 ? (t = V(n, e.abs(), 0, 3, 1), t.s *= e.s) : t = V(n, e, 0, r.modulo, 1), t = t.times(e), M = !0, n.minus(t));
	}, R.naturalExponential = R.exp = function() {
		return Pe(this);
	}, R.naturalLogarithm = R.ln = function() {
		return W(this);
	}, R.negated = R.neg = function() {
		var e = new this.constructor(this);
		return e.s = -e.s, H(e);
	}, R.plus = R.add = function(e) {
		var t, n, r, i, a, o, s, c, l, u, d = this, f = d.constructor;
		if (e = new f(e), !d.d || !e.d) return !d.s || !e.s ? e = new f(NaN) : d.d || (e = new f(e.d || d.s === e.s ? d : NaN)), e;
		if (d.s != e.s) return e.s = -e.s, d.minus(e);
		if (l = d.d, u = e.d, s = f.precision, c = f.rounding, !l[0] || !u[0]) return u[0] || (e = new f(d)), M ? H(e, s, c) : e;
		if (a = P(d.e / L), r = P(e.e / L), l = l.slice(), i = a - r, i) {
			for (i < 0 ? (n = l, i = -i, o = u.length) : (n = u, r = a, o = l.length), a = Math.ceil(s / L), o = a > o ? a + 1 : o + 1, i > o && (i = o, n.length = 1), n.reverse(); i--;) n.push(0);
			n.reverse();
		}
		for (o = l.length, i = u.length, o - i < 0 && (i = o, n = u, u = l, l = n), t = 0; i;) t = (l[--i] = l[i] + u[i] + t) / I | 0, l[i] %= I;
		for (t && (l.unshift(t), ++r), o = l.length; l[--o] == 0;) l.pop();
		return e.d = l, e.e = De(l, r), M ? H(e, s, c) : e;
	}, R.precision = R.sd = function(e) {
		var t, n = this;
		if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(pe + e);
		return n.d ? (t = ke(n.d), e && n.e + 1 > t && (t = n.e + 1)) : t = NaN, t;
	}, R.round = function() {
		var e = this, t = e.constructor;
		return H(new t(e), e.e + 1, t.rounding);
	}, R.sine = R.sin = function() {
		var e, t, n = this, r = n.constructor;
		return n.isFinite() ? n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + Math.max(n.e, n.sd()) + L, r.rounding = 1, n = Re(r, Ve(r, n)), r.precision = e, r.rounding = t, H(de > 2 ? n.neg() : n, e, t, !0)) : new r(NaN);
	}, R.squareRoot = R.sqrt = function() {
		var e, t, n, r, i, a, o = this, s = o.d, c = o.e, l = o.s, u = o.constructor;
		if (l !== 1 || !s || !s[0]) return new u(!l || l < 0 && (!s || s[0]) ? NaN : s ? o : 1 / 0);
		for (M = !1, l = Math.sqrt(+o), l == 0 || l == 1 / 0 ? (t = Ce(s), (t.length + c) % 2 == 0 && (t += "0"), l = Math.sqrt(t), c = P((c + 1) / 2) - (c < 0 || c % 2), l == 1 / 0 ? t = "5e" + c : (t = l.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + c), r = new u(t)) : r = new u(l.toString()), n = (c = u.precision) + 3;;) if (a = r, r = a.plus(V(o, a, n + 2, 1)).times(.5), Ce(a.d).slice(0, n) === (t = Ce(r.d)).slice(0, n)) {
			if (t = t.slice(n - 3, n + 1), t == "9999" || !i && t == "4999") {
				if (!i && (H(a, c + 1, 0), a.times(a).eq(o))) {
					r = a;
					break;
				}
				n += 4, i = 1;
			} else {
				(!+t || !+t.slice(1) && t.charAt(0) == "5") && (H(r, c + 1, 1), e = !r.times(r).eq(o));
				break;
			}
		}
		return M = !0, H(r, c, u.rounding, e);
	}, R.tangent = R.tan = function() {
		var e, t, n = this, r = n.constructor;
		return n.isFinite() ? n.isZero() ? new r(n) : (e = r.precision, t = r.rounding, r.precision = e + 10, r.rounding = 1, n = n.sin(), n.s = 1, n = V(n, new r(1).minus(n.times(n)).sqrt(), e + 10, 0), r.precision = e, r.rounding = t, H(de == 2 || de == 4 ? n.neg() : n, e, t, !0)) : new r(NaN);
	}, R.times = R.mul = function(e) {
		var t, n, r, i, a, o, s, c, l, u = this, d = u.constructor, f = u.d, p = (e = new d(e)).d;
		if (e.s *= u.s, !f || !f[0] || !p || !p[0]) return new d(!e.s || f && !f[0] && !p || p && !p[0] && !f ? NaN : !f || !p ? e.s / 0 : e.s * 0);
		for (n = P(u.e / L) + P(e.e / L), c = f.length, l = p.length, c < l && (a = f, f = p, p = a, o = c, c = l, l = o), a = [], o = c + l, r = o; r--;) a.push(0);
		for (r = l; --r >= 0;) {
			for (t = 0, i = c + r; i > r;) s = a[i] + p[r] * f[i - r - 1] + t, a[i--] = s % I | 0, t = s / I | 0;
			a[i] = (a[i] + t) % I | 0;
		}
		for (; !a[--o];) a.pop();
		return t ? ++n : a.shift(), e.d = a, e.e = De(a, n), M ? H(e, d.precision, d.rounding) : e;
	}, R.toBinary = function(e, t) {
		return He(this, 2, e, t);
	}, R.toDecimalPlaces = R.toDP = function(e, t) {
		var n = this, r = n.constructor;
		return n = new r(n), e === void 0 ? n : (z(e, 0, j), t === void 0 ? t = r.rounding : z(t, 0, 8), H(n, e + n.e + 1, t));
	}, R.toExponential = function(e, t) {
		var n, r = this, i = r.constructor;
		return e === void 0 ? n = Ee(r, !0) : (z(e, 0, j), t === void 0 ? t = i.rounding : z(t, 0, 8), r = H(new i(r), e + 1, t), n = Ee(r, !0, e + 1)), r.isNeg() && !r.isZero() ? "-" + n : n;
	}, R.toFixed = function(e, t) {
		var n, r, i = this, a = i.constructor;
		return e === void 0 ? n = Ee(i) : (z(e, 0, j), t === void 0 ? t = a.rounding : z(t, 0, 8), r = H(new a(i), e + i.e + 1, t), n = Ee(r, !1, e + r.e + 1)), i.isNeg() && !i.isZero() ? "-" + n : n;
	}, R.toFraction = function(e) {
		var t, n, r, i, a, o, s, c, l, u, d, f, p = this, m = p.d, h = p.constructor;
		if (!m) return new h(p);
		if (l = n = new h(1), r = c = new h(0), t = new h(r), a = t.e = ke(m) - p.e - 1, o = a % L, t.d[0] = F(10, o < 0 ? L + o : o), e == null) e = a > 0 ? t : l;
		else {
			if (s = new h(e), !s.isInt() || s.lt(l)) throw Error(pe + s);
			e = s.gt(t) ? a > 0 ? t : l : s;
		}
		for (M = !1, s = new h(Ce(m)), u = h.precision, h.precision = a = m.length * L * 2; d = V(s, t, 0, 1, 1), i = n.plus(d.times(r)), i.cmp(e) != 1;) n = r, r = i, i = l, l = c.plus(d.times(i)), c = i, i = t, t = s.minus(d.times(i)), s = i;
		return i = V(e.minus(n), r, 0, 1, 1), c = c.plus(i.times(l)), n = n.plus(i.times(r)), c.s = l.s = p.s, f = V(l, r, a, 1).minus(p).abs().cmp(V(c, n, a, 1).minus(p).abs()) < 1 ? [l, r] : [c, n], h.precision = u, M = !0, f;
	}, R.toHexadecimal = R.toHex = function(e, t) {
		return He(this, 16, e, t);
	}, R.toNearest = function(e, t) {
		var n = this, r = n.constructor;
		if (n = new r(n), e == null) {
			if (!n.d) return n;
			e = new r(1), t = r.rounding;
		} else {
			if (e = new r(e), t === void 0 ? t = r.rounding : z(t, 0, 8), !n.d) return e.s ? n : e;
			if (!e.d) return e.s && (e.s = n.s), e;
		}
		return e.d[0] ? (M = !1, n = V(n, e, 0, t, 1).times(e), M = !0, H(n)) : (e.s = n.s, n = e), n;
	}, R.toNumber = function() {
		return +this;
	}, R.toOctal = function(e, t) {
		return He(this, 8, e, t);
	}, R.toPower = R.pow = function(e) {
		var t, n, r, i, a, o, s = this, c = s.constructor, l = +(e = new c(e));
		if (!s.d || !e.d || !s.d[0] || !e.d[0]) return new c(F(+s, l));
		if (s = new c(s), s.eq(1)) return s;
		if (r = c.precision, a = c.rounding, e.eq(1)) return H(s, r, a);
		if (t = P(e.e / L), t >= e.d.length - 1 && (n = l < 0 ? -l : l) <= be) return i = je(c, s, n, r), e.s < 0 ? new c(1).div(i) : H(i, r, a);
		if (o = s.s, o < 0) {
			if (t < e.d.length - 1) return new c(NaN);
			if (e.d[t] & 1 || (o = 1), s.e == 0 && s.d[0] == 1 && s.d.length == 1) return s.s = o, s;
		}
		return n = F(+s, l), t = n == 0 || !isFinite(n) ? P(l * (Math.log("0." + Ce(s.d)) / Math.LN10 + s.e + 1)) : new c(n + "").e, t > c.maxE + 1 || t < c.minE - 1 ? new c(t > 0 ? o / 0 : 0) : (M = !1, c.rounding = s.s = 1, n = Math.min(12, (t + "").length), i = Pe(e.times(W(s, r + n)), r), i.d && (i = H(i, r + 5, 1), B(i.d, r, a) && (t = r + 10, i = H(Pe(e.times(W(s, t + n)), t), t + 5, 1), +Ce(i.d).slice(r + 1, r + 15) + 1 == 0x5af3107a4000 && (i = H(i, r + 1, 0)))), i.s = o, M = !0, c.rounding = a, H(i, r, a));
	}, R.toPrecision = function(e, t) {
		var n, r = this, i = r.constructor;
		return e === void 0 ? n = Ee(r, r.e <= i.toExpNeg || r.e >= i.toExpPos) : (z(e, 1, j), t === void 0 ? t = i.rounding : z(t, 0, 8), r = H(new i(r), e, t), n = Ee(r, e <= r.e || r.e <= i.toExpNeg, e)), r.isNeg() && !r.isZero() ? "-" + n : n;
	}, R.toSignificantDigits = R.toSD = function(e, t) {
		var n = this, r = n.constructor;
		return e === void 0 ? (e = r.precision, t = r.rounding) : (z(e, 1, j), t === void 0 ? t = r.rounding : z(t, 0, 8)), H(new r(n), e, t);
	}, R.toString = function() {
		var e = this, t = e.constructor, n = Ee(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
		return e.isNeg() && !e.isZero() ? "-" + n : n;
	}, R.truncated = R.trunc = function() {
		return H(new this.constructor(this), this.e + 1, 1);
	}, R.valueOf = R.toJSON = function() {
		var e = this, t = e.constructor, n = Ee(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
		return e.isNeg() ? "-" + n : n;
	};
	function Ce(e) {
		var t, n, r, i = e.length - 1, a = "", o = e[0];
		if (i > 0) {
			for (a += o, t = 1; t < i; t++) r = e[t] + "", n = L - r.length, n && (a += Ae(n)), a += r;
			o = e[t], r = o + "", n = L - r.length, n && (a += Ae(n));
		} else if (o === 0) return "0";
		for (; o % 10 == 0;) o /= 10;
		return a + o;
	}
	function z(e, t, n) {
		if (e !== ~~e || e < t || e > n) throw Error(pe + e);
	}
	function B(e, t, n, r) {
		for (var i, a = e[0], o, s; a >= 10; a /= 10) --t;
		return --t < 0 ? (t += L, i = 0) : (i = Math.ceil((t + 1) / L), t %= L), a = F(10, L - t), s = e[i] % a | 0, r == null ? t < 3 ? (t == 0 ? s = s / 100 | 0 : t == 1 && (s = s / 10 | 0), o = n < 4 && s == 99999 || n > 3 && s == 49999 || s == 5e4 || s == 0) : o = (n < 4 && s + 1 == a || n > 3 && s + 1 == a / 2) && (e[i + 1] / a / 100 | 0) == F(10, t - 2) - 1 || (s == a / 2 || s == 0) && !(e[i + 1] / a / 100 | 0) : t < 4 ? (t == 0 ? s = s / 1e3 | 0 : t == 1 ? s = s / 100 | 0 : t == 2 && (s = s / 10 | 0), o = (r || n < 4) && s == 9999 || !r && n > 3 && s == 4999) : o = ((r || n < 4) && s + 1 == a || !r && n > 3 && s + 1 == a / 2) && (e[i + 1] / a / 1e3 | 0) == F(10, t - 3) - 1, o;
	}
	function we(e, t, n) {
		for (var r, i = [0], a, o = 0, s = e.length; o < s;) {
			for (a = i.length; a--;) i[a] *= t;
			for (i[0] += oe.indexOf(e.charAt(o++)), r = 0; r < i.length; r++) i[r] > n - 1 && (i[r + 1] === void 0 && (i[r + 1] = 0), i[r + 1] += i[r] / n | 0, i[r] %= n);
		}
		return i.reverse();
	}
	function Te(e, t) {
		var n, r, i;
		if (t.isZero()) return t;
		r = t.d.length, r < 32 ? (n = Math.ceil(r / 3), i = (1 / Be(4, n)).toString()) : (n = 16, i = "2.3283064365386962890625e-10"), e.precision += n, t = ze(e, 1, t.times(i), new e(1));
		for (var a = n; a--;) {
			var o = t.times(t);
			t = o.times(o).minus(o).times(8).plus(1);
		}
		return e.precision -= n, t;
	}
	var V = /* @__PURE__ */ function() {
		function e(e, t, n) {
			var r, i = 0, a = e.length;
			for (e = e.slice(); a--;) r = e[a] * t + i, e[a] = r % n | 0, i = r / n | 0;
			return i && e.unshift(i), e;
		}
		function t(e, t, n, r) {
			var i, a;
			if (n != r) a = n > r ? 1 : -1;
			else for (i = a = 0; i < n; i++) if (e[i] != t[i]) {
				a = e[i] > t[i] ? 1 : -1;
				break;
			}
			return a;
		}
		function n(e, t, n, r) {
			for (var i = 0; n--;) e[n] -= i, i = +(e[n] < t[n]), e[n] = i * r + e[n] - t[n];
			for (; !e[0] && e.length > 1;) e.shift();
		}
		return function(r, i, a, o, s, c) {
			var l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, ee, w, T, E, D, O = r.constructor, te = r.s == i.s ? 1 : -1, k = r.d, A = i.d;
			if (!k || !k[0] || !A || !A[0]) return new O(!r.s || !i.s || (k ? A && k[0] == A[0] : !A) ? NaN : k && k[0] == 0 || !A ? te * 0 : te / 0);
			for (c ? (p = 1, u = r.e - i.e) : (c = I, p = L, u = P(r.e / p) - P(i.e / p)), E = A.length, w = k.length, _ = new O(te), v = _.d = [], d = 0; A[d] == (k[d] || 0); d++);
			if (A[d] > (k[d] || 0) && u--, a == null ? (S = a = O.precision, o = O.rounding) : S = s ? a + (r.e - i.e) + 1 : a, S < 0) v.push(1), m = !0;
			else {
				if (S = S / p + 2 | 0, d = 0, E == 1) {
					for (f = 0, A = A[0], S++; (d < w || f) && S--; d++) C = f * c + (k[d] || 0), v[d] = C / A | 0, f = C % A | 0;
					m = f || d < w;
				} else {
					for (f = c / (A[0] + 1) | 0, f > 1 && (A = e(A, f, c), k = e(k, f, c), E = A.length, w = k.length), ee = E, y = k.slice(0, E), b = y.length; b < E;) y[b++] = 0;
					D = A.slice(), D.unshift(0), T = A[0], A[1] >= c / 2 && ++T;
					do
						f = 0, l = t(A, y, E, b), l < 0 ? (x = y[0], E != b && (x = x * c + (y[1] || 0)), f = x / T | 0, f > 1 ? (f >= c && (f = c - 1), h = e(A, f, c), g = h.length, b = y.length, l = t(h, y, g, b), l == 1 && (f--, n(h, E < g ? D : A, g, c))) : (f == 0 && (l = f = 1), h = A.slice()), g = h.length, g < b && h.unshift(0), n(y, h, b, c), l == -1 && (b = y.length, l = t(A, y, E, b), l < 1 && (f++, n(y, E < b ? D : A, b, c))), b = y.length) : l === 0 && (f++, y = [0]), v[d++] = f, l && y[0] ? y[b++] = k[ee] || 0 : (y = [k[ee]], b = 1);
					while ((ee++ < w || y[0] !== void 0) && S--);
					m = y[0] !== void 0;
				}
				v[0] || v.shift();
			}
			if (p == 1) _.e = u, ue = m;
			else {
				for (d = 1, f = v[0]; f >= 10; f /= 10) d++;
				_.e = d + u * p - 1, H(_, s ? a + _.e + 1 : a, o, m);
			}
			return _;
		};
	}();
	function H(e, t, n, r) {
		var i, a, o, s, c, l, u, d, f, p = e.constructor;
		out: if (t != null) {
			if (d = e.d, !d) return e;
			for (i = 1, s = d[0]; s >= 10; s /= 10) i++;
			if (a = t - i, a < 0) a += L, o = t, u = d[f = 0], c = u / F(10, i - o - 1) % 10 | 0;
			else if (f = Math.ceil((a + 1) / L), s = d.length, f >= s) {
				if (r) {
					for (; s++ <= f;) d.push(0);
					u = c = 0, i = 1, a %= L, o = a - L + 1;
				} else break out;
			} else {
				for (u = s = d[f], i = 1; s >= 10; s /= 10) i++;
				a %= L, o = a - L + i, c = o < 0 ? 0 : u / F(10, i - o - 1) % 10 | 0;
			}
			if (r = r || t < 0 || d[f + 1] !== void 0 || (o < 0 ? u : u % F(10, i - o - 1)), l = n < 4 ? (c || r) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : c > 5 || c == 5 && (n == 4 || r || n == 6 && (a > 0 ? o > 0 ? u / F(10, i - o) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !d[0]) return d.length = 0, l ? (t -= e.e + 1, d[0] = F(10, (L - t % L) % L), e.e = -t || 0) : d[0] = e.e = 0, e;
			if (a == 0 ? (d.length = f, s = 1, f--) : (d.length = f + 1, s = F(10, L - a), d[f] = o > 0 ? (u / F(10, i - o) % F(10, o) | 0) * s : 0), l) for (;;) if (f == 0) {
				for (a = 1, o = d[0]; o >= 10; o /= 10) a++;
				for (o = d[0] += s, s = 1; o >= 10; o /= 10) s++;
				a != s && (e.e++, d[0] == I && (d[0] = 1));
				break;
			} else {
				if (d[f] += s, d[f] != I) break;
				d[f--] = 0, s = 1;
			}
			for (a = d.length; d[--a] === 0;) d.pop();
		}
		return M && (e.e > p.maxE ? (e.d = null, e.e = NaN) : e.e < p.minE && (e.e = 0, e.d = [0])), e;
	}
	function Ee(e, t, n) {
		if (!e.isFinite()) return Fe(e);
		var r, i = e.e, a = Ce(e.d), o = a.length;
		return t ? (n && (r = n - o) > 0 ? a = a.charAt(0) + "." + a.slice(1) + Ae(r) : o > 1 && (a = a.charAt(0) + "." + a.slice(1)), a = a + (e.e < 0 ? "e" : "e+") + e.e) : i < 0 ? (a = "0." + Ae(-i - 1) + a, n && (r = n - o) > 0 && (a += Ae(r))) : i >= o ? (a += Ae(i + 1 - o), n && (r = n - i - 1) > 0 && (a = a + "." + Ae(r))) : ((r = i + 1) < o && (a = a.slice(0, r) + "." + a.slice(r)), n && (r = n - o) > 0 && (i + 1 === o && (a += "."), a += Ae(r))), a;
	}
	function De(e, t) {
		var n = e[0];
		for (t *= L; n >= 10; n /= 10) t++;
		return t;
	}
	function U(e, t, n) {
		if (t > xe) throw M = !0, n && (e.precision = n), Error(me);
		return H(new e(se), t, 1, !0);
	}
	function Oe(e, t, n) {
		if (t > Se) throw Error(me);
		return H(new e(ce), t, n, !0);
	}
	function ke(e) {
		var t = e.length - 1, n = t * L + 1;
		if (t = e[t], t) {
			for (; t % 10 == 0; t /= 10) n--;
			for (t = e[0]; t >= 10; t /= 10) n++;
		}
		return n;
	}
	function Ae(e) {
		for (var t = ""; e--;) t += "0";
		return t;
	}
	function je(e, t, n, r) {
		var i, a = new e(1), o = Math.ceil(r / L + 4);
		for (M = !1;;) {
			if (n % 2 && (a = a.times(t), Ue(a.d, o) && (i = !0)), n = P(n / 2), n === 0) {
				n = a.d.length - 1, i && a.d[n] === 0 && ++a.d[n];
				break;
			}
			t = t.times(t), Ue(t.d, o);
		}
		return M = !0, a;
	}
	function Me(e) {
		return e.d[e.d.length - 1] & 1;
	}
	function Ne(e, t, n) {
		for (var r, i, a = new e(t[0]), o = 0; ++o < t.length;) {
			if (i = new e(t[o]), !i.s) {
				a = i;
				break;
			}
			r = a.cmp(i), (r === n || r === 0 && a.s === n) && (a = i);
		}
		return a;
	}
	function Pe(e, t) {
		var n, r, i, a, o, s, c, l = 0, u = 0, d = 0, f = e.constructor, p = f.rounding, m = f.precision;
		if (!e.d || !e.d[0] || e.e > 17) return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
		for (t == null ? (M = !1, c = m) : c = t, s = new f(.03125); e.e > -2;) e = e.times(s), d += 5;
		for (r = Math.log(F(2, d)) / Math.LN10 * 2 + 5 | 0, c += r, n = a = o = new f(1), f.precision = c;;) {
			if (a = H(a.times(e), c, 1), n = n.times(++u), s = o.plus(V(a, n, c, 1)), Ce(s.d).slice(0, c) === Ce(o.d).slice(0, c)) {
				for (i = d; i--;) o = H(o.times(o), c, 1);
				if (t == null) {
					if (l < 3 && B(o.d, c - r, p, l)) f.precision = c += 10, n = a = s = new f(1), u = 0, l++;
					else return H(o, f.precision = m, p, M = !0);
				} else return f.precision = m, o;
			}
			o = s;
		}
	}
	function W(e, t) {
		var n, r, i, a, o, s, c, l, u, d, f, p = 1, m = 10, h = e, g = h.d, _ = h.constructor, v = _.rounding, y = _.precision;
		if (h.s < 0 || !g || !g[0] || !h.e && g[0] == 1 && g.length == 1) return new _(g && !g[0] ? -1 / 0 : h.s == 1 ? g ? 0 : h : NaN);
		if (t == null ? (M = !1, u = y) : u = t, _.precision = u += m, n = Ce(g), r = n.charAt(0), Math.abs(a = h.e) < 0x5543df729c000) {
			for (; r < 7 && r != 1 || r == 1 && n.charAt(1) > 3;) h = h.times(e), n = Ce(h.d), r = n.charAt(0), p++;
			a = h.e, r > 1 ? (h = new _("0." + n), a++) : h = new _(r + "." + n.slice(1));
		} else return l = U(_, u + 2, y).times(a + ""), h = W(new _(r + "." + n.slice(1)), u - m).plus(l), _.precision = y, t == null ? H(h, y, v, M = !0) : h;
		for (d = h, c = o = h = V(h.minus(1), h.plus(1), u, 1), f = H(h.times(h), u, 1), i = 3;;) {
			if (o = H(o.times(f), u, 1), l = c.plus(V(o, new _(i), u, 1)), Ce(l.d).slice(0, u) === Ce(c.d).slice(0, u)) {
				if (c = c.times(2), a !== 0 && (c = c.plus(U(_, u + 2, y).times(a + ""))), c = V(c, new _(p), u, 1), t == null) {
					if (B(c.d, u - m, v, s)) _.precision = u += m, l = o = h = V(d.minus(1), d.plus(1), u, 1), f = H(h.times(h), u, 1), i = s = 1;
					else return H(c, _.precision = y, v, M = !0);
				} else return _.precision = y, c;
			}
			c = l, i += 2;
		}
	}
	function Fe(e) {
		return String(e.s * e.s / 0);
	}
	function Ie(e, t) {
		var n, r, i;
		for ((n = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (r = t.search(/e/i)) > 0 ? (n < 0 && (n = r), n += +t.slice(r + 1), t = t.substring(0, r)) : n < 0 && (n = t.length), r = 0; t.charCodeAt(r) === 48; r++);
		for (i = t.length; t.charCodeAt(i - 1) === 48; --i);
		if (t = t.slice(r, i), t) {
			if (i -= r, e.e = n = n - r - 1, e.d = [], r = (n + 1) % L, n < 0 && (r += L), r < i) {
				for (r && e.d.push(+t.slice(0, r)), i -= L; r < i;) e.d.push(+t.slice(r, r += L));
				t = t.slice(r), r = L - t.length;
			} else r -= i;
			for (; r--;) t += "0";
			e.d.push(+t), M && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
		} else e.e = 0, e.d = [0];
		return e;
	}
	function Le(e, t) {
		var n, r, i, a, o, s, c, l, u;
		if (t.indexOf("_") > -1) {
			if (t = t.replace(/(\d)_(?=\d)/g, "$1"), ye.test(t)) return Ie(e, t);
		} else if (t === "Infinity" || t === "NaN") return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
		if (_e.test(t)) n = 16, t = t.toLowerCase();
		else if (ge.test(t)) n = 2;
		else if (ve.test(t)) n = 8;
		else throw Error(pe + t);
		for (a = t.search(/p/i), a > 0 ? (c = +t.slice(a + 1), t = t.substring(2, a)) : t = t.slice(2), a = t.indexOf("."), o = a >= 0, r = e.constructor, o && (t = t.replace(".", ""), s = t.length, a = s - a, i = je(r, new r(n), a, a * 2)), l = we(t, n, I), u = l.length - 1, a = u; l[a] === 0; --a) l.pop();
		return a < 0 ? new r(e.s * 0) : (e.e = De(l, u), e.d = l, M = !1, o && (e = V(e, i, s * 4)), c && (e = e.times(Math.abs(c) < 54 ? F(2, c) : At.pow(2, c))), M = !0, e);
	}
	function Re(e, t) {
		var n, r = t.d.length;
		if (r < 3) return t.isZero() ? t : ze(e, 2, t, t);
		n = 1.4 * Math.sqrt(r), n = n > 16 ? 16 : n | 0, t = t.times(1 / Be(5, n)), t = ze(e, 2, t, t);
		for (var i, a = new e(5), o = new e(16), s = new e(20); n--;) i = t.times(t), t = t.times(a.plus(i.times(o.times(i).minus(s))));
		return t;
	}
	function ze(e, t, n, r, i) {
		var a, o, s, c, l = 1, u = e.precision, d = Math.ceil(u / L);
		for (M = !1, c = n.times(n), s = new e(r);;) {
			if (o = V(s.times(c), new e(t++ * t++), u, 1), s = i ? r.plus(o) : r.minus(o), r = V(o.times(c), new e(t++ * t++), u, 1), o = s.plus(r), o.d[d] !== void 0) {
				for (a = d; o.d[a] === s.d[a] && a--;);
				if (a == -1) break;
			}
			a = s, s = r, r = o, o = a, l++;
		}
		return M = !0, o.d.length = d + 1, o;
	}
	function Be(e, t) {
		for (var n = e; --t;) n *= e;
		return n;
	}
	function Ve(e, t) {
		var n, r = t.s < 0, i = Oe(e, e.precision, 1), a = i.times(.5);
		if (t = t.abs(), t.lte(a)) return de = r ? 4 : 1, t;
		if (n = t.divToInt(i), n.isZero()) de = r ? 3 : 2;
		else {
			if (t = t.minus(n.times(i)), t.lte(a)) return de = Me(n) ? r ? 2 : 3 : r ? 4 : 1, t;
			de = Me(n) ? r ? 1 : 4 : r ? 3 : 2;
		}
		return t.minus(i).abs();
	}
	function He(e, t, n, r) {
		var i, a, o, s, c, l, u, d, f, p = e.constructor, m = n !== void 0;
		if (m ? (z(n, 1, j), r === void 0 ? r = p.rounding : z(r, 0, 8)) : (n = p.precision, r = p.rounding), !e.isFinite()) u = Fe(e);
		else {
			for (u = Ee(e), o = u.indexOf("."), m ? (i = 2, t == 16 ? n = n * 4 - 3 : t == 8 && (n = n * 3 - 2)) : i = t, o >= 0 && (u = u.replace(".", ""), f = new p(1), f.e = u.length - o, f.d = we(Ee(f), 10, i), f.e = f.d.length), d = we(u, 10, i), a = c = d.length; d[--c] == 0;) d.pop();
			if (!d[0]) u = m ? "0p+0" : "0";
			else {
				if (o < 0 ? a-- : (e = new p(e), e.d = d, e.e = a, e = V(e, f, n, r, 0, i), d = e.d, a = e.e, l = ue), o = d[n], s = i / 2, l ||= d[n + 1] !== void 0, l = r < 4 ? (o !== void 0 || l) && (r === 0 || r === (e.s < 0 ? 3 : 2)) : o > s || o === s && (r === 4 || l || r === 6 && d[n - 1] & 1 || r === (e.s < 0 ? 8 : 7)), d.length = n, l) for (; ++d[--n] > i - 1;) d[n] = 0, n || (++a, d.unshift(1));
				for (c = d.length; !d[c - 1]; --c);
				for (o = 0, u = ""; o < c; o++) u += oe.charAt(d[o]);
				if (m) {
					if (c > 1) {
						if (t == 16 || t == 8) {
							for (o = t == 16 ? 4 : 3, --c; c % o; c++) u += "0";
							for (d = we(u, i, t), c = d.length; !d[c - 1]; --c);
							for (o = 1, u = "1."; o < c; o++) u += oe.charAt(d[o]);
						} else u = u.charAt(0) + "." + u.slice(1);
					}
					u = u + (a < 0 ? "p" : "p+") + a;
				} else if (a < 0) {
					for (; ++a;) u = "0" + u;
					u = "0." + u;
				} else if (++a > c) for (a -= c; a--;) u += "0";
				else a < c && (u = u.slice(0, a) + "." + u.slice(a));
			}
			u = (t == 16 ? "0x" : t == 2 ? "0b" : t == 8 ? "0o" : "") + u;
		}
		return e.s < 0 ? "-" + u : u;
	}
	function Ue(e, t) {
		if (e.length > t) return e.length = t, !0;
	}
	function We(e) {
		return new this(e).abs();
	}
	function Ge(e) {
		return new this(e).acos();
	}
	function Ke(e) {
		return new this(e).acosh();
	}
	function qe(e, t) {
		return new this(e).plus(t);
	}
	function Je(e) {
		return new this(e).asin();
	}
	function Ye(e) {
		return new this(e).asinh();
	}
	function Xe(e) {
		return new this(e).atan();
	}
	function Ze(e) {
		return new this(e).atanh();
	}
	function Qe(e, t) {
		e = new this(e), t = new this(t);
		var n, r = this.precision, i = this.rounding, a = r + 4;
		return !e.s || !t.s ? n = new this(NaN) : !e.d && !t.d ? (n = Oe(this, a, 1).times(t.s > 0 ? .25 : .75), n.s = e.s) : !t.d || e.isZero() ? (n = t.s < 0 ? Oe(this, r, i) : new this(0), n.s = e.s) : !e.d || t.isZero() ? (n = Oe(this, a, 1).times(.5), n.s = e.s) : t.s < 0 ? (this.precision = a, this.rounding = 1, n = this.atan(V(e, t, a, 1)), t = Oe(this, a, 1), this.precision = r, this.rounding = i, n = e.s < 0 ? n.minus(t) : n.plus(t)) : n = this.atan(V(e, t, a, 1)), n;
	}
	function $e(e) {
		return new this(e).cbrt();
	}
	function et(e) {
		return H(e = new this(e), e.e + 1, 2);
	}
	function tt(e, t, n) {
		return new this(e).clamp(t, n);
	}
	function nt(e) {
		if (!e || typeof e != "object") throw Error(fe + "Object expected");
		var t, n, r, i = e.defaults === !0, a = [
			"precision",
			1,
			j,
			"rounding",
			0,
			8,
			"toExpNeg",
			-ae,
			0,
			"toExpPos",
			0,
			ae,
			"maxE",
			0,
			ae,
			"minE",
			-ae,
			0,
			"modulo",
			0,
			9
		];
		for (t = 0; t < a.length; t += 3) if (n = a[t], i && (this[n] = le[n]), (r = e[n]) !== void 0) {
			if (P(r) === r && r >= a[t + 1] && r <= a[t + 2]) this[n] = r;
			else throw Error(pe + n + ": " + r);
		}
		if (n = "crypto", i && (this[n] = le[n]), (r = e[n]) !== void 0) {
			if (r === !0 || r === !1 || r === 0 || r === 1) {
				if (r) {
					if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes)) this[n] = !0;
					else throw Error(he);
				} else this[n] = !1;
			} else throw Error(pe + n + ": " + r);
		}
		return this;
	}
	function rt(e) {
		return new this(e).cos();
	}
	function it(e) {
		return new this(e).cosh();
	}
	function at(e) {
		var t, n, r;
		function i(e) {
			var t, n, r, a = this;
			if (!(a instanceof i)) return new i(e);
			if (a.constructor = i, ut(e)) a.s = e.s, M ? !e.d || e.e > i.maxE ? (a.e = NaN, a.d = null) : e.e < i.minE ? (a.e = 0, a.d = [0]) : (a.e = e.e, a.d = e.d.slice()) : (a.e = e.e, a.d = e.d ? e.d.slice() : e.d);
			else {
				if (r = typeof e, r === "number") {
					if (e === 0) {
						a.s = 1 / e < 0 ? -1 : 1, a.e = 0, a.d = [0];
						return;
					}
					if (e < 0 ? (e = -e, a.s = -1) : a.s = 1, e === ~~e && e < 1e7) {
						for (t = 0, n = e; n >= 10; n /= 10) t++;
						M ? t > i.maxE ? (a.e = NaN, a.d = null) : t < i.minE ? (a.e = 0, a.d = [0]) : (a.e = t, a.d = [e]) : (a.e = t, a.d = [e]);
						return;
					}
					if (e * 0 != 0) {
						e || (a.s = NaN), a.e = NaN, a.d = null;
						return;
					}
					return Ie(a, e.toString());
				}
				if (r === "string") return (n = e.charCodeAt(0)) === 45 ? (e = e.slice(1), a.s = -1) : (n === 43 && (e = e.slice(1)), a.s = 1), ye.test(e) ? Ie(a, e) : Le(a, e);
				if (r === "bigint") return e < 0 ? (e = -e, a.s = -1) : a.s = 1, Ie(a, e.toString());
				throw Error(pe + e);
			}
		}
		if (i.prototype = R, i.ROUND_UP = 0, i.ROUND_DOWN = 1, i.ROUND_CEIL = 2, i.ROUND_FLOOR = 3, i.ROUND_HALF_UP = 4, i.ROUND_HALF_DOWN = 5, i.ROUND_HALF_EVEN = 6, i.ROUND_HALF_CEIL = 7, i.ROUND_HALF_FLOOR = 8, i.EUCLID = 9, i.config = i.set = nt, i.clone = at, i.isDecimal = ut, i.abs = We, i.acos = Ge, i.acosh = Ke, i.add = qe, i.asin = Je, i.asinh = Ye, i.atan = Xe, i.atanh = Ze, i.atan2 = Qe, i.cbrt = $e, i.ceil = et, i.clamp = tt, i.cos = rt, i.cosh = it, i.div = ot, i.exp = st, i.floor = ct, i.hypot = lt, i.ln = dt, i.log = ft, i.log10 = mt, i.log2 = pt, i.max = ht, i.min = gt, i.mod = _t, i.mul = vt, i.pow = yt, i.random = bt, i.round = xt, i.sign = St, i.sin = G, i.sinh = Ct, i.sqrt = wt, i.sub = Tt, i.sum = Et, i.tan = Dt, i.tanh = Ot, i.trunc = kt, e === void 0 && (e = {}), e && e.defaults !== !0) for (r = [
			"precision",
			"rounding",
			"toExpNeg",
			"toExpPos",
			"maxE",
			"minE",
			"modulo",
			"crypto"
		], t = 0; t < r.length;) e.hasOwnProperty(n = r[t++]) || (e[n] = this[n]);
		return i.config(e), i;
	}
	function ot(e, t) {
		return new this(e).div(t);
	}
	function st(e) {
		return new this(e).exp();
	}
	function ct(e) {
		return H(e = new this(e), e.e + 1, 3);
	}
	function lt() {
		var e, t, n = new this(0);
		for (M = !1, e = 0; e < arguments.length;) if (t = new this(arguments[e++]), t.d) n.d && (n = n.plus(t.times(t)));
		else {
			if (t.s) return M = !0, new this(1 / 0);
			n = t;
		}
		return M = !0, n.sqrt();
	}
	function ut(e) {
		return e instanceof At || e && e.toStringTag === N || !1;
	}
	function dt(e) {
		return new this(e).ln();
	}
	function ft(e, t) {
		return new this(e).log(t);
	}
	function pt(e) {
		return new this(e).log(2);
	}
	function mt(e) {
		return new this(e).log(10);
	}
	function ht() {
		return Ne(this, arguments, -1);
	}
	function gt() {
		return Ne(this, arguments, 1);
	}
	function _t(e, t) {
		return new this(e).mod(t);
	}
	function vt(e, t) {
		return new this(e).mul(t);
	}
	function yt(e, t) {
		return new this(e).pow(t);
	}
	function bt(e) {
		var t, n, r, i, a = 0, o = new this(1), s = [];
		if (e === void 0 ? e = this.precision : z(e, 1, j), r = Math.ceil(e / L), !this.crypto) for (; a < r;) s[a++] = Math.random() * 1e7 | 0;
		else if (crypto.getRandomValues) for (t = crypto.getRandomValues(new Uint32Array(r)); a < r;) i = t[a], i >= 429e7 ? t[a] = crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(1))[0] : s[a++] = i % 1e7;
		else if (crypto.randomBytes) {
			for (t = crypto.randomBytes(r *= 4); a < r;) i = t[a] + (t[a + 1] << 8) + (t[a + 2] << 16) + ((t[a + 3] & 127) << 24), i >= 214e7 ? crypto.randomBytes(4).copy(t, a) : (s.push(i % 1e7), a += 4);
			a = r / 4;
		} else throw Error(he);
		for (r = s[--a], e %= L, r && e && (i = F(10, L - e), s[a] = (r / i | 0) * i); s[a] === 0; a--) s.pop();
		if (a < 0) n = 0, s = [0];
		else {
			for (n = -1; s[0] === 0; n -= L) s.shift();
			for (r = 1, i = s[0]; i >= 10; i /= 10) r++;
			r < L && (n -= L - r);
		}
		return o.e = n, o.d = s, o;
	}
	function xt(e) {
		return H(e = new this(e), e.e + 1, this.rounding);
	}
	function St(e) {
		return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN;
	}
	function G(e) {
		return new this(e).sin();
	}
	function Ct(e) {
		return new this(e).sinh();
	}
	function wt(e) {
		return new this(e).sqrt();
	}
	function Tt(e, t) {
		return new this(e).sub(t);
	}
	function Et() {
		var e = 0, t = arguments, n = new this(t[e]);
		for (M = !1; n.s && ++e < t.length;) n = n.plus(t[e]);
		return M = !0, H(n, this.precision, this.rounding);
	}
	function Dt(e) {
		return new this(e).tan();
	}
	function Ot(e) {
		return new this(e).tanh();
	}
	function kt(e) {
		return H(e = new this(e), e.e + 1, 1);
	}
	R[Symbol.for("nodejs.util.inspect.custom")] = R.toString, R[Symbol.toStringTag] = "Decimal";
	var At = R.constructor = at(le);
	se = new At(se), ce = new At(ce);
	var jt = class e {
		constructor(t, n) {
			if (t.length - 1 !== n.length) throw t.length === 0 ? TypeError("Expected at least 1 string") : TypeError(`Expected ${t.length} strings to have ${t.length - 1} values`);
			let r = n.reduce((t, n) => t + (n instanceof e ? n.values.length : 1), 0);
			this.values = Array(r), this.strings = Array(r + 1), this.strings[0] = t[0];
			let i = 0, a = 0;
			for (; i < n.length;) {
				let r = n[i++], o = t[i];
				if (r instanceof e) {
					this.strings[a] += r.strings[0];
					let e = 0;
					for (; e < r.values.length;) this.values[a++] = r.values[e++], this.strings[a] = r.strings[e];
					this.strings[a] += o;
				} else this.values[a++] = r, this.strings[a] = o;
			}
		}
		get sql() {
			let e = this.strings.length, t = 1, n = this.strings[0];
			for (; t < e;) n += `?${this.strings[t++]}`;
			return n;
		}
		get statement() {
			let e = this.strings.length, t = 1, n = this.strings[0];
			for (; t < e;) n += `:${t}${this.strings[t++]}`;
			return n;
		}
		get text() {
			let e = this.strings.length, t = 1, n = this.strings[0];
			for (; t < e;) n += `$${t}${this.strings[t++]}`;
			return n;
		}
		inspect() {
			return {
				sql: this.sql,
				statement: this.statement,
				text: this.text,
				values: this.values
			};
		}
	};
	function K(e, t = ",", n = "", r = "") {
		if (e.length === 0) throw TypeError("Expected `join([])` to be called with an array of multiple elements, but got an empty array");
		return new jt([
			n,
			...Array(e.length - 1).fill(t),
			r
		], e);
	}
	function Mt(e) {
		return new jt([e], []);
	}
	var Nt = Mt("");
	function Pt(e, ...t) {
		return new jt(e, t);
	}
	0 && (t.exports = {
		AnyNull: k,
		AnyNullClass: E,
		DbNull: O,
		DbNullClass: w,
		Decimal: At,
		JsonNull: te,
		JsonNullClass: T,
		NullTypes: D,
		ObjectEnumValue: S,
		PrismaClientInitializationError: f,
		PrismaClientKnownRequestError: p,
		PrismaClientRustError: g,
		PrismaClientRustPanicError: _,
		PrismaClientUnknownRequestError: v,
		PrismaClientValidationError: y,
		Sql: jt,
		empty: Nt,
		hasBatchIndex: u,
		isAnyNull: ie,
		isDbNull: ne,
		isJsonNull: re,
		isObjectEnumValue: A,
		join: K,
		raw: Mt,
		sql: Pt
	});
})), oe = /* @__PURE__ */ ie((/* @__PURE__ */ ne(((e, t) => {
	var n = Object.create, r = Object.defineProperty, i = Object.getOwnPropertyDescriptor, a = Object.getOwnPropertyNames, o = Object.getPrototypeOf, s = Object.prototype.hasOwnProperty, c = (e, t) => () => (e && (t = e(e = 0)), t), l = (e, t) => () => (t || e((t = { exports: {} }).exports, t), t.exports), u = (e, t) => {
		for (var n in t) r(e, n, {
			get: t[n],
			enumerable: !0
		});
	}, d = (e, t, n, o) => {
		if (t && typeof t == "object" || typeof t == "function") for (let c of a(t)) !s.call(e, c) && c !== n && r(e, c, {
			get: () => t[c],
			enumerable: !(o = i(t, c)) || o.enumerable
		});
		return e;
	}, f = (e, t, i) => (i = e == null ? {} : n(o(e)), d(t || !e || !e.__esModule ? r(i, "default", {
		value: e,
		enumerable: !0
	}) : i, e)), p = (e) => d(r({}, "__esModule", { value: !0 }), e), m = l((e, t) => {
		t.exports = {
			name: "@prisma/engines-version",
			version: "8.1.0-1.d1b3f377ca835d73fd50954a5e22128b9ebdd6b8",
			main: "index.js",
			types: "index.d.ts",
			license: "Apache-2.0",
			author: "Tim Suchanek <suchanek@prisma.io>",
			prisma: { enginesVersion: "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8" },
			repository: {
				type: "git",
				url: "https://github.com/prisma/engines-wrapper.git",
				directory: "packages/engines-version"
			},
			devDependencies: {
				"@types/node": "18.19.76",
				typescript: "4.9.5"
			},
			files: ["index.js", "index.d.ts"],
			scripts: { build: "tsc -d" }
		};
	}), h = l((e) => {
		Object.defineProperty(e, "__esModule", { value: !0 }), e.enginesVersion = void 0, e.enginesVersion = m().prisma.enginesVersion;
	}), g = l((e, t) => {
		t.exports = (e) => {
			let t = e.match(/^[ \t]*(?=\S)/gm);
			return t ? t.reduce((e, t) => Math.min(e, t.length), 1 / 0) : 0;
		};
	}), _ = l((e, t) => {
		t.exports = (e, t = 1, n) => {
			if (n = {
				indent: " ",
				includeEmptyLines: !1,
				...n
			}, typeof e != "string") throw TypeError(`Expected \`input\` to be a \`string\`, got \`${typeof e}\``);
			if (typeof t != "number") throw TypeError(`Expected \`count\` to be a \`number\`, got \`${typeof t}\``);
			if (typeof n.indent != "string") throw TypeError(`Expected \`options.indent\` to be a \`string\`, got \`${typeof n.indent}\``);
			if (t === 0) return e;
			let r = n.includeEmptyLines ? /^/gm : /^(?!\s*$)/gm;
			return e.replace(r, n.indent.repeat(t));
		};
	}), v = l((e, t) => {
		t.exports = (e = {}) => {
			let t;
			if (e.repoUrl) t = e.repoUrl;
			else if (e.user && e.repo) t = `https://github.com/${e.user}/${e.repo}`;
			else throw Error("You need to specify either the `repoUrl` option or both the `user` and `repo` options");
			let n = new URL(`${t}/issues/new`);
			for (let t of [
				"body",
				"title",
				"labels",
				"template",
				"milestone",
				"assignee",
				"projects"
			]) {
				let r = e[t];
				if (r !== void 0) {
					if (t === "labels" || t === "projects") {
						if (!Array.isArray(r)) throw TypeError(`The \`${t}\` option should be an array`);
						r = r.join(",");
					}
					n.searchParams.set(t, r);
				}
			}
			return n.toString();
		}, t.exports.default = t.exports;
	}), y = l((e, t) => {
		t.exports = function() {
			function e(e, t, n, r, i) {
				return e < t || n < t ? e > n ? n + 1 : e + 1 : r === i ? t : t + 1;
			}
			return function(t, n) {
				if (t === n) return 0;
				if (t.length > n.length) {
					var r = t;
					t = n, n = r;
				}
				for (var i = t.length, a = n.length; i > 0 && t.charCodeAt(i - 1) === n.charCodeAt(a - 1);) i--, a--;
				for (var o = 0; o < i && t.charCodeAt(o) === n.charCodeAt(o);) o++;
				if (i -= o, a -= o, i === 0 || a < 3) return a;
				var s = 0, c, l, u, d, f, p, m, h, g, _, v, y, b = [];
				for (c = 0; c < i; c++) b.push(c + 1), b.push(t.charCodeAt(o + c));
				for (var x = b.length - 1; s < a - 3;) for (g = n.charCodeAt(o + (l = s)), _ = n.charCodeAt(o + (u = s + 1)), v = n.charCodeAt(o + (d = s + 2)), y = n.charCodeAt(o + (f = s + 3)), p = s += 4, c = 0; c < x; c += 2) m = b[c], h = b[c + 1], l = e(m, l, u, g, h), u = e(l, u, d, _, h), d = e(u, d, f, v, h), p = e(d, f, p, y, h), b[c] = p, f = d, d = u, u = l, l = m;
				for (; s < a;) for (g = n.charCodeAt(o + (l = s)), p = ++s, c = 0; c < x; c += 2) m = b[c], b[c] = p = e(m, l, p, g, b[c + 1]), l = m;
				return p;
			};
		}();
	}), b = c(() => {}), x = c(() => {}), S = {};
	u(S, {
		AnyNull: () => If.AnyNull,
		DMMF: () => mt,
		DbNull: () => If.DbNull,
		Debug: () => W,
		Decimal: () => Lf.Decimal,
		Extensions: () => C,
		JsonNull: () => If.JsonNull,
		NullTypes: () => If.NullTypes,
		ObjectEnumValue: () => If.ObjectEnumValue,
		PrismaClientInitializationError: () => $.PrismaClientInitializationError,
		PrismaClientKnownRequestError: () => $.PrismaClientKnownRequestError,
		PrismaClientRustPanicError: () => $.PrismaClientRustPanicError,
		PrismaClientUnknownRequestError: () => $.PrismaClientUnknownRequestError,
		PrismaClientValidationError: () => $.PrismaClientValidationError,
		Public: () => T,
		Sql: () => Ff.Sql,
		createParam: () => ir,
		defineDmmfProperty: () => Tr,
		deserializeJsonObject: () => Da,
		deserializeRawResult: () => zd,
		dmmfToRuntimeDataModel: () => A,
		empty: () => Ff.empty,
		getPrismaClient: () => xf,
		getRuntime: () => Pf,
		isAnyNull: () => If.isAnyNull,
		isDbNull: () => If.isDbNull,
		isJsonNull: () => If.isJsonNull,
		isObjectEnumValue: () => If.isObjectEnumValue,
		join: () => Ff.join,
		makeStrictEnum: () => Tf,
		makeTypedQueryFactory: () => jr,
		raw: () => Ff.raw,
		serializeJsonQuery: () => dr,
		skip: () => sr,
		sqltag: () => Ff.sql,
		warnOnce: () => ct
	}), t.exports = p(S);
	var C = {};
	u(C, {
		defineExtension: () => ee,
		getExtensionContext: () => w
	});
	function ee(e) {
		return typeof e == "function" ? e : (t) => t.$extends(e);
	}
	function w(e) {
		return e;
	}
	var T = {};
	u(T, { validator: () => E });
	function E(...e) {
		return (e) => e;
	}
	var D = class {
		_map = /* @__PURE__ */ new Map();
		get(e) {
			return this._map.get(e)?.value;
		}
		set(e, t) {
			this._map.set(e, { value: t });
		}
		getOrCreate(e, t) {
			let n = this._map.get(e);
			if (n) return n.value;
			let r = t();
			return this.set(e, r), r;
		}
	};
	function O(e) {
		return e.substring(0, 1).toLowerCase() + e.substring(1);
	}
	function te(e, t) {
		let n = {};
		for (let r of e) {
			let e = r[t];
			n[e] = r;
		}
		return n;
	}
	function k(e) {
		let t;
		return { get() {
			return t ||= { value: e() }, t.value;
		} };
	}
	function A(e) {
		return {
			models: ne(e.models),
			enums: ne(e.enums),
			types: ne(e.types)
		};
	}
	function ne(e) {
		let t = {};
		for (let { name: n, ...r } of e) t[n] = r;
		return t;
	}
	var re = j(), ie = {};
	u(ie, {
		$: () => de,
		bgBlack: () => z,
		bgBlue: () => V,
		bgCyan: () => Ee,
		bgGreen: () => we,
		bgMagenta: () => H,
		bgRed: () => B,
		bgWhite: () => De,
		bgYellow: () => Te,
		black: () => _e,
		blue: () => L,
		bold: () => pe,
		cyan: () => xe,
		dim: () => me,
		gray: () => R,
		green: () => ye,
		grey: () => Ce,
		hidden: () => F,
		inverse: () => P,
		italic: () => he,
		magenta: () => be,
		red: () => ve,
		reset: () => fe,
		strikethrough: () => ge,
		underline: () => N,
		white: () => Se,
		yellow: () => I
	});
	var oe, se, ce, le, ue = !0;
	typeof process < "u" && ({FORCE_COLOR: oe, NODE_DISABLE_COLORS: se, NO_COLOR: ce, TERM: le} = process.env || {}, ue = process.stdout && process.stdout.isTTY);
	var de = { enabled: !se && ce == null && le !== "dumb" && (oe != null && oe !== "0" || ue) };
	function M(e, t) {
		let n = RegExp(`\\x1b\\[${t}m`, "g"), r = `\x1B[${e}m`, i = `\x1B[${t}m`;
		return function(e) {
			return !de.enabled || e == null ? e : r + (~("" + e).indexOf(i) ? e.replace(n, i + r) : e) + i;
		};
	}
	var fe = M(0, 0), pe = M(1, 22), me = M(2, 22), he = M(3, 23), N = M(4, 24), P = M(7, 27), F = M(8, 28), ge = M(9, 29), _e = M(30, 39), ve = M(31, 39), ye = M(32, 39), I = M(33, 39), L = M(34, 39), be = M(35, 39), xe = M(36, 39), Se = M(37, 39), R = M(90, 39), Ce = M(90, 39), z = M(40, 49), B = M(41, 49), we = M(42, 49), Te = M(43, 49), V = M(44, 49), H = M(45, 49), Ee = M(46, 49), De = M(47, 49), U = 100, Oe = [
		"green",
		"yellow",
		"blue",
		"magenta",
		"cyan",
		"red"
	], ke = [], Ae = Date.now(), je = 0, Me = typeof process < "u" ? process.env : {};
	globalThis.DEBUG ??= Me.DEBUG ?? "", globalThis.DEBUG_COLORS ??= !Me.DEBUG_COLORS || Me.DEBUG_COLORS === "true";
	var Ne = {
		enable(e) {
			typeof e == "string" && (globalThis.DEBUG = e);
		},
		disable() {
			let e = globalThis.DEBUG;
			return globalThis.DEBUG = "", e;
		},
		enabled(e) {
			let t = globalThis.DEBUG.split(",").map((e) => e.replace(/[.+?^${}()|[\]\\]/g, "\\$&")), n = t.some((t) => t === "" || t[0] === "-" ? !1 : e.match(RegExp(t.split("*").join(".*") + "$"))), r = t.some((t) => t === "" || t[0] !== "-" ? !1 : e.match(RegExp(t.slice(1).split("*").join(".*") + "$")));
			return n && !r;
		},
		log: (...e) => {
			let [t, n, ...r] = e;
			(console.warn ?? console.log)(`${t} ${n}`, ...r);
		},
		formatters: {}
	};
	function Pe(e) {
		let t = {
			color: Oe[je++ % Oe.length],
			enabled: Ne.enabled(e),
			namespace: e,
			log: Ne.log,
			extend: () => {}
		};
		return new Proxy((...e) => {
			let { enabled: n, namespace: r, color: i, log: a } = t;
			if (e.length !== 0 && ke.push([r, ...e]), ke.length > U && ke.shift(), Ne.enabled(r) || n) {
				let t = e.map((e) => typeof e == "string" ? e : Fe(e)), n = `+${Date.now() - Ae}ms`;
				Ae = Date.now(), globalThis.DEBUG_COLORS ? a(ie[i](pe(r)), ...t, ie[i](n)) : a(r, ...t, n);
			}
		}, {
			get: (e, n) => t[n],
			set: (e, n, r) => t[n] = r
		});
	}
	var W = new Proxy(Pe, {
		get: (e, t) => Ne[t],
		set: (e, t, n) => Ne[t] = n
	});
	function Fe(e, t = 2) {
		let n = /* @__PURE__ */ new Set();
		return JSON.stringify(e, (e, t) => {
			if (typeof t == "object" && t) {
				if (n.has(t)) return "[Circular *]";
				n.add(t);
			} else if (typeof t == "bigint") return t.toString();
			return t;
		}, t);
	}
	function Ie(e = 7500) {
		let t = ke.map(([e, ...t]) => `${e} ${t.map((e) => typeof e == "string" ? e : JSON.stringify(e)).join(" ")}`).join("\n");
		return t.length < e ? t : t.slice(-e);
	}
	function Le() {
		ke.length = 0;
	}
	function Re(e, t) {
		throw Error(t);
	}
	var ze = f(g(), 1);
	function Be(e) {
		let t = (0, ze.default)(e);
		if (t === 0) return e;
		let n = RegExp(`^[ \\t]{${t}}`, "gm");
		return e.replace(n, "");
	}
	var Ve = "prisma+postgres:";
	function He(e) {
		return e?.toString().startsWith(`${Ve}//`) ?? !1;
	}
	function Ue(e) {
		if (!He(e)) return !1;
		let { host: t } = new URL(e);
		return t.includes("localhost") || t.includes("127.0.0.1") || t.includes("[::1]");
	}
	var We = {};
	u(We, {
		error: () => Xe,
		info: () => Ye,
		log: () => qe,
		query: () => Ze,
		should: () => Ke,
		tags: () => Ge,
		warn: () => Je
	});
	var Ge = {
		error: ve("prisma:error"),
		warn: I("prisma:warn"),
		info: xe("prisma:info"),
		query: L("prisma:query")
	}, Ke = { warn: () => !process.env.PRISMA_DISABLE_WARNINGS };
	function qe(...e) {
		console.log(...e);
	}
	function Je(e, ...t) {
		Ke.warn() && console.warn(`${Ge.warn} ${e}`, ...t);
	}
	function Ye(e, ...t) {
		console.info(`${Ge.info} ${e}`, ...t);
	}
	function Xe(e, ...t) {
		console.error(`${Ge.error} ${e}`, ...t);
	}
	function Ze(e, ...t) {
		console.log(`${Ge.query} ${e}`, ...t);
	}
	function Qe({ onlyFirst: e = !1 } = {}) {
		return RegExp("[\\u001B\\u009B][[\\]()#;?]*(?:(?:(?:(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]+)*|[a-zA-Z\\d]+(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]*)*)?(?:\\u0007|\\u001B\\u005C|\\u009C))|(?:(?:\\d{1,4}(?:;\\d{0,4})*)?[\\dA-PR-TZcf-nq-uy=><~]))", e ? void 0 : "g");
	}
	var $e = Qe();
	function et(e) {
		if (typeof e != "string") throw TypeError(`Expected a \`string\`, got \`${typeof e}\``);
		return e.replace($e, "");
	}
	var tt = f(ae("node:path"));
	function nt(e) {
		return tt.default.sep === tt.default.posix.sep ? e : e.split(tt.default.sep).join(tt.default.posix.sep);
	}
	function rt(e, t) {
		return Object.prototype.hasOwnProperty.call(e, t);
	}
	function it(e, t) {
		let n = {};
		for (let r of Object.keys(e)) n[r] = t(e[r], r);
		return n;
	}
	function at(e, t) {
		if (e.length === 0) return;
		let n = e[0];
		for (let r = 1; r < e.length; r++) t(n, e[r]) < 0 && (n = e[r]);
		return n;
	}
	function ot(e, t) {
		Object.defineProperty(e, "name", {
			value: t,
			configurable: !0
		});
	}
	var st = /* @__PURE__ */ new Set(), ct = (e, t, ...n) => {
		st.has(e) || (st.add(e), Je(t, ...n));
	};
	function lt(e) {
		return e instanceof Date || Object.prototype.toString.call(e) === "[object Date]";
	}
	function ut(e) {
		return e.toString() !== "Invalid Date";
	}
	var dt = j();
	function ft(e) {
		return dt.Decimal.isDecimal(e) ? !0 : typeof e == "object" && !!e && typeof e.s == "number" && typeof e.e == "number" && typeof e.toFixed == "function" && Array.isArray(e.d);
	}
	var pt = j(), mt = {};
	u(mt, {
		ModelAction: () => gt,
		datamodelEnumToSchemaEnum: () => ht
	});
	function ht(e) {
		return {
			name: e.name,
			values: e.values.map((e) => e.name)
		};
	}
	var gt = ((e) => (e.findUnique = "findUnique", e.findUniqueOrThrow = "findUniqueOrThrow", e.findFirst = "findFirst", e.findFirstOrThrow = "findFirstOrThrow", e.findMany = "findMany", e.create = "create", e.createMany = "createMany", e.createManyAndReturn = "createManyAndReturn", e.update = "update", e.updateMany = "updateMany", e.updateManyAndReturn = "updateManyAndReturn", e.upsert = "upsert", e.delete = "delete", e.deleteMany = "deleteMany", e.groupBy = "groupBy", e.count = "count", e.aggregate = "aggregate", e.findRaw = "findRaw", e.aggregateRaw = "aggregateRaw", e))(gt || {}), _t = f(_()), vt = f(ae("node:fs")), yt = {
		keyword: xe,
		entity: xe,
		value: (e) => pe(L(e)),
		punctuation: L,
		directive: xe,
		function: xe,
		variable: (e) => pe(L(e)),
		string: (e) => pe(ye(e)),
		boolean: I,
		number: xe,
		comment: R
	}, bt = (e) => e, xt = {}, St = 0, G = {
		manual: xt.Prism && xt.Prism.manual,
		disableWorkerMessageHandler: xt.Prism && xt.Prism.disableWorkerMessageHandler,
		util: {
			encode: function(e) {
				if (e instanceof Ct) {
					let t = e;
					return new Ct(t.type, G.util.encode(t.content), t.alias);
				}
				return Array.isArray(e) ? e.map(G.util.encode) : e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\u00a0/g, " ");
			},
			type: function(e) {
				return Object.prototype.toString.call(e).slice(8, -1);
			},
			objId: function(e) {
				return e.__id || Object.defineProperty(e, "__id", { value: ++St }), e.__id;
			},
			clone: function e(t, n) {
				let r, i, a = G.util.type(t);
				switch (n ||= {}, a) {
					case "Object":
						if (i = G.util.objId(t), n[i]) return n[i];
						r = {}, n[i] = r;
						for (let i in t) t.hasOwnProperty(i) && (r[i] = e(t[i], n));
						return r;
					case "Array": return i = G.util.objId(t), n[i] ? n[i] : (r = [], n[i] = r, t.forEach(function(t, i) {
						r[i] = e(t, n);
					}), r);
					default: return t;
				}
			}
		},
		languages: {
			extend: function(e, t) {
				let n = G.util.clone(G.languages[e]);
				for (let e in t) n[e] = t[e];
				return n;
			},
			insertBefore: function(e, t, n, r) {
				r ||= G.languages;
				let i = r[e], a = {};
				for (let e in i) if (i.hasOwnProperty(e)) {
					if (e == t) for (let e in n) n.hasOwnProperty(e) && (a[e] = n[e]);
					n.hasOwnProperty(e) || (a[e] = i[e]);
				}
				let o = r[e];
				return r[e] = a, G.languages.DFS(G.languages, function(t, n) {
					n === o && t != e && (this[t] = a);
				}), a;
			},
			DFS: function e(t, n, r, i) {
				i ||= {};
				let a = G.util.objId;
				for (let o in t) if (t.hasOwnProperty(o)) {
					n.call(t, o, t[o], r || o);
					let s = t[o], c = G.util.type(s);
					c === "Object" && !i[a(s)] ? (i[a(s)] = !0, e(s, n, null, i)) : c === "Array" && !i[a(s)] && (i[a(s)] = !0, e(s, n, o, i));
				}
			}
		},
		plugins: {},
		highlight: function(e, t, n) {
			let r = {
				code: e,
				grammar: t,
				language: n
			};
			return G.hooks.run("before-tokenize", r), r.tokens = G.tokenize(r.code, r.grammar), G.hooks.run("after-tokenize", r), Ct.stringify(G.util.encode(r.tokens), r.language);
		},
		matchGrammar: function(e, t, n, r, i, a, o) {
			for (let h in n) {
				if (!n.hasOwnProperty(h) || !n[h]) continue;
				if (h == o) return;
				let g = n[h];
				g = G.util.type(g) === "Array" ? g : [g];
				for (let o = 0; o < g.length; ++o) {
					let _ = g[o], v = _.inside, y = !!_.lookbehind, b = !!_.greedy, x = 0, S = _.alias;
					if (b && !_.pattern.global) {
						let e = _.pattern.toString().match(/[imuy]*$/)[0];
						_.pattern = RegExp(_.pattern.source, e + "g");
					}
					_ = _.pattern || _;
					for (let o = r, g = i; o < t.length; g += t[o].length, ++o) {
						let r = t[o];
						if (t.length > e.length) return;
						if (r instanceof Ct) continue;
						if (b && o != t.length - 1) {
							_.lastIndex = g;
							var s = _.exec(e);
							if (!s) break;
							var c = s.index + (y ? s[1].length : 0), l = s.index + s[0].length, u = o, d = g;
							for (let e = t.length; u < e && (d < l || !t[u].type && !t[u - 1].greedy); ++u) d += t[u].length, c >= d && (++o, g = d);
							if (t[o] instanceof Ct) continue;
							f = u - o, r = e.slice(g, d), s.index -= g;
						} else {
							_.lastIndex = 0;
							var s = _.exec(r), f = 1;
						}
						if (!s) {
							if (a) break;
							continue;
						}
						y && (x = s[1] ? s[1].length : 0);
						var c = s.index + x, s = s[0].slice(x), l = c + s.length, p = r.slice(0, c), m = r.slice(l);
						let i = [o, f];
						p && (++o, g += p.length, i.push(p));
						let C = new Ct(h, v ? G.tokenize(s, v) : s, S, s, b);
						if (i.push(C), m && i.push(m), Array.prototype.splice.apply(t, i), f != 1 && G.matchGrammar(e, t, n, o, g, !0, h), a) break;
					}
				}
			}
		},
		tokenize: function(e, t) {
			let n = [e], r = t.rest;
			if (r) {
				for (let e in r) t[e] = r[e];
				delete t.rest;
			}
			return G.matchGrammar(e, n, t, 0, 0, !1), n;
		},
		hooks: {
			all: {},
			add: function(e, t) {
				let n = G.hooks.all;
				n[e] = n[e] || [], n[e].push(t);
			},
			run: function(e, t) {
				let n = G.hooks.all[e];
				if (n && n.length) for (var r = 0, i; i = n[r++];) i(t);
			}
		},
		Token: Ct
	};
	G.languages.clike = {
		comment: [{
			pattern: /(^|[^\\])\/\*[\s\S]*?(?:\*\/|$)/,
			lookbehind: !0
		}, {
			pattern: /(^|[^\\:])\/\/.*/,
			lookbehind: !0,
			greedy: !0
		}],
		string: {
			pattern: /(["'])(?:\\(?:\r\n|[\s\S])|(?!\1)[^\\\r\n])*\1/,
			greedy: !0
		},
		"class-name": {
			pattern: /((?:\b(?:class|interface|extends|implements|trait|instanceof|new)\s+)|(?:catch\s+\())[\w.\\]+/i,
			lookbehind: !0,
			inside: { punctuation: /[.\\]/ }
		},
		keyword: /\b(?:if|else|while|do|for|return|in|instanceof|function|new|try|throw|catch|finally|null|break|continue)\b/,
		boolean: /\b(?:true|false)\b/,
		function: /\w+(?=\()/,
		number: /\b0x[\da-f]+\b|(?:\b\d+\.?\d*|\B\.\d+)(?:e[+-]?\d+)?/i,
		operator: /--?|\+\+?|!=?=?|<=?|>=?|==?=?|&&?|\|\|?|\?|\*|\/|~|\^|%/,
		punctuation: /[{}[\];(),.:]/
	}, G.languages.javascript = G.languages.extend("clike", {
		"class-name": [G.languages.clike["class-name"], {
			pattern: /(^|[^$\w\xA0-\uFFFF])[_$A-Z\xA0-\uFFFF][$\w\xA0-\uFFFF]*(?=\.(?:prototype|constructor))/,
			lookbehind: !0
		}],
		keyword: [{
			pattern: /((?:^|})\s*)(?:catch|finally)\b/,
			lookbehind: !0
		}, {
			pattern: /(^|[^.])\b(?:as|async(?=\s*(?:function\b|\(|[$\w\xA0-\uFFFF]|$))|await|break|case|class|const|continue|debugger|default|delete|do|else|enum|export|extends|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|set|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)\b/,
			lookbehind: !0
		}],
		number: /\b(?:(?:0[xX](?:[\dA-Fa-f](?:_[\dA-Fa-f])?)+|0[bB](?:[01](?:_[01])?)+|0[oO](?:[0-7](?:_[0-7])?)+)n?|(?:\d(?:_\d)?)+n|NaN|Infinity)\b|(?:\b(?:\d(?:_\d)?)+\.?(?:\d(?:_\d)?)*|\B\.(?:\d(?:_\d)?)+)(?:[Ee][+-]?(?:\d(?:_\d)?)+)?/,
		function: /[_$a-zA-Z\xA0-\uFFFF][$\w\xA0-\uFFFF]*(?=\s*(?:\.\s*(?:apply|bind|call)\s*)?\()/,
		operator: /-[-=]?|\+[+=]?|!=?=?|<<?=?|>>?>?=?|=(?:==?|>)?|&[&=]?|\|[|=]?|\*\*?=?|\/=?|~|\^=?|%=?|\?|\.{3}/
	}), G.languages.javascript["class-name"][0].pattern = /(\b(?:class|interface|extends|implements|instanceof|new)\s+)[\w.\\]+/, G.languages.insertBefore("javascript", "keyword", {
		regex: {
			pattern: /((?:^|[^$\w\xA0-\uFFFF."'\])\s])\s*)\/(\[(?:[^\]\\\r\n]|\\.)*]|\\.|[^/\\\[\r\n])+\/[gimyus]{0,6}(?=\s*($|[\r\n,.;})\]]))/,
			lookbehind: !0,
			greedy: !0
		},
		"function-variable": {
			pattern: /[_$a-zA-Z\xA0-\uFFFF][$\w\xA0-\uFFFF]*(?=\s*[=:]\s*(?:async\s*)?(?:\bfunction\b|(?:\((?:[^()]|\([^()]*\))*\)|[_$a-zA-Z\xA0-\uFFFF][$\w\xA0-\uFFFF]*)\s*=>))/,
			alias: "function"
		},
		parameter: [
			{
				pattern: /(function(?:\s+[_$A-Za-z\xA0-\uFFFF][$\w\xA0-\uFFFF]*)?\s*\(\s*)(?!\s)(?:[^()]|\([^()]*\))+?(?=\s*\))/,
				lookbehind: !0,
				inside: G.languages.javascript
			},
			{
				pattern: /[_$a-z\xA0-\uFFFF][$\w\xA0-\uFFFF]*(?=\s*=>)/i,
				inside: G.languages.javascript
			},
			{
				pattern: /(\(\s*)(?!\s)(?:[^()]|\([^()]*\))+?(?=\s*\)\s*=>)/,
				lookbehind: !0,
				inside: G.languages.javascript
			},
			{
				pattern: /((?:\b|\s|^)(?!(?:as|async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|set|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)(?![$\w\xA0-\uFFFF]))(?:[_$A-Za-z\xA0-\uFFFF][$\w\xA0-\uFFFF]*\s*)\(\s*)(?!\s)(?:[^()]|\([^()]*\))+?(?=\s*\)\s*\{)/,
				lookbehind: !0,
				inside: G.languages.javascript
			}
		],
		constant: /\b[A-Z](?:[A-Z_]|\dx?)*\b/
	}), G.languages.markup && G.languages.markup.tag.addInlined("script", "javascript"), G.languages.js = G.languages.javascript, G.languages.typescript = G.languages.extend("javascript", {
		keyword: /\b(?:abstract|as|async|await|break|case|catch|class|const|constructor|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|is|keyof|let|module|namespace|new|null|of|package|private|protected|public|readonly|return|require|set|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\b/,
		builtin: /\b(?:string|Function|any|number|boolean|Array|symbol|console|Promise|unknown|never)\b/
	}), G.languages.ts = G.languages.typescript;
	function Ct(e, t, n, r, i) {
		this.type = e, this.content = t, this.alias = n, this.length = (r || "").length | 0, this.greedy = !!i;
	}
	Ct.stringify = function(e, t) {
		return typeof e == "string" ? e : Array.isArray(e) ? e.map(function(e) {
			return Ct.stringify(e, t);
		}).join("") : wt(e.type)(e.content);
	};
	function wt(e) {
		return yt[e] || bt;
	}
	function Tt(e) {
		return Et(e, G.languages.javascript);
	}
	function Et(e, t) {
		return G.tokenize(e, t).map((e) => Ct.stringify(e)).join("");
	}
	function Dt(e) {
		return Be(e);
	}
	var Ot = class e {
		firstLineNumber;
		lines;
		static read(t) {
			let n;
			try {
				n = vt.default.readFileSync(t, "utf-8");
			} catch {
				return null;
			}
			return e.fromContent(n);
		}
		static fromContent(t) {
			let n = t.split(/\r?\n/);
			return new e(1, n);
		}
		constructor(e, t) {
			this.firstLineNumber = e, this.lines = t;
		}
		get lastLineNumber() {
			return this.firstLineNumber + this.lines.length - 1;
		}
		mapLineAt(t, n) {
			if (t < this.firstLineNumber || t > this.lastLineNumber) return this;
			let r = t - this.firstLineNumber, i = [...this.lines];
			return i[r] = n(i[r]), new e(this.firstLineNumber, i);
		}
		mapLines(t) {
			return new e(this.firstLineNumber, this.lines.map((e, n) => t(e, this.firstLineNumber + n)));
		}
		lineAt(e) {
			return this.lines[e - this.firstLineNumber];
		}
		prependSymbolAt(e, t) {
			return this.mapLines((n, r) => r === e ? `${t} ${n}` : `  ${n}`);
		}
		slice(t, n) {
			let r = Math.max(t, this.firstLineNumber), i = Math.min(n, this.lastLineNumber);
			if (r > i) return new e(t, []);
			let a = this.lines.slice(r - this.firstLineNumber, i - this.firstLineNumber + 1).join("\n");
			return new e(r, Dt(a).split("\n"));
		}
		highlight() {
			let t = Tt(this.toString());
			return new e(this.firstLineNumber, t.split("\n"));
		}
		toString() {
			return this.lines.join("\n");
		}
	}, kt = {
		red: ve,
		gray: R,
		dim: me,
		bold: pe,
		underline: N,
		highlightSource: (e) => e.highlight()
	}, At = {
		red: (e) => e,
		gray: (e) => e,
		dim: (e) => e,
		bold: (e) => e,
		underline: (e) => e,
		highlightSource: (e) => e
	};
	function jt({ message: e, originalMethod: t, isPanic: n, callArguments: r }) {
		return {
			functionName: `prisma.${t}()`,
			message: e,
			isPanic: n ?? !1,
			callArguments: r
		};
	}
	function K({ callsite: e, message: t, originalMethod: n, isPanic: r, callArguments: i }, a) {
		let o = jt({
			message: t,
			originalMethod: n,
			isPanic: r,
			callArguments: i
		});
		if (!e || typeof window < "u" || process.env.NODE_ENV === "production") return o;
		let s = e.getLocation();
		if (!s || !s.lineNumber || !s.columnNumber) return o;
		let c = Math.max(1, s.lineNumber - 3), l = Ot.read(s.fileName)?.slice(c, s.lineNumber), u = l?.lineAt(s.lineNumber);
		if (l && u) {
			let e = Nt(u), t = Mt(u);
			if (!t) return o;
			o.functionName = `${t.code})`, o.location = s, r || (l = l.mapLineAt(s.lineNumber, (e) => e.slice(0, t.openingBraceIndex))), l = a.highlightSource(l);
			let n = String(l.lastLineNumber).length;
			if (o.contextLines = l.mapLines((e, t) => a.gray(String(t).padStart(n)) + " " + e).mapLines((e) => a.dim(e)).prependSymbolAt(s.lineNumber, a.bold(a.red("→"))), i) {
				let t = e + n + 1;
				t += 2, o.callArguments = (0, _t.default)(i, t).slice(t);
			}
		}
		return o;
	}
	function Mt(e) {
		let t = Object.keys(gt).join("|"), n = new RegExp(String.raw`\.(${t})\(`).exec(e);
		if (n) {
			let t = n.index + n[0].length, r = e.lastIndexOf(" ", n.index) + 1;
			return {
				code: e.slice(r, t),
				openingBraceIndex: t
			};
		}
		return null;
	}
	function Nt(e) {
		let t = 0;
		for (let n = 0; n < e.length; n++) {
			if (e.charAt(n) !== " ") return t;
			t++;
		}
		return t;
	}
	function Pt({ functionName: e, location: t, message: n, isPanic: r, contextLines: i, callArguments: a }, o) {
		let s = [""], c = t ? " in" : ":";
		if (r ? (s.push(o.red(`Oops, an unknown error occurred! This is ${o.bold("on us")}, you did nothing wrong.`)), s.push(o.red(`It occurred in the ${o.bold(`\`${e}\``)} invocation${c}`))) : s.push(o.red(`Invalid ${o.bold(`\`${e}\``)} invocation${c}`)), t && s.push(o.underline(Ft(t))), i) {
			s.push("");
			let e = [i.toString()];
			a && (e.push(a), e.push(o.dim(")"))), s.push(e.join("")), a && s.push("");
		} else s.push(""), a && s.push(a), s.push("");
		return s.push(n), s.join("\n");
	}
	function Ft(e) {
		let t = [e.fileName];
		return e.lineNumber && t.push(String(e.lineNumber)), e.columnNumber && t.push(String(e.columnNumber)), t.join(":");
	}
	function It(e) {
		let t = e.showColors ? kt : At, n;
		return n = K(e, t), Pt(n, t);
	}
	var Lt = f(y());
	function Rt(e, t, n) {
		let r = Ht(Bt(zt(e)));
		r ? an(r, t, n) : t.addErrorMessage(() => "Unknown error");
	}
	function zt(e) {
		return e.errors.flatMap((e) => e.kind === "Union" ? zt(e) : [e]);
	}
	function Bt(e) {
		let t = /* @__PURE__ */ new Map(), n = [];
		for (let r of e) {
			if (r.kind !== "InvalidArgumentType") {
				n.push(r);
				continue;
			}
			let e = `${r.selectionPath.join(".")}:${r.argumentPath.join(".")}`, i = t.get(e);
			i ? t.set(e, {
				...r,
				argument: {
					...r.argument,
					typeNames: Vt(i.argument.typeNames, r.argument.typeNames)
				}
			}) : t.set(e, r);
		}
		return n.push(...t.values()), n;
	}
	function Vt(e, t) {
		return [...new Set(e.concat(t))];
	}
	function Ht(e) {
		return at(e, (e, t) => {
			let n = Ut(e), r = Ut(t);
			return n === r ? Wt(e) - Wt(t) : n - r;
		});
	}
	function Ut(e) {
		let t = 0;
		return Array.isArray(e.selectionPath) && (t += e.selectionPath.length), Array.isArray(e.argumentPath) && (t += e.argumentPath.length), t;
	}
	function Wt(e) {
		switch (e.kind) {
			case "InvalidArgumentValue":
			case "ValueTooLarge": return 20;
			case "InvalidArgumentType": return 10;
			case "RequiredArgumentMissing": return -10;
			default: return 0;
		}
	}
	var Gt = class {
		constructor(e, t) {
			this.name = e, this.value = t;
		}
		isRequired = !1;
		makeRequired() {
			return this.isRequired = !0, this;
		}
		write(e) {
			let { colors: { green: t } } = e.context;
			e.addMarginSymbol(t(this.isRequired ? "+" : "?")), e.write(t(this.name)), this.isRequired || e.write(t("?")), e.write(t(": ")), typeof this.value == "string" ? e.write(t(this.value)) : e.write(this.value);
		}
	};
	x();
	var Kt = class {
		constructor(e = 0, t) {
			this.context = t, this.currentIndent = e;
		}
		lines = [];
		currentLine = "";
		currentIndent = 0;
		marginSymbol;
		afterNextNewLineCallback;
		write(e) {
			return typeof e == "string" ? this.currentLine += e : e.write(this), this;
		}
		writeJoined(e, t, n = (e, t) => t.write(e)) {
			let r = t.length - 1;
			for (let i = 0; i < t.length; i++) n(t[i], this), i !== r && this.write(e);
			return this;
		}
		writeLine(e) {
			return this.write(e).newLine();
		}
		newLine() {
			this.lines.push(this.indentedCurrentLine()), this.currentLine = "", this.marginSymbol = void 0;
			let e = this.afterNextNewLineCallback;
			return this.afterNextNewLineCallback = void 0, e?.(), this;
		}
		withIndent(e) {
			return this.indent(), e(this), this.unindent(), this;
		}
		afterNextNewline(e) {
			return this.afterNextNewLineCallback = e, this;
		}
		indent() {
			return this.currentIndent++, this;
		}
		unindent() {
			return this.currentIndent > 0 && this.currentIndent--, this;
		}
		addMarginSymbol(e) {
			return this.marginSymbol = e, this;
		}
		toString() {
			return this.lines.concat(this.indentedCurrentLine()).join("\n");
		}
		getCurrentLineLength() {
			return this.currentLine.length;
		}
		indentedCurrentLine() {
			let e = this.currentLine.padStart(this.currentLine.length + 2 * this.currentIndent);
			return this.marginSymbol ? this.marginSymbol + e.slice(1) : e;
		}
	};
	b();
	var qt = class {
		constructor(e) {
			this.value = e;
		}
		write(e) {
			e.write(this.value);
		}
		markAsError() {
			this.value.markAsError();
		}
	}, Jt = (e) => e, Yt = {
		bold: Jt,
		red: Jt,
		green: Jt,
		dim: Jt,
		enabled: !1
	}, Xt = {
		bold: pe,
		red: ve,
		green: ye,
		dim: me,
		enabled: !0
	}, Zt = { write(e) {
		e.writeLine(",");
	} }, Qt = class {
		constructor(e) {
			this.contents = e;
		}
		isUnderlined = !1;
		color = (e) => e;
		underline() {
			return this.isUnderlined = !0, this;
		}
		setColor(e) {
			return this.color = e, this;
		}
		write(e) {
			let t = e.getCurrentLineLength();
			e.write(this.color(this.contents)), this.isUnderlined && e.afterNextNewline(() => {
				e.write(" ".repeat(t)).writeLine(this.color("~".repeat(this.contents.length)));
			});
		}
	}, $t = class {
		hasError = !1;
		markAsError() {
			return this.hasError = !0, this;
		}
	}, en = class extends $t {
		items = [];
		addItem(e) {
			return this.items.push(new qt(e)), this;
		}
		getField(e) {
			return this.items[e];
		}
		getPrintWidth() {
			return this.items.length === 0 ? 2 : Math.max(...this.items.map((e) => e.value.getPrintWidth())) + 2;
		}
		write(e) {
			this.items.length === 0 ? this.writeEmpty(e) : this.writeWithItems(e);
		}
		writeEmpty(e) {
			let t = new Qt("[]");
			this.hasError && t.setColor(e.context.colors.red).underline(), e.write(t);
		}
		writeWithItems(e) {
			let { colors: t } = e.context;
			e.writeLine("[").withIndent(() => e.writeJoined(Zt, this.items).newLine()).write("]"), this.hasError && e.afterNextNewline(() => {
				e.writeLine(t.red("~".repeat(this.getPrintWidth())));
			});
		}
		asObject() {}
	}, tn = class e extends $t {
		fields = {};
		suggestions = [];
		addField(e) {
			this.fields[e.name] = e;
		}
		addSuggestion(e) {
			this.suggestions.push(e);
		}
		getField(e) {
			return this.fields[e];
		}
		getDeepField(t) {
			let [n, ...r] = t, i = this.getField(n);
			if (!i) return;
			let a = i;
			for (let t of r) {
				let n;
				if (a.value instanceof e ? n = a.value.getField(t) : a.value instanceof en && (n = a.value.getField(Number(t))), !n) return;
				a = n;
			}
			return a;
		}
		getDeepFieldValue(e) {
			return e.length === 0 ? this : this.getDeepField(e)?.value;
		}
		hasField(e) {
			return !!this.getField(e);
		}
		removeAllFields() {
			this.fields = {};
		}
		removeField(e) {
			delete this.fields[e];
		}
		getFields() {
			return this.fields;
		}
		isEmpty() {
			return Object.keys(this.fields).length === 0;
		}
		getFieldValue(e) {
			return this.getField(e)?.value;
		}
		getDeepSubSelectionValue(t) {
			let n = this;
			for (let r of t) {
				if (!(n instanceof e)) return;
				let t = n.getSubSelectionValue(r);
				if (!t) return;
				n = t;
			}
			return n;
		}
		getDeepSelectionParent(t) {
			let n = this.getSelectionParent();
			if (!n) return;
			let r = n;
			for (let n of t) {
				let t = r.value.getFieldValue(n);
				if (!t || !(t instanceof e)) return;
				let i = t.getSelectionParent();
				if (!i) return;
				r = i;
			}
			return r;
		}
		getSelectionParent() {
			let e = this.getField("select")?.value.asObject();
			if (e) return {
				kind: "select",
				value: e
			};
			let t = this.getField("include")?.value.asObject();
			if (t) return {
				kind: "include",
				value: t
			};
		}
		getSubSelectionValue(e) {
			return this.getSelectionParent()?.value.fields[e].value;
		}
		getPrintWidth() {
			let e = Object.values(this.fields);
			return e.length == 0 ? 2 : Math.max(...e.map((e) => e.getPrintWidth())) + 2;
		}
		write(e) {
			let t = Object.values(this.fields);
			t.length === 0 && this.suggestions.length === 0 ? this.writeEmpty(e) : this.writeWithContents(e, t);
		}
		asObject() {
			return this;
		}
		writeEmpty(e) {
			let t = new Qt("{}");
			this.hasError && t.setColor(e.context.colors.red).underline(), e.write(t);
		}
		writeWithContents(e, t) {
			e.writeLine("{").withIndent(() => {
				e.writeJoined(Zt, [...t, ...this.suggestions]).newLine();
			}), e.write("}"), this.hasError && e.afterNextNewline(() => {
				e.writeLine(e.context.colors.red("~".repeat(this.getPrintWidth())));
			});
		}
	}, nn = class extends $t {
		constructor(e) {
			super(), this.text = e;
		}
		getPrintWidth() {
			return this.text.length;
		}
		write(e) {
			let t = new Qt(this.text);
			this.hasError && t.underline().setColor(e.context.colors.red), e.write(t);
		}
		asObject() {}
	}, rn = class {
		fields = [];
		addField(e, t) {
			return this.fields.push({ write(n) {
				let { green: r, dim: i } = n.context.colors;
				n.write(r(i(`${e}: ${t}`))).addMarginSymbol(r(i("+")));
			} }), this;
		}
		write(e) {
			let { colors: { green: t } } = e.context;
			e.writeLine(t("{")).withIndent(() => {
				e.writeJoined(Zt, this.fields).newLine();
			}).write(t("}")).addMarginSymbol(t("+"));
		}
	};
	function an(e, t, n) {
		switch (e.kind) {
			case "MutuallyExclusiveFields":
				on(e, t);
				break;
			case "IncludeOnScalar":
				sn(e, t);
				break;
			case "EmptySelection":
				cn(e, t, n);
				break;
			case "UnknownSelectionField":
				fn(e, t);
				break;
			case "InvalidSelectionValue":
				pn(e, t);
				break;
			case "UnknownArgument":
				mn(e, t);
				break;
			case "UnknownInputField":
				hn(e, t);
				break;
			case "RequiredArgumentMissing":
				_n(e, t);
				break;
			case "InvalidArgumentType":
				yn(e, t);
				break;
			case "InvalidArgumentValue":
				bn(e, t);
				break;
			case "ValueTooLarge":
				xn(e, t);
				break;
			case "SomeFieldsMissing":
				Sn(e, t);
				break;
			case "TooManyFieldsGiven":
				Cn(e, t);
				break;
			case "Union":
				Rt(e, t, n);
				break;
			default: throw Error("not implemented: " + e.kind);
		}
	}
	function on(e, t) {
		let n = t.arguments.getDeepSubSelectionValue(e.selectionPath)?.asObject();
		n && (n.getField(e.firstField)?.markAsError(), n.getField(e.secondField)?.markAsError()), t.addErrorMessage((t) => `Please ${t.bold("either")} use ${t.green(`\`${e.firstField}\``)} or ${t.green(`\`${e.secondField}\``)}, but ${t.red("not both")} at the same time.`);
	}
	function sn(e, t) {
		let [n, r] = An(e.selectionPath), i = e.outputType, a = t.arguments.getDeepSelectionParent(n)?.value;
		if (a && (a.getField(r)?.markAsError(), i)) for (let e of i.fields) e.isRelation && a.addSuggestion(new Gt(e.name, "true"));
		t.addErrorMessage((e) => {
			let t = `Invalid scalar field ${e.red(`\`${r}\``)} for ${e.bold("include")} statement`;
			return t += i ? ` on model ${e.bold(i.name)}. ${jn(e)}` : ".", t += `
Note that ${e.bold("include")} statements only accept relation fields.`, t;
		});
	}
	function cn(e, t, n) {
		let r = t.arguments.getDeepSubSelectionValue(e.selectionPath)?.asObject();
		if (r) {
			let n = r.getField("omit")?.value.asObject();
			if (n) {
				ln(e, t, n);
				return;
			}
			if (r.hasField("select")) {
				un(e, t);
				return;
			}
		}
		n?.[O(e.outputType.name)] ? dn(e, t) : t.addErrorMessage(() => `Unknown field at "${e.selectionPath.join(".")} selection"`);
	}
	function ln(e, t, n) {
		n.removeAllFields();
		for (let t of e.outputType.fields) n.addSuggestion(new Gt(t.name, "false"));
		t.addErrorMessage((t) => `The ${t.red("omit")} statement includes every field of the model ${t.bold(e.outputType.name)}. At least one field must be included in the result`);
	}
	function un(e, t) {
		let n = e.outputType, r = t.arguments.getDeepSelectionParent(e.selectionPath)?.value, i = r?.isEmpty() ?? !1;
		r && (r.removeAllFields(), wn(r, n)), t.addErrorMessage((e) => i ? `The ${e.red("`select`")} statement for type ${e.bold(n.name)} must not be empty. ${jn(e)}` : `The ${e.red("`select`")} statement for type ${e.bold(n.name)} needs ${e.bold("at least one truthy value")}.`);
	}
	function dn(e, t) {
		let n = new rn();
		for (let t of e.outputType.fields) t.isRelation || n.addField(t.name, "false");
		let r = new Gt("omit", n).makeRequired();
		if (e.selectionPath.length === 0) t.arguments.addSuggestion(r);
		else {
			let [n, i] = An(e.selectionPath), a = t.arguments.getDeepSelectionParent(n)?.value.asObject()?.getField(i);
			if (a) {
				let e = a?.value.asObject() ?? new tn();
				e.addSuggestion(r), a.value = e;
			}
		}
		t.addErrorMessage((t) => `The global ${t.red("omit")} configuration excludes every field of the model ${t.bold(e.outputType.name)}. At least one field must be included in the result`);
	}
	function fn(e, t) {
		let n = On(e.selectionPath, t);
		if (n.parentKind !== "unknown") {
			n.field.markAsError();
			let t = n.parent;
			switch (n.parentKind) {
				case "select":
					wn(t, e.outputType);
					break;
				case "include":
					Tn(t, e.outputType);
					break;
				case "omit": En(t, e.outputType);
			}
		}
		t.addErrorMessage((t) => {
			let r = [`Unknown field ${t.red(`\`${n.fieldName}\``)}`];
			return n.parentKind !== "unknown" && r.push(`for ${t.bold(n.parentKind)} statement`), r.push(`on model ${t.bold(`\`${e.outputType.name}\``)}.`), r.push(jn(t)), r.join(" ");
		});
	}
	function pn(e, t) {
		let n = On(e.selectionPath, t);
		n.parentKind !== "unknown" && n.field.value.markAsError(), t.addErrorMessage((t) => `Invalid value for selection field \`${t.red(n.fieldName)}\`: ${e.underlyingError}`);
	}
	function mn(e, t) {
		let n = e.argumentPath[0], r = t.arguments.getDeepSubSelectionValue(e.selectionPath)?.asObject();
		r && (r.getField(n)?.markAsError(), Dn(r, e.arguments)), t.addErrorMessage((t) => gn(t, n, e.arguments.map((e) => e.name)));
	}
	function hn(e, t) {
		let [n, r] = An(e.argumentPath), i = t.arguments.getDeepSubSelectionValue(e.selectionPath)?.asObject();
		if (i) {
			i.getDeepField(e.argumentPath)?.markAsError();
			let t = i.getDeepFieldValue(n)?.asObject();
			t && kn(t, e.inputType);
		}
		t.addErrorMessage((t) => gn(t, r, e.inputType.fields.map((e) => e.name)));
	}
	function gn(e, t, n) {
		let r = [`Unknown argument \`${e.red(t)}\`.`], i = Pn(t, n);
		return i && r.push(`Did you mean \`${e.green(i)}\`?`), n.length > 0 && r.push(jn(e)), r.join(" ");
	}
	function _n(e, t) {
		let n;
		t.addErrorMessage((e) => n?.value instanceof nn && n.value.text === "null" ? `Argument \`${e.green(a)}\` must not be ${e.red("null")}.` : `Argument \`${e.green(a)}\` is missing.`);
		let r = t.arguments.getDeepSubSelectionValue(e.selectionPath)?.asObject();
		if (!r) return;
		let [i, a] = An(e.argumentPath), o = new rn(), s = r.getDeepFieldValue(i)?.asObject();
		if (s) {
			if (n = s.getField(a), n && s.removeField(a), e.inputTypes.length === 1 && e.inputTypes[0].kind === "object") {
				for (let t of e.inputTypes[0].fields) o.addField(t.name, t.typeNames.join(" | "));
				s.addSuggestion(new Gt(a, o).makeRequired());
			} else {
				let t = e.inputTypes.map(vn).join(" | ");
				s.addSuggestion(new Gt(a, t).makeRequired());
			}
			if (e.dependentArgumentPath) {
				r.getDeepField(e.dependentArgumentPath)?.markAsError();
				let [, n] = An(e.dependentArgumentPath);
				t.addErrorMessage((e) => `Argument \`${e.green(a)}\` is required because argument \`${e.green(n)}\` was provided.`);
			}
		}
	}
	function vn(e) {
		return e.kind === "list" ? `${vn(e.elementType)}[]` : e.name;
	}
	function yn(e, t) {
		let n = e.argument.name, r = t.arguments.getDeepSubSelectionValue(e.selectionPath)?.asObject();
		r && r.getDeepFieldValue(e.argumentPath)?.markAsError(), t.addErrorMessage((t) => {
			let r = Mn("or", e.argument.typeNames.map((e) => t.green(e)));
			return `Argument \`${t.bold(n)}\`: Invalid value provided. Expected ${r}, provided ${t.red(e.inferredType)}.`;
		});
	}
	function bn(e, t) {
		let n = e.argument.name, r = t.arguments.getDeepSubSelectionValue(e.selectionPath)?.asObject();
		r && r.getDeepFieldValue(e.argumentPath)?.markAsError(), t.addErrorMessage((t) => {
			let r = [`Invalid value for argument \`${t.bold(n)}\``];
			if (e.underlyingError && r.push(`: ${e.underlyingError}`), r.push("."), e.argument.typeNames.length > 0) {
				let n = Mn("or", e.argument.typeNames.map((e) => t.green(e)));
				r.push(` Expected ${n}.`);
			}
			return r.join("");
		});
	}
	function xn(e, t) {
		let n = e.argument.name, r = t.arguments.getDeepSubSelectionValue(e.selectionPath)?.asObject(), i;
		if (r) {
			let t = r.getDeepField(e.argumentPath)?.value;
			t?.markAsError(), t instanceof nn && (i = t.text);
		}
		t.addErrorMessage((e) => {
			let t = ["Unable to fit value"];
			return i && t.push(e.red(i)), t.push(`into a 64-bit signed integer for field \`${e.bold(n)}\``), t.join(" ");
		});
	}
	function Sn(e, t) {
		let n = e.argumentPath[e.argumentPath.length - 1], r = t.arguments.getDeepSubSelectionValue(e.selectionPath)?.asObject();
		if (r) {
			let t = r.getDeepFieldValue(e.argumentPath)?.asObject();
			t && kn(t, e.inputType);
		}
		t.addErrorMessage((t) => {
			let r = [`Argument \`${t.bold(n)}\` of type ${t.bold(e.inputType.name)} needs`];
			return e.constraints.minFieldCount === 1 ? e.constraints.requiredFields ? r.push(`${t.green("at least one of")} ${Mn("or", e.constraints.requiredFields.map((e) => `\`${t.bold(e)}\``))} arguments.`) : r.push(`${t.green("at least one")} argument.`) : r.push(`${t.green(`at least ${e.constraints.minFieldCount}`)} arguments.`), r.push(jn(t)), r.join(" ");
		});
	}
	function Cn(e, t) {
		let n = e.argumentPath[e.argumentPath.length - 1], r = t.arguments.getDeepSubSelectionValue(e.selectionPath)?.asObject(), i = [];
		if (r) {
			let t = r.getDeepFieldValue(e.argumentPath)?.asObject();
			t && (t.markAsError(), i = Object.keys(t.getFields()));
		}
		t.addErrorMessage((t) => {
			let r = [`Argument \`${t.bold(n)}\` of type ${t.bold(e.inputType.name)} needs`];
			return e.constraints.minFieldCount === 1 && e.constraints.maxFieldCount == 1 ? r.push(`${t.green("exactly one")} argument,`) : e.constraints.maxFieldCount == 1 ? r.push(`${t.green("at most one")} argument,`) : r.push(`${t.green(`at most ${e.constraints.maxFieldCount}`)} arguments,`), r.push(`but you provided ${Mn("and", i.map((e) => t.red(e)))}. Please choose`), e.constraints.maxFieldCount === 1 ? r.push("one.") : r.push(`${e.constraints.maxFieldCount}.`), r.join(" ");
		});
	}
	function wn(e, t) {
		for (let n of t.fields) e.hasField(n.name) || e.addSuggestion(new Gt(n.name, "true"));
	}
	function Tn(e, t) {
		for (let n of t.fields) n.isRelation && !e.hasField(n.name) && e.addSuggestion(new Gt(n.name, "true"));
	}
	function En(e, t) {
		for (let n of t.fields) !e.hasField(n.name) && !n.isRelation && e.addSuggestion(new Gt(n.name, "true"));
	}
	function Dn(e, t) {
		for (let n of t) e.hasField(n.name) || e.addSuggestion(new Gt(n.name, n.typeNames.join(" | ")));
	}
	function On(e, t) {
		let [n, r] = An(e), i = t.arguments.getDeepSubSelectionValue(n)?.asObject();
		if (!i) return {
			parentKind: "unknown",
			fieldName: r
		};
		let a = i.getFieldValue("select")?.asObject(), o = i.getFieldValue("include")?.asObject(), s = i.getFieldValue("omit")?.asObject(), c = a?.getField(r);
		return a && c ? {
			parentKind: "select",
			parent: a,
			field: c,
			fieldName: r
		} : (c = o?.getField(r), o && c ? {
			parentKind: "include",
			field: c,
			parent: o,
			fieldName: r
		} : (c = s?.getField(r), s && c ? {
			parentKind: "omit",
			field: c,
			parent: s,
			fieldName: r
		} : {
			parentKind: "unknown",
			fieldName: r
		}));
	}
	function kn(e, t) {
		if (t.kind === "object") for (let n of t.fields) e.hasField(n.name) || e.addSuggestion(new Gt(n.name, n.typeNames.join(" | ")));
	}
	function An(e) {
		let t = [...e], n = t.pop();
		if (!n) throw Error("unexpected empty path");
		return [t, n];
	}
	function jn({ green: e, enabled: t }) {
		return "Available options are " + (t ? `listed in ${e("green")}` : "marked with ?") + ".";
	}
	function Mn(e, t) {
		if (t.length === 1) return t[0];
		let n = [...t], r = n.pop();
		return `${n.join(", ")} ${e} ${r}`;
	}
	var Nn = 3;
	function Pn(e, t) {
		let n = 1 / 0, r;
		for (let i of t) {
			let t = (0, Lt.default)(e, i);
			t > Nn || t < n && (n = t, r = i);
		}
		return r;
	}
	var Fn = j(), In = class {
		modelName;
		name;
		typeName;
		isList;
		isEnum;
		constructor(e, t, n, r, i) {
			this.modelName = e, this.name = t, this.typeName = n, this.isList = r, this.isEnum = i;
		}
		_toGraphQLInputType() {
			return `${this.isList ? "List" : ""}${this.isEnum ? "Enum" : ""}${this.typeName}FieldRefInput<${this.modelName}>`;
		}
	};
	function Ln(e) {
		return e instanceof In;
	}
	var Rn = ": ", zn = class {
		constructor(e, t) {
			this.name = e, this.value = t;
		}
		hasError = !1;
		markAsError() {
			this.hasError = !0;
		}
		getPrintWidth() {
			return this.name.length + this.value.getPrintWidth() + Rn.length;
		}
		write(e) {
			let t = new Qt(this.name);
			this.hasError && t.underline().setColor(e.context.colors.red), e.write(t).write(Rn).write(this.value);
		}
	}, Bn = class {
		arguments;
		errorMessages = [];
		constructor(e) {
			this.arguments = e;
		}
		write(e) {
			e.write(this.arguments);
		}
		addErrorMessage(e) {
			this.errorMessages.push(e);
		}
		renderAllMessages(e) {
			return this.errorMessages.map((t) => t(e)).join("\n");
		}
	};
	function Vn(e) {
		return new Bn(Hn(e));
	}
	function Hn(e) {
		let t = new tn();
		for (let [n, r] of Object.entries(e)) {
			let e = new zn(n, Un(r));
			t.addField(e);
		}
		return t;
	}
	function Un(e) {
		return typeof e == "string" ? new nn(JSON.stringify(e)) : typeof e == "number" || typeof e == "boolean" ? new nn(String(e)) : typeof e == "bigint" ? new nn(`${e}n`) : e === null ? new nn("null") : e === void 0 ? new nn("undefined") : ft(e) ? new nn(`new Prisma.Decimal("${e.toFixed()}")`) : e instanceof Uint8Array ? Buffer.isBuffer(e) ? new nn(`Buffer.alloc(${e.byteLength})`) : new nn(`new Uint8Array(${e.byteLength})`) : e instanceof Date ? new nn(`new Date("${ut(e) ? e.toISOString() : "Invalid Date"}")`) : (0, Fn.isObjectEnumValue)(e) ? new nn(`Prisma.${e._getName()}`) : Ln(e) ? new nn(`prisma.${O(e.modelName)}.$fields.${e.name}`) : Array.isArray(e) ? Wn(e) : typeof e == "object" ? Hn(e) : new nn(Object.prototype.toString.call(e));
	}
	function Wn(e) {
		let t = new en();
		for (let n of e) t.addItem(Un(n));
		return t;
	}
	function Gn(e, t) {
		let n = t === "pretty" ? Xt : Yt;
		return {
			message: e.renderAllMessages(n),
			args: new Kt(0, { colors: n }).write(e).toString()
		};
	}
	function Kn({ args: e, errors: t, errorFormat: n, callsite: r, originalMethod: i, clientVersion: a, globalOmit: o }) {
		let s = Vn(e);
		for (let e of t) an(e, s, o);
		let { message: c, args: l } = Gn(s, n), u = It({
			message: c,
			callsite: r,
			originalMethod: i,
			showColors: n === "pretty",
			callArguments: l
		});
		throw new pt.PrismaClientValidationError(u, { clientVersion: a });
	}
	function qn(e) {
		return e.replace(/^./, (e) => e.toLowerCase());
	}
	function Jn(e, t, n) {
		let r = qn(n);
		return !t.result || !(t.result.$allModels || t.result[r]) ? e : Yn({
			...e,
			...Xn(t.name, e, t.result.$allModels),
			...Xn(t.name, e, t.result[r])
		});
	}
	function Yn(e) {
		let t = new D(), n = (r, i) => t.getOrCreate(r, () => i.has(r) ? [r] : (i.add(r), e[r] ? e[r].needs.flatMap((e) => n(e, i)) : [r]));
		return it(e, (e) => ({
			...e,
			needs: n(e.name, /* @__PURE__ */ new Set())
		}));
	}
	function Xn(e, t, n) {
		return n ? it(n, ({ needs: e, compute: n }, r) => ({
			name: r,
			needs: e ? Object.keys(e).filter((t) => e[t]) : [],
			compute: Zn(t, r, n)
		})) : {};
	}
	function Zn(e, t, n) {
		let r = e?.[t]?.compute;
		return r ? (e, i) => n({
			...e,
			[t]: r(e, i)
		}, i) : n;
	}
	function Qn(e, t) {
		if (!t) return e;
		let n = { ...e };
		for (let r of Object.values(t)) if (e[r.name]) for (let e of r.needs) n[e] = !0;
		return n;
	}
	function $n(e, t) {
		if (!t) return e;
		let n = { ...e };
		for (let r of Object.values(t)) if (!e[r.name]) for (let e of r.needs) delete n[e];
		return n;
	}
	var er = class {
		constructor(e, t) {
			this.extension = e, this.previous = t;
		}
		computedFieldsCache = new D();
		modelExtensionsCache = new D();
		queryCallbacksCache = new D();
		clientExtensions = k(() => this.extension.client ? {
			...this.previous?.getAllClientExtensions(),
			...this.extension.client
		} : this.previous?.getAllClientExtensions());
		batchCallbacks = k(() => {
			let e = this.previous?.getAllBatchQueryCallbacks() ?? [], t = this.extension.query?.$__internalBatch;
			return t ? e.concat(t) : e;
		});
		getAllComputedFields(e) {
			return this.computedFieldsCache.getOrCreate(e, () => Jn(this.previous?.getAllComputedFields(e), this.extension, e));
		}
		getAllClientExtensions() {
			return this.clientExtensions.get();
		}
		getAllModelExtensions(e) {
			return this.modelExtensionsCache.getOrCreate(e, () => {
				let t = qn(e);
				return !this.extension.model || !(this.extension.model[t] || this.extension.model.$allModels) ? this.previous?.getAllModelExtensions(e) : {
					...this.previous?.getAllModelExtensions(e),
					...this.extension.model.$allModels,
					...this.extension.model[t]
				};
			});
		}
		getAllQueryCallbacks(e, t) {
			return this.queryCallbacksCache.getOrCreate(`${e}:${t}`, () => {
				let n = this.previous?.getAllQueryCallbacks(e, t) ?? [], r = [], i = this.extension.query;
				return !i || !(i[e] || i.$allModels || i[t] || i.$allOperations) ? n : (i[e] !== void 0 && (i[e][t] !== void 0 && r.push(i[e][t]), i[e].$allOperations !== void 0 && r.push(i[e].$allOperations)), e !== "$none" && i.$allModels !== void 0 && (i.$allModels[t] !== void 0 && r.push(i.$allModels[t]), i.$allModels.$allOperations !== void 0 && r.push(i.$allModels.$allOperations)), i[t] !== void 0 && r.push(i[t]), i.$allOperations !== void 0 && r.push(i.$allOperations), n.concat(r));
			});
		}
		getAllBatchQueryCallbacks() {
			return this.batchCallbacks.get();
		}
	}, tr = class e {
		constructor(e) {
			this.head = e;
		}
		static empty() {
			return new e();
		}
		static single(t) {
			return new e(new er(t));
		}
		isEmpty() {
			return this.head === void 0;
		}
		append(t) {
			return new e(new er(t, this.head));
		}
		getAllComputedFields(e) {
			return this.head?.getAllComputedFields(e);
		}
		getAllClientExtensions() {
			return this.head?.getAllClientExtensions();
		}
		getAllModelExtensions(e) {
			return this.head?.getAllModelExtensions(e);
		}
		getAllQueryCallbacks(e, t) {
			return this.head?.getAllQueryCallbacks(e, t) ?? [];
		}
		getAllBatchQueryCallbacks() {
			return this.head?.getAllBatchQueryCallbacks() ?? [];
		}
	}, nr = class {
		constructor(e) {
			this.name = e;
		}
	};
	function rr(e) {
		return e instanceof nr;
	}
	function ir(e) {
		return new nr(e);
	}
	var ar = Symbol(), or = class {
		constructor(e) {
			if (e !== ar) throw Error("Skip instance can not be constructed directly");
		}
		ifUndefined(e) {
			return e === void 0 ? sr : e;
		}
	}, sr = new or(ar);
	function cr(e) {
		return e instanceof or;
	}
	var lr = {
		findUnique: "findUnique",
		findUniqueOrThrow: "findUniqueOrThrow",
		findFirst: "findFirst",
		findFirstOrThrow: "findFirstOrThrow",
		findMany: "findMany",
		count: "aggregate",
		create: "createOne",
		createMany: "createMany",
		createManyAndReturn: "createManyAndReturn",
		update: "updateOne",
		updateMany: "updateMany",
		updateManyAndReturn: "updateManyAndReturn",
		upsert: "upsertOne",
		delete: "deleteOne",
		deleteMany: "deleteMany",
		executeRaw: "executeRaw",
		queryRaw: "queryRaw",
		aggregate: "aggregate",
		groupBy: "groupBy",
		runCommandRaw: "runCommandRaw",
		findRaw: "findRaw",
		aggregateRaw: "aggregateRaw"
	}, ur = "explicitly `undefined` values are not allowed";
	function dr({ modelName: e, action: t, args: n, runtimeDataModel: r, extensions: i = tr.empty(), callsite: a, clientMethod: o, errorFormat: s, clientVersion: c, previewFeatures: l, globalOmit: u, wrapRawValues: d }) {
		let f = new wr({
			runtimeDataModel: r,
			modelName: e,
			action: t,
			rootArgs: n,
			callsite: a,
			extensions: i,
			selectionPath: [],
			argumentPath: [],
			originalMethod: o,
			errorFormat: s,
			clientVersion: c,
			previewFeatures: l,
			globalOmit: u,
			wrapRawValues: d
		});
		return {
			modelName: e,
			action: lr[t],
			query: fr(n, f)
		};
	}
	function fr({ select: e, include: t, ...n } = {}, r) {
		let i = n.omit;
		return delete n.omit, {
			arguments: yr(n, r),
			selection: pr(e, t, i, r)
		};
	}
	function pr(e, t, n, r) {
		return e ? (t ? r.throwValidationError({
			kind: "MutuallyExclusiveFields",
			firstField: "include",
			secondField: "select",
			selectionPath: r.getSelectionPath()
		}) : n && r.throwValidationError({
			kind: "MutuallyExclusiveFields",
			firstField: "omit",
			secondField: "select",
			selectionPath: r.getSelectionPath()
		}), _r(e, r)) : mr(r, t, n);
	}
	function mr(e, t, n) {
		let r = {};
		return e.modelOrType && !e.isRawAction() && (r.$composites = !0, r.$scalars = !0), t && hr(r, t, e), gr(r, n, e), r;
	}
	function hr(e, t, n) {
		for (let [r, i] of Object.entries(t)) {
			if (cr(i)) continue;
			let t = n.nestSelection(r);
			if (Cr(i, t), i === !1 || i === void 0) {
				e[r] = !1;
				continue;
			}
			let a = n.findField(r);
			a && a.kind !== "object" && n.throwValidationError({
				kind: "IncludeOnScalar",
				selectionPath: n.getSelectionPath().concat(r),
				outputType: n.getOutputTypeDescription()
			}), e[r] = a ? fr(i === !0 ? {} : i, t) : i === !0 || fr(i, t);
		}
	}
	function gr(e, t, n) {
		let r = n.getComputedFields(), i = $n({
			...n.getGlobalOmit(),
			...t
		}, r);
		for (let [t, a] of Object.entries(i)) {
			if (cr(a)) continue;
			Cr(a, n.nestSelection(t));
			let i = n.findField(t);
			r?.[t] && !i || (e[t] = !a);
		}
	}
	function _r(e, t) {
		let n = {}, r = t.getComputedFields(), i = Qn(e, r);
		for (let [e, a] of Object.entries(i)) {
			if (cr(a)) continue;
			let i = t.nestSelection(e);
			Cr(a, i);
			let o = t.findField(e);
			if (!r?.[e] || o) {
				if (a === !1 || a === void 0 || cr(a)) {
					n[e] = !1;
					continue;
				}
				if (a === !0) {
					n[e] = o?.kind !== "object" || fr({}, i);
					continue;
				}
				n[e] = fr(a, i);
			}
		}
		return n;
	}
	function vr(e, t) {
		if (e === null) return null;
		if (typeof e == "string" || typeof e == "number" || typeof e == "boolean") return e;
		if (typeof e == "bigint") return {
			$type: "BigInt",
			value: String(e)
		};
		if (lt(e)) {
			if (ut(e)) return {
				$type: "DateTime",
				value: e.toISOString()
			};
			t.throwValidationError({
				kind: "InvalidArgumentValue",
				selectionPath: t.getSelectionPath(),
				argumentPath: t.getArgumentPath(),
				argument: {
					name: t.getArgumentName(),
					typeNames: ["Date"]
				},
				underlyingError: "Provided Date object is invalid"
			});
		}
		if (rr(e)) return {
			$type: "Param",
			value: e.name
		};
		if (Ln(e)) return {
			$type: "FieldRef",
			value: {
				_ref: e.name,
				_container: e.modelName
			}
		};
		if (Array.isArray(e)) return br(e, t);
		if (ArrayBuffer.isView(e)) {
			let { buffer: t, byteOffset: n, byteLength: r } = e;
			return {
				$type: "Bytes",
				value: Buffer.from(t, n, r).toString("base64")
			};
		}
		if (xr(e)) return e.values;
		if (ft(e)) return {
			$type: "Decimal",
			value: e.toFixed()
		};
		if ((0, re.isObjectEnumValue)(e)) {
			let t = e._getName();
			if (t !== "DbNull" && t !== "JsonNull" && t !== "AnyNull") throw Error(`Invalid ObjectEnumValue: expected DbNull, JsonNull, or AnyNull, got ${t}`);
			return {
				$type: "Enum",
				value: t
			};
		}
		if (Sr(e)) return e.toJSON();
		if (typeof e == "object") return yr(e, t);
		t.throwValidationError({
			kind: "InvalidArgumentValue",
			selectionPath: t.getSelectionPath(),
			argumentPath: t.getArgumentPath(),
			argument: {
				name: t.getArgumentName(),
				typeNames: []
			},
			underlyingError: `We could not serialize ${Object.prototype.toString.call(e)} value. Serialize the object to JSON or implement a ".toJSON()" method on it`
		});
	}
	function yr(e, t) {
		if (t.shouldWrapRawValues() && e.$type) return {
			$type: "Raw",
			value: e
		};
		let n = {};
		for (let r in e) {
			let i = e[r], a = t.nestArgument(r);
			cr(i) || (i === void 0 ? t.isPreviewFeatureOn("strictUndefinedChecks") && t.throwValidationError({
				kind: "InvalidArgumentValue",
				argumentPath: a.getArgumentPath(),
				selectionPath: t.getSelectionPath(),
				argument: {
					name: t.getArgumentName(),
					typeNames: []
				},
				underlyingError: ur
			}) : n[r] = vr(i, a));
		}
		return n;
	}
	function br(e, t) {
		let n = [];
		for (let r = 0; r < e.length; r++) {
			let i = t.nestArgument(String(r)), a = e[r];
			if (a === void 0 || cr(a)) {
				let e = a === void 0 ? "undefined" : "Prisma.skip";
				t.throwValidationError({
					kind: "InvalidArgumentValue",
					selectionPath: i.getSelectionPath(),
					argumentPath: i.getArgumentPath(),
					argument: {
						name: `${t.getArgumentName()}[${r}]`,
						typeNames: []
					},
					underlyingError: `Can not use \`${e}\` value within array. Use \`null\` or filter out \`${e}\` values`
				});
			}
			n.push(vr(a, i));
		}
		return n;
	}
	function xr(e) {
		return typeof e == "object" && !!e && e.__prismaRawParameters__ === !0;
	}
	function Sr(e) {
		return typeof e == "object" && !!e && typeof e.toJSON == "function";
	}
	function Cr(e, t) {
		e === void 0 && t.isPreviewFeatureOn("strictUndefinedChecks") && t.throwValidationError({
			kind: "InvalidSelectionValue",
			selectionPath: t.getSelectionPath(),
			underlyingError: ur
		});
	}
	var wr = class e {
		constructor(e) {
			this.params = e, this.params.modelName && (this.modelOrType = this.params.runtimeDataModel.models[this.params.modelName] ?? this.params.runtimeDataModel.types[this.params.modelName]);
		}
		modelOrType;
		throwValidationError(e) {
			Kn({
				errors: [e],
				originalMethod: this.params.originalMethod,
				args: this.params.rootArgs ?? {},
				callsite: this.params.callsite,
				errorFormat: this.params.errorFormat,
				clientVersion: this.params.clientVersion,
				globalOmit: this.params.globalOmit
			});
		}
		getSelectionPath() {
			return this.params.selectionPath;
		}
		getArgumentPath() {
			return this.params.argumentPath;
		}
		getArgumentName() {
			return this.params.argumentPath[this.params.argumentPath.length - 1];
		}
		getOutputTypeDescription() {
			if (this.params.modelName && this.modelOrType) return {
				name: this.params.modelName,
				fields: this.modelOrType.fields.map((e) => ({
					name: e.name,
					typeName: "boolean",
					isRelation: e.kind === "object"
				}))
			};
		}
		isRawAction() {
			return [
				"executeRaw",
				"queryRaw",
				"runCommandRaw",
				"findRaw",
				"aggregateRaw"
			].includes(this.params.action);
		}
		isPreviewFeatureOn(e) {
			return this.params.previewFeatures.includes(e);
		}
		shouldWrapRawValues() {
			return this.params.wrapRawValues ?? !0;
		}
		getComputedFields() {
			if (this.params.modelName) return this.params.extensions.getAllComputedFields(this.params.modelName);
		}
		findField(e) {
			return this.modelOrType?.fields.find((t) => t.name === e);
		}
		nestSelection(t) {
			let n = this.findField(t), r = n?.kind === "object" ? n.type : void 0;
			return new e({
				...this.params,
				modelName: r,
				selectionPath: this.params.selectionPath.concat(t)
			});
		}
		getGlobalOmit() {
			return this.params.modelName && this.shouldApplyGlobalOmit() ? this.params.globalOmit?.[O(this.params.modelName)] ?? {} : {};
		}
		shouldApplyGlobalOmit() {
			switch (this.params.action) {
				case "findFirst":
				case "findFirstOrThrow":
				case "findUniqueOrThrow":
				case "findMany":
				case "upsert":
				case "findUnique":
				case "createManyAndReturn":
				case "create":
				case "update":
				case "updateManyAndReturn":
				case "delete": return !0;
				case "executeRaw":
				case "aggregateRaw":
				case "runCommandRaw":
				case "findRaw":
				case "createMany":
				case "deleteMany":
				case "groupBy":
				case "updateMany":
				case "count":
				case "aggregate":
				case "queryRaw": return !1;
				default: Re(this.params.action, "Unknown action");
			}
		}
		nestArgument(t) {
			return new e({
				...this.params,
				argumentPath: this.params.argumentPath.concat(t)
			});
		}
	};
	function Tr(e, t) {
		let n = k(() => Er(t));
		Object.defineProperty(e, "dmmf", { get: () => n.get() });
	}
	function Er(e) {
		return { datamodel: {
			models: Dr(e.models),
			enums: Dr(e.enums),
			types: Dr(e.types)
		} };
	}
	function Dr(e) {
		return Object.entries(e).map(([e, t]) => ({
			name: e,
			...t
		}));
	}
	var Or = /* @__PURE__ */ new WeakMap(), kr = "$$PrismaTypedSql", Ar = class {
		constructor(e, t) {
			Or.set(this, {
				sql: e,
				values: t
			}), Object.defineProperty(this, kr, { value: kr });
		}
		get sql() {
			return Or.get(this).sql;
		}
		get values() {
			return Or.get(this).values;
		}
	};
	function jr(e) {
		return (...t) => new Ar(e, t);
	}
	function Mr(e) {
		return e != null && e[kr] === kr;
	}
	var Nr = j(), Pr = ae("node:async_hooks"), Fr = ae("node:events");
	function Ir(e) {
		return {
			getKeys() {
				return Object.keys(e);
			},
			getPropertyValue(t) {
				return e[t];
			}
		};
	}
	function Lr(e, t) {
		return {
			getKeys() {
				return [e];
			},
			getPropertyValue() {
				return t();
			}
		};
	}
	function Rr(e) {
		let t = new D();
		return {
			getKeys() {
				return e.getKeys();
			},
			getPropertyValue(n) {
				return t.getOrCreate(n, () => e.getPropertyValue(n));
			},
			getPropertyDescriptor(t) {
				return e.getPropertyDescriptor?.(t);
			}
		};
	}
	var zr = {
		enumerable: !0,
		configurable: !0,
		writable: !0
	};
	function Br(e) {
		let t = new Set(e);
		return {
			getPrototypeOf: () => Object.prototype,
			getOwnPropertyDescriptor: () => zr,
			has: (e, n) => t.has(n),
			set: (e, n, r) => t.add(n) && Reflect.set(e, n, r),
			ownKeys: () => [...t]
		};
	}
	var Vr = Symbol.for("nodejs.util.inspect.custom");
	function Hr(e, t) {
		let n = Ur(t), r = /* @__PURE__ */ new Set(), i = new Proxy(e, {
			get(e, t) {
				if (r.has(t)) return e[t];
				let i = n.get(t);
				return i ? i.getPropertyValue(t) : e[t];
			},
			has(e, t) {
				if (r.has(t)) return !0;
				let i = n.get(t);
				return i ? i.has?.(t) ?? !0 : Reflect.has(e, t);
			},
			ownKeys(e) {
				let t = Wr(Reflect.ownKeys(e), n), i = Wr(Array.from(n.keys()), n);
				return [.../* @__PURE__ */ new Set([
					...t,
					...i,
					...r
				])];
			},
			set(e, t, i) {
				return n.get(t)?.getPropertyDescriptor?.(t)?.writable !== !1 && (r.add(t), Reflect.set(e, t, i));
			},
			getOwnPropertyDescriptor(e, t) {
				let r = Reflect.getOwnPropertyDescriptor(e, t);
				if (r && !r.configurable) return r;
				let i = n.get(t);
				return i ? i.getPropertyDescriptor ? {
					...zr,
					...i?.getPropertyDescriptor(t)
				} : zr : r;
			},
			defineProperty(e, t, n) {
				return r.add(t), Reflect.defineProperty(e, t, n);
			},
			getPrototypeOf: () => Object.prototype
		});
		return i[Vr] = function() {
			let e = { ...this };
			return delete e[Vr], e;
		}, i;
	}
	function Ur(e) {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			let e = n.getKeys();
			for (let r of e) t.set(r, n);
		}
		return t;
	}
	function Wr(e, t) {
		return e.filter((e) => t.get(e)?.has?.(e) ?? !0);
	}
	function Gr(e) {
		return {
			getKeys() {
				return e;
			},
			has() {
				return !1;
			},
			getPropertyValue() {}
		};
	}
	function Kr(e) {
		if (e === void 0) return "";
		let t = Vn(e);
		return new Kt(0, { colors: Yt }).write(t).toString();
	}
	var qr = "<unknown>";
	function Jr(e) {
		return e.split("\n").reduce(function(e, t) {
			var n = Zr(t) || $r(t) || ni(t) || oi(t) || ii(t);
			return n && e.push(n), e;
		}, []);
	}
	var Yr = /^\s*at (.*?) ?\(((?:file|https?|blob|chrome-extension|native|eval|webpack|rsc|<anonymous>|\/|[a-z]:\\|\\\\).*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i, Xr = /\((\S*)(?::(\d+))(?::(\d+))\)/;
	function Zr(e) {
		var t = Yr.exec(e);
		if (!t) return null;
		var n = t[2] && t[2].indexOf("native") === 0, r = t[2] && t[2].indexOf("eval") === 0, i = Xr.exec(t[2]);
		return r && i != null && (t[2] = i[1], t[3] = i[2], t[4] = i[3]), {
			file: n ? null : t[2],
			methodName: t[1] || qr,
			arguments: n ? [t[2]] : [],
			lineNumber: t[3] ? +t[3] : null,
			column: t[4] ? +t[4] : null
		};
	}
	var Qr = /^\s*at (?:((?:\[object object\])?.+) )?\(?((?:file|ms-appx|https?|webpack|rsc|blob):.*?):(\d+)(?::(\d+))?\)?\s*$/i;
	function $r(e) {
		var t = Qr.exec(e);
		return t ? {
			file: t[2],
			methodName: t[1] || qr,
			arguments: [],
			lineNumber: +t[3],
			column: t[4] ? +t[4] : null
		} : null;
	}
	var ei = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)((?:file|https?|blob|chrome|webpack|rsc|resource|\[native).*?|[^@]*bundle)(?::(\d+))?(?::(\d+))?\s*$/i, ti = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i;
	function ni(e) {
		var t = ei.exec(e);
		if (!t) return null;
		var n = t[3] && t[3].indexOf(" > eval") > -1, r = ti.exec(t[3]);
		return n && r != null && (t[3] = r[1], t[4] = r[2], t[5] = null), {
			file: t[3],
			methodName: t[1] || qr,
			arguments: t[2] ? t[2].split(",") : [],
			lineNumber: t[4] ? +t[4] : null,
			column: t[5] ? +t[5] : null
		};
	}
	var ri = /^\s*(?:([^@]*)(?:\((.*?)\))?@)?(\S.*?):(\d+)(?::(\d+))?\s*$/i;
	function ii(e) {
		var t = ri.exec(e);
		return t ? {
			file: t[3],
			methodName: t[1] || qr,
			arguments: [],
			lineNumber: +t[4],
			column: t[5] ? +t[5] : null
		} : null;
	}
	var ai = /^\s*at (?:((?:\[object object\])?[^\\/]+(?: \[as \S+\])?) )?\(?(.*?):(\d+)(?::(\d+))?\)?\s*$/i;
	function oi(e) {
		var t = ai.exec(e);
		return t ? {
			file: t[2],
			methodName: t[1] || qr,
			arguments: [],
			lineNumber: +t[3],
			column: t[4] ? +t[4] : null
		} : null;
	}
	var si = class {
		getLocation() {
			return null;
		}
	}, ci = class {
		_error;
		constructor() {
			this._error = /* @__PURE__ */ Error();
		}
		getLocation() {
			let e = this._error.stack;
			if (!e) return null;
			let t = Jr(e).find((e) => {
				if (!e.file) return !1;
				let t = nt(e.file);
				return t !== "<anonymous>" && !t.includes("@prisma") && !t.includes("/packages/client/src/runtime/") && !t.endsWith("/runtime/client.js") && !t.startsWith("internal/") && !e.methodName.includes("new ") && !e.methodName.includes("getCallSite") && !e.methodName.includes("Proxy.") && e.methodName.split(".").length < 4;
			});
			return !t || !t.file ? null : {
				fileName: t.file,
				lineNumber: t.lineNumber,
				columnNumber: t.column
			};
		}
	};
	function li(e) {
		return e === "minimal" ? typeof $EnabledCallSite == "function" && e !== "minimal" ? new $EnabledCallSite() : new si() : new ci();
	}
	var ui = {
		_avg: !0,
		_count: !0,
		_sum: !0,
		_min: !0,
		_max: !0
	};
	function di(e = {}) {
		let t = fi(e);
		return Object.entries(t).reduce((e, [t, n]) => (ui[t] === void 0 ? e[t] = n : e.select[t] = { select: n }, e), { select: {} });
	}
	function fi(e = {}) {
		return typeof e._count == "boolean" ? {
			...e,
			_count: { _all: e._count }
		} : e;
	}
	function pi(e = {}) {
		return (t) => (typeof e._count == "boolean" && (t._count = t._count._all), t);
	}
	function mi(e, t) {
		return t({
			action: "aggregate",
			unpacker: pi(e),
			argsMapper: di
		})(e);
	}
	function hi(e = {}) {
		let { select: t, ...n } = e;
		return di(typeof t == "object" ? {
			...n,
			_count: t
		} : {
			...n,
			_count: { _all: !0 }
		});
	}
	function gi(e = {}) {
		return typeof e.select == "object" ? (t) => pi(e)(t)._count : (t) => pi(e)(t)._count._all;
	}
	function _i(e, t) {
		return t({
			action: "count",
			unpacker: gi(e),
			argsMapper: hi
		})(e);
	}
	function vi(e = {}) {
		let t = di(e);
		if (Array.isArray(t.by)) for (let e of t.by) typeof e == "string" && (t.select[e] = !0);
		else typeof t.by == "string" && (t.select[t.by] = !0);
		return t;
	}
	function yi(e = {}) {
		return (t) => (typeof e?._count == "boolean" && t.forEach((e) => {
			e._count = e._count._all;
		}), t);
	}
	function bi(e, t) {
		return t({
			action: "groupBy",
			unpacker: yi(e),
			argsMapper: vi
		})(e);
	}
	function xi(e, t, n) {
		if (t === "aggregate") return (e) => mi(e, n);
		if (t === "count") return (e) => _i(e, n);
		if (t === "groupBy") return (e) => bi(e, n);
	}
	function Si(e, t) {
		let n = te(t.fields.filter((e) => !e.relationName), "name");
		return new Proxy({}, {
			get(t, r) {
				if (r in t || typeof r == "symbol") return t[r];
				let i = n[r];
				if (i) return new In(e, r, i.type, i.isList, i.kind === "enum");
			},
			...Br(Object.keys(n))
		});
	}
	var Ci = (e) => Array.isArray(e) ? e : e.split("."), wi = (e, t) => Ci(t).reduce((e, t) => e && e[t], e), Ti = (e, t, n) => Ci(t).reduceRight((t, n, r, i) => Object.assign({}, wi(e, i.slice(0, r)), { [n]: t }), n);
	function Ei(e, t) {
		return e === void 0 || t === void 0 ? [] : [
			...t,
			"select",
			e
		];
	}
	function Di(e, t, n) {
		return t === void 0 ? e ?? {} : Ti(t, n, e || !0);
	}
	function Oi(e, t, n, r, i, a) {
		let o = e._runtimeDataModel.models[t], s;
		return (c) => {
			let l = li(e._errorFormat), u = Ei(r, i), d = Di(c, a, u), f = n({
				dataPath: u,
				callsite: l
			})(d), p = ki(e, t);
			return new Proxy(f, {
				get(t, r) {
					if (!p.includes(r)) return t[r];
					s ??= Object.fromEntries(o.fields.map((e) => [e.name, e]));
					let i = [
						s[r].type,
						n,
						r
					], a = [u, d];
					return Oi(e, ...i, ...a);
				},
				...Br([...p, ...Object.getOwnPropertyNames(f)])
			});
		};
	}
	function ki(e, t) {
		return e._runtimeDataModel.models[t].fields.filter((e) => e.kind === "object").map((e) => e.name);
	}
	var Ai = [
		"findUnique",
		"findUniqueOrThrow",
		"findFirst",
		"findFirstOrThrow",
		"create",
		"update",
		"upsert",
		"delete"
	], ji = [
		"aggregate",
		"count",
		"groupBy"
	];
	function Mi(e, t) {
		let n = e._extensions.getAllModelExtensions(t) ?? {};
		return Hr({}, [
			Ni(e, t),
			Fi(e, t),
			Ir(n),
			Lr("name", () => t),
			Lr("$name", () => t),
			Lr("$parent", () => e._appliedParent)
		]);
	}
	function Ni(e, t) {
		let n = qn(t), r = Object.keys(gt).concat("count");
		return {
			getKeys() {
				return r;
			},
			getPropertyValue(r) {
				let i = r, a = (a) => (o) => {
					let s = li(e._errorFormat);
					return e._createPrismaPromise((c) => {
						let l = {
							args: o,
							dataPath: [],
							action: i,
							model: t,
							clientMethod: `${n}.${r}`,
							jsModelName: n,
							transaction: c,
							callsite: s
						};
						return e._request({
							...l,
							...a
						});
					}, {
						action: i,
						args: o,
						model: t
					});
				};
				return Ai.includes(i) ? Oi(e, t, a) : Pi(r) ? xi(e, r, a) : a({});
			}
		};
	}
	function Pi(e) {
		return ji.includes(e);
	}
	function Fi(e, t) {
		return Rr(Lr("fields", () => {
			let n = e._runtimeDataModel.models[t];
			return Si(t, n);
		}));
	}
	function Ii(e) {
		return e.replace(/^./, (e) => e.toUpperCase());
	}
	var Li = Symbol();
	function Ri(e) {
		let t = [
			zi(e),
			Bi(e),
			Lr(Li, () => e),
			Lr("$parent", () => e._appliedParent)
		], n = e._extensions.getAllClientExtensions();
		return n && t.push(Ir(n)), Hr(e, t);
	}
	function zi(e) {
		let t = Object.getPrototypeOf(e._originalClient), n = [...new Set(Object.getOwnPropertyNames(t))];
		return {
			getKeys() {
				return n;
			},
			getPropertyValue(t) {
				return e[t];
			}
		};
	}
	function Bi(e) {
		let t = Object.keys(e._runtimeDataModel.models), n = t.map(qn), r = [...new Set(t.concat(n))];
		return Rr({
			getKeys() {
				return r;
			},
			getPropertyValue(t) {
				let n = Ii(t);
				if (e._runtimeDataModel.models[n] !== void 0) return Mi(e, n);
				if (e._runtimeDataModel.models[t] !== void 0) return Mi(e, t);
			},
			getPropertyDescriptor(e) {
				if (!n.includes(e)) return { enumerable: !1 };
			}
		});
	}
	function Vi(e) {
		return e[Li] ? e[Li] : e;
	}
	function Hi(e) {
		return typeof e == "function" ? e(this) : Ri(Object.create(this._originalClient, {
			_extensions: { value: this._extensions.append(e) },
			_appliedParent: {
				value: this,
				configurable: !0
			},
			$on: { value: void 0 }
		}));
	}
	function Ui({ result: e, modelName: t, select: n, omit: r, extensions: i }) {
		let a = i.getAllComputedFields(t);
		if (!a) return e;
		let o = [], s = [];
		for (let i of Object.values(a)) {
			if (r) {
				if (r[i.name]) continue;
				let e = i.needs.filter((e) => r[e]);
				e.length > 0 && s.push(Gr(e));
			} else if (n) {
				if (!n[i.name]) continue;
				let e = i.needs.filter((e) => !n[e]);
				e.length > 0 && s.push(Gr(e));
			}
			Wi(e, i.needs) && o.push(Gi(i, Hr(e, o), t));
		}
		return o.length > 0 || s.length > 0 ? Hr(e, [...o, ...s]) : e;
	}
	function Wi(e, t) {
		return t.every((t) => rt(e, t));
	}
	function Gi(e, t, n) {
		return Rr(Lr(e.name, () => e.compute(t, n)));
	}
	function Ki({ visitor: e, result: t, args: n, runtimeDataModel: r, modelName: i }) {
		if (Array.isArray(t)) {
			for (let a = 0; a < t.length; a++) t[a] = Ki({
				result: t[a],
				args: n,
				modelName: i,
				runtimeDataModel: r,
				visitor: e
			});
			return t;
		}
		let a = e(t, i, n) ?? t;
		return n.include && qi({
			includeOrSelect: n.include,
			result: a,
			parentModelName: i,
			runtimeDataModel: r,
			visitor: e
		}), n.select && qi({
			includeOrSelect: n.select,
			result: a,
			parentModelName: i,
			runtimeDataModel: r,
			visitor: e
		}), a;
	}
	function qi({ includeOrSelect: e, result: t, parentModelName: n, runtimeDataModel: r, visitor: i }) {
		for (let [a, o] of Object.entries(e)) {
			if (!o || t[a] == null || cr(o)) continue;
			let e = r.models[n].fields.find((e) => e.name === a);
			if (!e || e.kind !== "object" || !e.relationName) continue;
			let s = typeof o == "object" ? o : {};
			t[a] = Ki({
				visitor: i,
				result: t[a],
				args: s,
				modelName: e.type,
				runtimeDataModel: r
			});
		}
	}
	function Ji({ result: e, modelName: t, args: n, extensions: r, runtimeDataModel: i, globalOmit: a }) {
		return r.isEmpty() || typeof e != "object" || !e || !i.models[t] ? e : Ki({
			result: e,
			args: n ?? {},
			modelName: t,
			runtimeDataModel: i,
			visitor: (e, t, n) => {
				let i = qn(t);
				return Ui({
					result: e,
					modelName: i,
					select: n.select,
					omit: n.select ? void 0 : {
						...a?.[i],
						...n.omit
					},
					extensions: r
				});
			}
		});
	}
	var Yi = j(), Xi = [
		"$connect",
		"$disconnect",
		"$on",
		"$use",
		"$extends"
	];
	function Zi(e) {
		if (e instanceof Yi.Sql) return Qi(e);
		if (Mr(e)) return $i(e);
		if (Array.isArray(e)) {
			let t = [e[0]];
			for (let n = 1; n < e.length; n++) t[n] = ea(e[n]);
			return t;
		}
		let t = {};
		for (let n in e) t[n] = ea(e[n]);
		return t;
	}
	function Qi(e) {
		return new Yi.Sql(e.strings, e.values);
	}
	function $i(e) {
		return new Ar(e.sql, e.values);
	}
	function ea(e) {
		if (typeof e != "object" || !e || (0, Yi.isObjectEnumValue)(e) || Ln(e) || cr(e)) return e;
		if (ft(e)) return new Yi.Decimal(e.toFixed());
		if (lt(e)) return /* @__PURE__ */ new Date(+e);
		if (ArrayBuffer.isView(e)) return e.slice(0);
		if (Array.isArray(e)) {
			let t = e.length, n;
			for (n = Array(t); t--;) n[t] = ea(e[t]);
			return n;
		}
		if (typeof e == "object") {
			let t = {};
			for (let n in e) n === "__proto__" ? Object.defineProperty(t, n, {
				value: ea(e[n]),
				configurable: !0,
				enumerable: !0,
				writable: !0
			}) : t[n] = ea(e[n]);
			return t;
		}
		Re(e, "Unknown value");
	}
	function ta(e, t, n, r = 0) {
		return e._createPrismaPromise((i) => {
			let a = t.customDataProxyFetch;
			return "transaction" in t && i !== void 0 && (t.transaction?.kind === "batch" && t.transaction.lock.then(), t.transaction = i), r === n.length ? e._executeRequest(t) : n[r]({
				model: t.model,
				operation: t.model ? t.action : t.clientMethod,
				args: Zi(t.args ?? {}),
				__internalParams: t,
				query: (i, o = t) => {
					let s = o.customDataProxyFetch;
					return o.customDataProxyFetch = oa(a, s), o.args = i, ta(e, o, n, r + 1);
				}
			});
		});
	}
	function na(e, t) {
		let { jsModelName: n, action: r, clientMethod: i } = t, a = n ? r : i;
		return e._extensions.isEmpty() ? e._executeRequest(t) : ta(e, t, e._extensions.getAllQueryCallbacks(n ?? "$none", a));
	}
	function ra(e) {
		return (t) => {
			let n = { requests: t }, r = t[0].extensions.getAllBatchQueryCallbacks();
			return r.length ? ia(n, r, 0, e) : e(n);
		};
	}
	function ia(e, t, n, r) {
		if (n === t.length) return r(e);
		let i = e.customDataProxyFetch, a = e.requests[0].transaction;
		return t[n]({
			args: {
				queries: e.requests.map((e) => ({
					model: e.modelName,
					operation: e.action,
					args: e.args
				})),
				transaction: a ? { isolationLevel: a.kind === "batch" ? a.isolationLevel : void 0 } : void 0
			},
			__internalParams: e,
			query(a, o = e) {
				let s = o.customDataProxyFetch;
				return o.customDataProxyFetch = oa(i, s), ia(o, t, n + 1, r);
			}
		});
	}
	var aa = (e) => e;
	function oa(e = aa, t = aa) {
		return (n) => e(t(n));
	}
	function sa({ dataPath: e, modelName: t, args: n, runtimeDataModel: r }) {
		let i = {
			modelName: t,
			args: n ?? {}
		}, a = ca(e);
		if (!a || a.length === 0) return i;
		let o = t, s = n ?? {};
		for (let t of a) {
			let n = r.models[o];
			if (!n) return i;
			let a = n.fields.find((e) => e.name === t);
			if (!a) throw Error(`Could not resolve relation field "${t}" on model "${o}" from dataPath "${e.join(".")}"`);
			if (a.kind !== "object" || !a.relationName) return i;
			o = a.type, s = la(s, t);
		}
		return {
			modelName: o,
			args: s
		};
	}
	function ca(e) {
		let t = [];
		for (let n = 0; n < e.length; n += 2) {
			let r = e[n], i = e[n + 1];
			if (r !== "select" && r !== "include" || i === void 0) return;
			t.push(i);
		}
		return t;
	}
	function la(e, t) {
		let n = e.select?.[t];
		if (ua(n)) return n;
		let r = e.include?.[t];
		return ua(r) ? r : {};
	}
	function ua(e) {
		return !!e && typeof e == "object" && !Array.isArray(e);
	}
	var da = j(), fa = j();
	function pa(e) {
		return ArrayBuffer.isView(e) && Object.prototype.toString.call(e) === "[object Uint8Array]";
	}
	function ma(e) {
		return Object.prototype.toString.call(e) === "[object Date]";
	}
	function q(e, t) {
		throw Error(t);
	}
	function ha(e, t) {
		return e === t || e !== null && t !== null && typeof e == "object" && typeof t == "object" && Object.keys(e).length === Object.keys(t).length && Object.keys(e).every((n) => ha(e[n], t[n]));
	}
	function ga(e, t) {
		let n = Object.keys(e), r = Object.keys(t);
		return (n.length < r.length ? n : r).every((n) => {
			if (typeof e[n] == typeof t[n] && typeof e[n] != "object") return e[n] === t[n];
			if (fa.Decimal.isDecimal(e[n]) || fa.Decimal.isDecimal(t[n])) {
				let r = _a(e[n]), i = _a(t[n]);
				return r && i && r.equals(i);
			}
			if (pa(e[n]) || pa(t[n])) {
				let r = va(e[n]), i = va(t[n]);
				return r && i && r.equals(i);
			}
			return ma(e[n]) || ma(t[n]) ? ya(e[n])?.getTime() === ya(t[n])?.getTime() : typeof e[n] == "bigint" || typeof t[n] == "bigint" ? ba(e[n]) === ba(t[n]) : typeof e[n] == "number" || typeof t[n] == "number" ? xa(e[n]) === xa(t[n]) : ha(e[n], t[n]);
		});
	}
	function _a(e) {
		return fa.Decimal.isDecimal(e) ? e : typeof e == "number" || typeof e == "string" ? new fa.Decimal(e) : void 0;
	}
	function va(e) {
		return Buffer.isBuffer(e) ? e : pa(e) ? Buffer.from(e.buffer, e.byteOffset, e.byteLength) : typeof e == "string" ? Buffer.from(e, "base64") : void 0;
	}
	function ya(e) {
		return ma(e) ? e : typeof e == "string" || typeof e == "number" ? new Date(e) : void 0;
	}
	function ba(e) {
		return typeof e == "bigint" ? e : typeof e == "number" || typeof e == "string" ? BigInt(e) : void 0;
	}
	function xa(e) {
		return typeof e == "number" ? e : typeof e == "string" ? Number(e) : void 0;
	}
	function Sa(e) {
		return JSON.stringify(e, (e, t) => typeof t == "bigint" ? t.toString() : ArrayBuffer.isView(t) ? Buffer.from(t.buffer, t.byteOffset, t.byteLength).toString("base64") : t);
	}
	var Ca = 8192;
	function wa(e, t) {
		if (t.length <= Ca) e.push(...t);
		else for (let n = 0; n < t.length; n += Ca) e.push(...t.slice(n, n + Ca));
	}
	function Ta(e) {
		return typeof e == "object" && !!e && typeof e.$type == "string";
	}
	function Ea(e, t) {
		let n = {};
		for (let r of Object.keys(e)) n[r] = t(e[r], r);
		return n;
	}
	function Da(e) {
		return e === null ? e : Array.isArray(e) ? e.map(Da) : typeof e == "object" ? Ta(e) ? Oa(e) : e.constructor !== null && e.constructor.name !== "Object" ? e : Ea(e, Da) : e;
	}
	function Oa({ $type: e, value: t }) {
		switch (e) {
			case "BigInt": return BigInt(t);
			case "Bytes": return new Uint8Array(Buffer.from(t, "base64"));
			case "DateTime": return new Date(t);
			case "Decimal": return new da.Decimal(t);
			case "Json": return JSON.parse(t);
			case "Raw": return t;
			case "FieldRef": throw Error("FieldRef tagged values cannot be deserialized to JavaScript values");
			case "Enum": return t;
			default: q(t, "Unknown tagged value");
		}
	}
	function ka(e) {
		return e.name === "DriverAdapterError" && typeof e.cause == "object";
	}
	var J = {
		Int32: 0,
		Int64: 1,
		Float: 2,
		Double: 3,
		Numeric: 4,
		Boolean: 5,
		Character: 6,
		Text: 7,
		Date: 8,
		Time: 9,
		DateTime: 10,
		Json: 11,
		Enum: 12,
		Bytes: 13,
		Set: 14,
		Uuid: 15,
		Int32Array: 64,
		Int64Array: 65,
		FloatArray: 66,
		DoubleArray: 67,
		NumericArray: 68,
		BooleanArray: 69,
		CharacterArray: 70,
		TextArray: 71,
		DateArray: 72,
		TimeArray: 73,
		DateTimeArray: 74,
		JsonArray: 75,
		EnumArray: 76,
		BytesArray: 77,
		UuidArray: 78,
		UnknownNumber: 128
	}, Aa = class extends Error {
		name = "UserFacingError";
		code;
		meta;
		constructor(e, t, n) {
			super(e), this.code = t, this.meta = n ?? {};
		}
		toQueryResponseErrorObject() {
			return {
				error: this.message,
				user_facing_error: {
					is_panic: !1,
					message: this.message,
					meta: this.meta,
					error_code: this.code
				}
			};
		}
	};
	function ja(e) {
		if (!ka(e)) throw e;
		let t = La(e), n = Ra(e);
		if (t !== void 0 && n !== void 0) {
			let r = { driverAdapterError: e };
			throw e.cause.kind === "UniqueConstraintViolation" && e.cause.table && (r.table = e.cause.table), new Aa(n, t, r);
		}
		throw Ia(e.cause.kind) ? Pa(e) : e;
	}
	function Ma(e) {
		throw ka(e) ? Na(e) : e;
	}
	function Na(e) {
		return new Aa(`Raw query failed. Code: \`${e.cause.originalCode ?? "N/A"}\`. Message: \`${Fa(e)}\``, "P2010", { driverAdapterError: e });
	}
	function Pa(e) {
		return new Aa(`Database error. Code: \`${e.cause.originalCode ?? "N/A"}\`. Message: \`${Fa(e)}\``, "P2039", { driverAdapterError: e });
	}
	function Fa(e) {
		return e.cause.originalMessage ?? Ra(e) ?? e.message ?? "N/A";
	}
	function Ia(e) {
		switch (e) {
			case "postgres":
			case "mysql":
			case "sqlite":
			case "mssql": return !0;
			default: return !1;
		}
	}
	function La(e) {
		switch (e.cause.kind) {
			case "AuthenticationFailed": return "P1000";
			case "DatabaseNotReachable": return "P1001";
			case "DatabaseDoesNotExist": return "P1003";
			case "SocketTimeout": return "P1008";
			case "DatabaseAlreadyExists": return "P1009";
			case "DatabaseAccessDenied": return "P1010";
			case "TlsConnectionError": return "P1011";
			case "ConnectionClosed": return "P1017";
			case "TransactionAlreadyClosed": return "P1018";
			case "LengthMismatch": return "P2000";
			case "UniqueConstraintViolation": return "P2002";
			case "ForeignKeyConstraintViolation":
			case "RestrictViolation": return "P2003";
			case "InvalidInputValue": return "P2007";
			case "UnsupportedNativeDataType": return "P2010";
			case "NullConstraintViolation": return "P2011";
			case "ValueOutOfRange": return "P2020";
			case "TableDoesNotExist": return "P2021";
			case "ColumnNotFound": return "P2022";
			case "InvalidIsolationLevel":
			case "InconsistentColumnData": return "P2023";
			case "MissingFullTextSearchIndex": return "P2030";
			case "TransactionWriteConflict": return "P2034";
			case "GenericJs": return "P2036";
			case "TooManyConnections": return "P2037";
			case "postgres":
			case "sqlite":
			case "mysql":
			case "mssql": return;
			default: q(e.cause, `Unknown error: ${Sa(e.cause)}`);
		}
	}
	function Ra(e) {
		switch (e.cause.kind) {
			case "AuthenticationFailed": return `Authentication failed against the database server, the provided database credentials for \`${e.cause.user ?? "(not available)"}\` are not valid`;
			case "DatabaseNotReachable": {
				let t = e.cause.host && e.cause.port ? `${e.cause.host}:${e.cause.port}` : e.cause.host;
				return `Can't reach database server${t ? ` at ${t}` : ""}`;
			}
			case "DatabaseDoesNotExist": return `Database \`${e.cause.db ?? "(not available)"}\` does not exist on the database server`;
			case "SocketTimeout": return "Operation has timed out";
			case "DatabaseAlreadyExists": return `Database \`${e.cause.db ?? "(not available)"}\` already exists on the database server`;
			case "DatabaseAccessDenied": return `User was denied access on the database \`${e.cause.db ?? "(not available)"}\``;
			case "TlsConnectionError": return `Error opening a TLS connection: ${e.cause.reason}`;
			case "ConnectionClosed": return "Server has closed the connection.";
			case "TransactionAlreadyClosed": return e.cause.cause;
			case "LengthMismatch": return `The provided value for the column is too long for the column's type. Column: ${e.cause.column ?? "(not available)"}`;
			case "UniqueConstraintViolation": return `Unique constraint failed on the ${za(e.cause.constraint)}`;
			case "ForeignKeyConstraintViolation":
			case "RestrictViolation": return `Foreign key constraint violated on the ${za(e.cause.constraint)}`;
			case "UnsupportedNativeDataType": return `Failed to deserialize column of type '${e.cause.type}'. If you're using $queryRaw and this column is explicitly marked as \`Unsupported\` in your Prisma schema, try casting this column to any supported Prisma type such as \`String\`.`;
			case "NullConstraintViolation": return `Null constraint violation on the ${za(e.cause.constraint)}`;
			case "ValueOutOfRange": return `Value out of range for the type: ${e.cause.cause}`;
			case "TableDoesNotExist": return `The table \`${e.cause.table ?? "(not available)"}\` does not exist in the current database.`;
			case "ColumnNotFound": return `The column \`${e.cause.column ?? "(not available)"}\` does not exist in the current database.`;
			case "InvalidIsolationLevel": return `Error in connector: Conversion error: ${e.cause.level}`;
			case "InconsistentColumnData": return `Inconsistent column data: ${e.cause.cause}`;
			case "MissingFullTextSearchIndex": return "Cannot find a fulltext index to use for the native search, try adding a @@fulltext([Fields...]) to your schema";
			case "TransactionWriteConflict": return "Transaction failed due to a write conflict or a deadlock. Please retry your transaction";
			case "GenericJs": return `Error in external connector (id ${e.cause.id})`;
			case "TooManyConnections": return `Too many database connections opened: ${e.cause.cause}`;
			case "InvalidInputValue": return `Invalid input value: ${e.cause.message}`;
			case "sqlite":
			case "postgres":
			case "mysql":
			case "mssql": return;
			default: q(e.cause, `Unknown error: ${Sa(e.cause)}`);
		}
	}
	function za(e) {
		return e && "fields" in e ? `fields: (${e.fields.map((e) => `\`${e}\``).join(", ")})` : e && "index" in e ? `constraint: \`${e.index}\`` : e && "foreignKey" in e ? "foreign key" : "(not available)";
	}
	function Ba(e) {
		if (typeof e != "object" || !e) return !1;
		let t = e;
		return "$type" in t && t.$type === "Param" || "prisma__type" in t && t.prisma__type === "param";
	}
	function Va(e) {
		return "prisma__type" in e ? e.prisma__value?.name : e.value.name;
	}
	function Ha(e, t) {
		let n = {};
		for (let [r, i] of Object.entries(e)) if (n[r] = i, Ba(i)) {
			let e = Va(i);
			e && e in t && (n[r] = t[e]);
		}
		return n;
	}
	function Ua(e, t, n = {}) {
		let r = e.map((e) => t.keys.reduce((t, n) => (t[n] = Da(e[n]), t), {})), i = new Set(t.nestedSelection);
		return t.arguments.map((a) => {
			let o = Ha(a, n), s = r.findIndex((e) => ga(e, o));
			if (s === -1) return t.expectNonEmpty ? new Aa("An operation failed because it depends on one or more records that were required but not found", "P2025") : null;
			{
				let t = Object.entries(e[s]).filter(([e]) => i.has(e));
				return Object.fromEntries(t);
			}
		});
	}
	var Wa = j(), Y = class extends Aa {
		name = "DataMapperError";
		constructor(e, t) {
			super(e, "P2023", t);
		}
	}, Ga = /* @__PURE__ */ new WeakMap();
	function Ka(e) {
		let t = Ga.get(e);
		return t || (t = Object.entries(e), Ga.set(e, t)), t;
	}
	function qa(e, t, n) {
		switch (t.type) {
			case "affectedRows":
				if (typeof e != "number") throw new Y(`Expected an affected rows count, got: ${typeof e} (${e})`);
				return { count: e };
			case "object": return Ja(e, t.fields, n, t.skipNulls);
			case "field": return Za(e, "<result>", t.fieldType, n);
			default: q(t, `Invalid data mapping type: '${t.type}'`);
		}
	}
	function Ja(e, t, n, r) {
		if (e === null) return null;
		if (Array.isArray(e)) {
			let i = e;
			return r && (i = i.filter((e) => e !== null)), i.map((e) => Ya(e, t, n));
		}
		if (typeof e == "object") return Ya(e, t, n);
		if (typeof e == "string") {
			let i;
			try {
				i = JSON.parse(e);
			} catch (e) {
				throw new Y("Expected an array or object, got a string that is not valid JSON", { cause: e });
			}
			return Ja(i, t, n, r);
		}
		throw new Y(`Expected an array or an object, got: ${typeof e}`);
	}
	function Ya(e, t, n) {
		if (typeof e != "object") throw new Y(`Expected an object, but got '${typeof e}'`);
		let r = {};
		for (let [i, a] of Ka(t)) switch (a.type) {
			case "affectedRows": throw new Y(`Unexpected 'AffectedRows' node in data mapping for field '${i}'`);
			case "object": {
				let { serializedName: t, fields: o, skipNulls: s } = a;
				if (t !== null && !Object.hasOwn(e, t)) throw new Y(`Missing data field (Object): '${i}'; node: ${JSON.stringify(a)}; data: ${JSON.stringify(e)}`);
				r[i] = Ja(t === null ? e : e[t], o, n, s);
				break;
			}
			case "field":
				{
					let t = a.dbName;
					if (Object.hasOwn(e, t)) r[i] = Xa(e[t], t, a.fieldType, n);
					else throw new Y(`Missing data field (Value): '${t}'; node: ${JSON.stringify(a)}; data: ${JSON.stringify(e)}`);
				}
				break;
			default: q(a, `DataMapper: Invalid data mapping node type: '${a.type}'`);
		}
		return r;
	}
	function Xa(e, t, n, r) {
		return e === null ? n.arity === "list" ? [] : null : n.arity === "list" ? e.map((e, i) => Za(e, `${t}[${i}]`, n, r)) : Za(e, t, n, r);
	}
	function Za(e, t, n, r) {
		switch (n.type) {
			case "unsupported": return e;
			case "string":
				if (typeof e != "string") throw new Y(`Expected a string in column '${t}', got ${typeof e}: ${e}`);
				return e;
			case "int": switch (typeof e) {
				case "number": return Math.trunc(e);
				case "string": {
					let n = Math.trunc(Number(e));
					if (Number.isNaN(n) || !Number.isFinite(n)) throw new Y(`Expected an integer in column '${t}', got string: ${e}`);
					if (!Number.isSafeInteger(n)) throw new Y(`Integer value in column '${t}' is too large to represent as a JavaScript number without loss of precision, got: ${e}. Consider using BigInt type.`);
					return n;
				}
				default: throw new Y(`Expected an integer in column '${t}', got ${typeof e}: ${e}`);
			}
			case "bigint":
				if (typeof e != "number" && typeof e != "string") throw new Y(`Expected a bigint in column '${t}', got ${typeof e}: ${e}`);
				return {
					$type: "BigInt",
					value: e
				};
			case "float":
				if (typeof e == "number") return e;
				if (typeof e == "string") {
					let n = Number(e);
					if (Number.isNaN(n) && !/^[-+]?nan$/.test(e.toLowerCase())) throw new Y(`Expected a float in column '${t}', got string: ${e}`);
					return n;
				}
				throw new Y(`Expected a float in column '${t}', got ${typeof e}: ${e}`);
			case "boolean":
				if (typeof e == "boolean") return e;
				if (typeof e == "number") return e === 1;
				if (typeof e == "string") {
					if (e === "true" || e === "TRUE" || e === "1") return !0;
					if (e === "false" || e === "FALSE" || e === "0") return !1;
					throw new Y(`Expected a boolean in column '${t}', got ${typeof e}: ${e}`);
				}
				if (Array.isArray(e) || pa(e)) {
					for (let t of e) if (t !== 0) return !0;
					return !1;
				}
				throw new Y(`Expected a boolean in column '${t}', got ${typeof e}: ${e}`);
			case "decimal":
				if (typeof e != "number" && typeof e != "string" && !Wa.Decimal.isDecimal(e)) throw new Y(`Expected a decimal in column '${t}', got ${typeof e}: ${e}`);
				return {
					$type: "Decimal",
					value: e
				};
			case "datetime":
				if (typeof e == "string") return {
					$type: "DateTime",
					value: $a(e)
				};
				if (typeof e == "number" || ma(e)) return {
					$type: "DateTime",
					value: e
				};
				throw new Y(`Expected a date in column '${t}', got ${typeof e}: ${e}`);
			case "object": return {
				$type: "Json",
				value: Sa(e)
			};
			case "json": return {
				$type: "Json",
				value: `${e}`
			};
			case "bytes":
				switch (n.encoding) {
					case "base64":
						if (typeof e != "string") throw new Y(`Expected a base64-encoded byte array in column '${t}', got ${typeof e}: ${e}`);
						return {
							$type: "Bytes",
							value: e
						};
					case "hex":
						if (typeof e != "string" || !e.startsWith("\\x")) throw new Y(`Expected a hex-encoded byte array in column '${t}', got ${typeof e}: ${e}`);
						return {
							$type: "Bytes",
							value: Buffer.from(e.slice(2), "hex").toString("base64")
						};
					case "array":
						if (Array.isArray(e) || pa(e)) return {
							$type: "Bytes",
							value: Buffer.from(e).toString("base64")
						};
						throw new Y(`Expected a byte array in column '${t}', got ${typeof e}: ${e}`);
					default: q(n.encoding, `DataMapper: Unknown bytes encoding: ${n.encoding}`);
				}
				break;
			case "enum": {
				let t = r[n.name];
				if (t === void 0) throw new Y(`Unknown enum '${n.name}'`);
				let i = t[`${e}`];
				if (i === void 0) throw new Y(`Value '${e}' not found in enum '${n.name}'`);
				return i;
			}
			default: q(n, `DataMapper: Unknown result type: ${n.type}`);
		}
	}
	var Qa = /\d{2}:\d{2}:\d{2}(?:\.\d+)?(Z|[+-]\d{2}(:?\d{2})?)?$/;
	function $a(e) {
		let t = Qa.exec(e);
		if (t === null) return `${e}T00:00:00Z`;
		let n = e, [r, i, a] = t;
		if (i !== void 0 && i !== "Z" && a === void 0 ? n = `${e}:00` : i === void 0 && (n = `${e}Z`), r.length === e.length) return `1970-01-01T${n}`;
		let o = t.index - 1;
		return n[o] === " " && (n = `${n.slice(0, o)}T${n.slice(o + 1)}`), n;
	}
	function eo(e) {
		if (typeof e != "object") return e;
		var t, n, r = Object.prototype.toString.call(e);
		if (r === "[object Object]") {
			if (e.constructor !== Object && typeof e.constructor == "function") for (t in n = new e.constructor(), e) e.hasOwnProperty(t) && n[t] !== e[t] && (n[t] = eo(e[t]));
			else for (t in n = {}, e) t === "__proto__" ? Object.defineProperty(n, t, {
				value: eo(e[t]),
				configurable: !0,
				enumerable: !0,
				writable: !0
			}) : n[t] = eo(e[t]);
			return n;
		}
		if (r === "[object Array]") {
			for (t = e.length, n = Array(t); t--;) n[t] = eo(e[t]);
			return n;
		}
		return r === "[object Set]" ? (n = /* @__PURE__ */ new Set(), e.forEach(function(e) {
			n.add(eo(e));
		}), n) : r === "[object Map]" ? (n = /* @__PURE__ */ new Map(), e.forEach(function(e, t) {
			n.set(eo(t), eo(e));
		}), n) : r === "[object Date]" ? /* @__PURE__ */ new Date(+e) : r === "[object RegExp]" ? (n = new RegExp(e.source, e.flags), n.lastIndex = e.lastIndex, n) : r === "[object DataView]" ? new e.constructor(eo(e.buffer)) : r === "[object ArrayBuffer]" ? e.slice(0) : r.slice(-6) === "Array]" ? new e.constructor(e) : e;
	}
	function to(e) {
		let t = Object.entries(e);
		return t.length === 0 ? "" : (t.sort(([e], [t]) => e.localeCompare(t)), `/*${t.map(([e, t]) => `${encodeURIComponent(e)}='${encodeURIComponent(t).replace(/'/g, "\\'")}'`).join(",")}*/`);
	}
	function no(e, t) {
		let n = {};
		for (let r of e) {
			let e = r(eo(t));
			for (let [t, r] of Object.entries(e)) r !== void 0 && (n[t] = r);
		}
		return n;
	}
	function ro(e, t) {
		return to(no(e, t));
	}
	function io(e, t) {
		return t ? `${e} ${t}` : e;
	}
	var ao;
	(function(e) {
		e[e.INTERNAL = 0] = "INTERNAL", e[e.SERVER = 1] = "SERVER", e[e.CLIENT = 2] = "CLIENT", e[e.PRODUCER = 3] = "PRODUCER", e[e.CONSUMER = 4] = "CONSUMER";
	})(ao ||= {});
	function oo(e) {
		switch (e) {
			case "postgresql":
			case "postgres":
			case "prisma+postgres": return "postgresql";
			case "sqlserver": return "mssql";
			case "mysql":
			case "sqlite":
			case "cockroachdb":
			case "mongodb": return e;
			default: q(e, `Unknown provider: ${e}`);
		}
	}
	async function so({ query: e, tracingHelper: t, provider: n, onQuery: r, execute: i }) {
		let a = r === void 0 ? i : async () => {
			let t = /* @__PURE__ */ new Date(), n = performance.now(), a = await i();
			return r({
				timestamp: t,
				duration: performance.now() - n,
				query: e.sql,
				params: e.args
			}), a;
		};
		return t.isEnabled() ? await t.runInChildSpan({
			name: "db_query",
			kind: ao.CLIENT,
			attributes: {
				"db.query.text": e.sql,
				"db.system.name": oo(n)
			}
		}, a) : a();
	}
	function co(e, t) {
		var n = "000000000" + e;
		return n.substr(n.length - t);
	}
	var lo = f(ae("node:os"), 1);
	function uo() {
		try {
			return lo.default.hostname();
		} catch {
			return process.env._CLUSTER_NETWORK_NAME_ || process.env.COMPUTERNAME || "hostname";
		}
	}
	var fo = 2, po = co(process.pid.toString(36), fo), mo = uo(), ho = mo.length, go = co(mo.split("").reduce(function(e, t) {
		return +e + t.charCodeAt(0);
	}, +ho + 36).toString(36), fo);
	function _o() {
		return po + go;
	}
	function vo(e) {
		return typeof e == "string" && /^c[a-z0-9]{20,32}$/.test(e);
	}
	function yo(e) {
		let t = 36 ** 4, n = 0;
		function r() {
			return co((Math.random() * t | 0).toString(36), 4);
		}
		function i() {
			return n = n < t ? n : 0, n++, n - 1;
		}
		function a() {
			var t = "c", n = (/* @__PURE__ */ new Date()).getTime().toString(36), a = co(i().toString(36), 4), o = e(), s = r() + r();
			return t + n + a + o + s;
		}
		return a.fingerprint = e, a.isCuid = vo, a;
	}
	var bo = yo(_o), xo = BigInt(4294967295), So = BigInt(32);
	function Co(e, t = !1) {
		return t ? {
			h: Number(e & xo),
			l: Number(e >> So & xo)
		} : {
			h: Number(e >> So & xo) | 0,
			l: Number(e & xo) | 0
		};
	}
	function wo(e, t = !1) {
		let n = e.length, r = new Uint32Array(n), i = new Uint32Array(n);
		for (let a = 0; a < n; a++) {
			let { h: n, l: o } = Co(e[a], t);
			[r[a], i[a]] = [n, o];
		}
		return [r, i];
	}
	var To = (e, t, n) => e << n | t >>> 32 - n, Eo = (e, t, n) => t << n | e >>> 32 - n, Do = (e, t, n) => t << n - 32 | e >>> 64 - n, Oo = (e, t, n) => e << n - 32 | t >>> 64 - n;
	function ko(e) {
		return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in e && e.BYTES_PER_ELEMENT === 1;
	}
	function Ao(e, t = "") {
		if (typeof e != "number") {
			let n = t && `"${t}" `;
			throw TypeError(`${n}expected number, got ${typeof e}`);
		}
		if (!Number.isSafeInteger(e) || e < 0) {
			let n = t && `"${t}" `;
			throw RangeError(`${n}expected integer >= 0, got ${e}`);
		}
	}
	function jo(e, t, n = "") {
		let r = ko(e), i = e?.length, a = t !== void 0;
		if (!r || a && i !== t) {
			let o = n && `"${n}" `, s = a ? ` of length ${t}` : "", c = r ? `length=${i}` : `type=${typeof e}`, l = o + "expected Uint8Array" + s + ", got " + c;
			throw r ? RangeError(l) : TypeError(l);
		}
		return e;
	}
	function Mo(e, t = !0) {
		if (e.destroyed) throw Error("Hash instance has been destroyed");
		if (t && e.finished) throw Error("Hash#digest() has already been called");
	}
	function No(e, t) {
		jo(e, void 0, "digestInto() output");
		let n = t.outputLen;
		if (e.length < n) throw RangeError("\"digestInto() output\" expected to be of length >=" + n);
	}
	function Po(e) {
		return new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4));
	}
	function Fo(...e) {
		for (let t = 0; t < e.length; t++) e[t].fill(0);
	}
	var Io = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
	function Lo(e) {
		return e << 24 & 4278190080 | e << 8 & 16711680 | e >>> 8 & 65280 | e >>> 24 & 255;
	}
	function Ro(e) {
		for (let t = 0; t < e.length; t++) e[t] = Lo(e[t]);
		return e;
	}
	var zo = Io ? (e) => e : Ro;
	function Bo(e, t = {}) {
		let n = (t, n) => e(n).update(t).digest(), r = e(void 0);
		return n.outputLen = r.outputLen, n.blockLen = r.blockLen, n.canXOF = r.canXOF, n.create = (t) => e(t), Object.assign(n, t), Object.freeze(n);
	}
	var Vo = (e) => ({ oid: Uint8Array.from([
		6,
		9,
		96,
		134,
		72,
		1,
		101,
		3,
		4,
		2,
		e
	]) }), Ho = BigInt(0), Uo = BigInt(1), Wo = BigInt(2), Go = BigInt(7), Ko = BigInt(256), qo = BigInt(113), Jo = [], Yo = [], Xo = [];
	for (let e = 0, t = Uo, n = 1, r = 0; e < 24; e++) {
		[n, r] = [r, (2 * n + 3 * r) % 5], Jo.push(2 * (5 * r + n)), Yo.push((e + 1) * (e + 2) / 2 % 64);
		let i = Ho;
		for (let e = 0; e < 7; e++) t = (t << Uo ^ (t >> Go) * qo) % Ko, t & Wo && (i ^= Uo << (Uo << BigInt(e)) - Uo);
		Xo.push(i);
	}
	var Zo = wo(Xo, !0), Qo = Zo[0], $o = Zo[1], es = (e, t, n) => n > 32 ? Do(e, t, n) : To(e, t, n), ts = (e, t, n) => n > 32 ? Oo(e, t, n) : Eo(e, t, n);
	function ns(e, t = 24) {
		if (Ao(t, "rounds"), t < 1 || t > 24) throw Error("\"rounds\" expected integer 1..24");
		let n = /* @__PURE__ */ new Uint32Array(10);
		for (let r = 24 - t; r < 24; r++) {
			for (let t = 0; t < 10; t++) n[t] = e[t] ^ e[t + 10] ^ e[t + 20] ^ e[t + 30] ^ e[t + 40];
			for (let t = 0; t < 10; t += 2) {
				let r = (t + 8) % 10, i = (t + 2) % 10, a = n[i], o = n[i + 1], s = es(a, o, 1) ^ n[r], c = ts(a, o, 1) ^ n[r + 1];
				for (let n = 0; n < 50; n += 10) e[t + n] ^= s, e[t + n + 1] ^= c;
			}
			let t = e[2], i = e[3];
			for (let n = 0; n < 24; n++) {
				let r = Yo[n], a = es(t, i, r), o = ts(t, i, r), s = Jo[n];
				t = e[s], i = e[s + 1], e[s] = a, e[s + 1] = o;
			}
			for (let t = 0; t < 50; t += 10) {
				let n = e[t], r = e[t + 1], i = e[t + 2], a = e[t + 3];
				e[t] ^= ~e[t + 2] & e[t + 4], e[t + 1] ^= ~e[t + 3] & e[t + 5], e[t + 2] ^= ~e[t + 4] & e[t + 6], e[t + 3] ^= ~e[t + 5] & e[t + 7], e[t + 4] ^= ~e[t + 6] & e[t + 8], e[t + 5] ^= ~e[t + 7] & e[t + 9], e[t + 6] ^= ~e[t + 8] & n, e[t + 7] ^= ~e[t + 9] & r, e[t + 8] ^= ~n & i, e[t + 9] ^= ~r & a;
			}
			e[0] ^= Qo[r], e[1] ^= $o[r];
		}
		Fo(n);
	}
	var rs = class e {
		state;
		pos = 0;
		posOut = 0;
		finished = !1;
		state32;
		destroyed = !1;
		blockLen;
		suffix;
		outputLen;
		canXOF;
		enableXOF = !1;
		rounds;
		constructor(e, t, n, r = !1, i = 24) {
			if (this.blockLen = e, this.suffix = t, this.outputLen = n, this.enableXOF = r, this.canXOF = r, this.rounds = i, Ao(n, "outputLen"), !(0 < e && e < 200)) throw Error("only keccak-f1600 function is supported");
			this.state = /* @__PURE__ */ new Uint8Array(200), this.state32 = Po(this.state);
		}
		clone() {
			return this._cloneInto();
		}
		keccak() {
			zo(this.state32), ns(this.state32, this.rounds), zo(this.state32), this.posOut = 0, this.pos = 0;
		}
		update(e) {
			Mo(this), jo(e);
			let { blockLen: t, state: n } = this, r = e.length;
			for (let i = 0; i < r;) {
				let a = Math.min(t - this.pos, r - i);
				for (let t = 0; t < a; t++) n[this.pos++] ^= e[i++];
				this.pos === t && this.keccak();
			}
			return this;
		}
		finish() {
			if (this.finished) return;
			this.finished = !0;
			let { state: e, suffix: t, pos: n, blockLen: r } = this;
			e[n] ^= t, t & 128 && n === r - 1 && this.keccak(), e[r - 1] ^= 128, this.keccak();
		}
		writeInto(e) {
			Mo(this, !1), jo(e), this.finish();
			let t = this.state, { blockLen: n } = this;
			for (let r = 0, i = e.length; r < i;) {
				this.posOut >= n && this.keccak();
				let a = Math.min(n - this.posOut, i - r);
				e.set(t.subarray(this.posOut, this.posOut + a), r), this.posOut += a, r += a;
			}
			return e;
		}
		xofInto(e) {
			if (!this.enableXOF) throw Error("XOF is not possible for this instance");
			return this.writeInto(e);
		}
		xof(e) {
			return Ao(e), this.xofInto(new Uint8Array(e));
		}
		digestInto(e) {
			if (No(e, this), this.finished) throw Error("digest() was already called");
			this.writeInto(e.subarray(0, this.outputLen)), this.destroy();
		}
		digest() {
			let e = new Uint8Array(this.outputLen);
			return this.digestInto(e), e;
		}
		destroy() {
			this.destroyed = !0, Fo(this.state);
		}
		_cloneInto(t) {
			let { blockLen: n, suffix: r, outputLen: i, rounds: a, enableXOF: o } = this;
			return t ||= new e(n, r, i, o, a), t.blockLen = n, t.state32.set(this.state32), t.pos = this.pos, t.posOut = this.posOut, t.finished = this.finished, t.rounds = a, t.suffix = r, t.outputLen = i, t.enableXOF = o, t.canXOF = this.canXOF, t.destroyed = this.destroyed, t;
		}
	}, is = ((e, t, n, r = {}) => Bo(() => new rs(t, e, n), r))(6, 72, 64, Vo(10)), as = /^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i, os = Math.ceil, ss = Math.floor, cs = "[BigNumber Error] ", ls = cs + "Number primitive has more than 15 significant digits: ", us = 0x5af3107a4000, X = 14, ds = 9007199254740991, fs = [
		1,
		10,
		100,
		1e3,
		1e4,
		1e5,
		1e6,
		1e7,
		1e8,
		1e9,
		1e10,
		1e11,
		0xe8d4a51000,
		0x9184e72a000
	], ps = 1e7, ms = 1e9;
	function hs(e) {
		var t, n, r, i = v.prototype = {
			constructor: v,
			toString: null,
			valueOf: null
		}, a = new v(1), o = 20, s = 4, c = -7, l = 21, u = -1e7, d = 1e7, f = !1, p = 1, m = 0, h = {
			prefix: "",
			groupSize: 3,
			secondaryGroupSize: 0,
			groupSeparator: ",",
			decimalSeparator: ".",
			fractionGroupSize: 0,
			fractionGroupSeparator: "\xA0",
			suffix: ""
		}, g = "0123456789abcdefghijklmnopqrstuvwxyz", _ = !0;
		function v(e, t) {
			var i, a, c, l, f, p, m, h, y = this;
			if (!(y instanceof v)) return new v(e, t);
			if (t == null) {
				if (e && e._isBigNumber === !0) {
					y.s = e.s, !e.c || e.e > d ? y.c = y.e = null : e.e < u ? y.c = [y.e = 0] : (y.e = e.e, y.c = e.c.slice());
					return;
				}
				if ((p = typeof e == "number") && e * 0 == 0) {
					if (y.s = 1 / e < 0 ? (e = -e, -1) : 1, e === ~~e) {
						for (l = 0, f = e; f >= 10; f /= 10, l++);
						l > d ? y.c = y.e = null : (y.e = l, y.c = [e]);
						return;
					}
					h = String(e);
				} else {
					if (!as.test(h = String(e))) return r(y, h, p);
					y.s = h.charCodeAt(0) == 45 ? (h = h.slice(1), -1) : 1;
				}
				(l = h.indexOf(".")) > -1 && (h = h.replace(".", "")), (f = h.search(/e/i)) > 0 ? (l < 0 && (l = f), l += +h.slice(f + 1), h = h.substring(0, f)) : l < 0 && (l = h.length);
			} else {
				if (Z(t, 2, g.length, "Base"), t == 10 && _) return y = new v(e), S(y, o + y.e + 1, s);
				if (h = String(e), p = typeof e == "number") {
					if (e * 0 != 0) return r(y, h, p, t);
					if (y.s = 1 / e < 0 ? (h = h.slice(1), -1) : 1, v.DEBUG && h.replace(/^0\.0*|\./, "").length > 15) throw Error(ls + e);
				} else y.s = h.charCodeAt(0) === 45 ? (h = h.slice(1), -1) : 1;
				for (i = g.slice(0, t), l = f = 0, m = h.length; f < m; f++) if (i.indexOf(a = h.charAt(f)) < 0) {
					if (a == ".") {
						if (f > l) {
							l = m;
							continue;
						}
					} else if (!c && (h == h.toUpperCase() && (h = h.toLowerCase()) || h == h.toLowerCase() && (h = h.toUpperCase()))) {
						c = !0, f = -1, l = 0;
						continue;
					}
					return r(y, String(e), p, t);
				}
				p = !1, h = n(h, t, 10, y.s), (l = h.indexOf(".")) > -1 ? h = h.replace(".", "") : l = h.length;
			}
			for (f = 0; h.charCodeAt(f) === 48; f++);
			for (m = h.length; h.charCodeAt(--m) === 48;);
			if (h = h.slice(f, ++m)) {
				if (m -= f, p && v.DEBUG && m > 15 && (e > ds || e !== ss(e))) throw Error(ls + y.s * e);
				if ((l = l - f - 1) > d) y.c = y.e = null;
				else if (l < u) y.c = [y.e = 0];
				else {
					if (y.e = l, y.c = [], f = (l + 1) % X, l < 0 && (f += X), f < m) {
						for (f && y.c.push(+h.slice(0, f)), m -= X; f < m;) y.c.push(+h.slice(f, f += X));
						f = X - (h = h.slice(f)).length;
					} else f -= m;
					for (; f--; h += "0");
					y.c.push(+h);
				}
			} else y.c = [y.e = 0];
		}
		v.clone = hs, v.ROUND_UP = 0, v.ROUND_DOWN = 1, v.ROUND_CEIL = 2, v.ROUND_FLOOR = 3, v.ROUND_HALF_UP = 4, v.ROUND_HALF_DOWN = 5, v.ROUND_HALF_EVEN = 6, v.ROUND_HALF_CEIL = 7, v.ROUND_HALF_FLOOR = 8, v.EUCLID = 9, v.config = v.set = function(e) {
			var t, n;
			if (e != null) {
				if (typeof e == "object") {
					if (e.hasOwnProperty(t = "DECIMAL_PLACES") && (n = e[t], Z(n, 0, ms, t), o = n), e.hasOwnProperty(t = "ROUNDING_MODE") && (n = e[t], Z(n, 0, 8, t), s = n), e.hasOwnProperty(t = "EXPONENTIAL_AT") && (n = e[t], n && n.pop ? (Z(n[0], -ms, 0, t), Z(n[1], 0, ms, t), c = n[0], l = n[1]) : (Z(n, -ms, ms, t), c = -(l = n < 0 ? -n : n))), e.hasOwnProperty(t = "RANGE")) {
						if (n = e[t], n && n.pop) Z(n[0], -ms, -1, t), Z(n[1], 1, ms, t), u = n[0], d = n[1];
						else if (Z(n, -ms, ms, t), n) u = -(d = n < 0 ? -n : n);
						else throw Error(cs + t + " cannot be zero: " + n);
					}
					if (e.hasOwnProperty(t = "CRYPTO")) {
						if (n = e[t], n === !!n) {
							if (n) {
								if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes)) f = n;
								else throw f = !n, Error(cs + "crypto unavailable");
							} else f = n;
						} else throw Error(cs + t + " not true or false: " + n);
					}
					if (e.hasOwnProperty(t = "MODULO_MODE") && (n = e[t], Z(n, 0, 9, t), p = n), e.hasOwnProperty(t = "POW_PRECISION") && (n = e[t], Z(n, 0, ms, t), m = n), e.hasOwnProperty(t = "FORMAT")) {
						if (n = e[t], typeof n == "object") h = n;
						else throw Error(cs + t + " not an object: " + n);
					}
					if (e.hasOwnProperty(t = "ALPHABET")) {
						if (n = e[t], typeof n == "string" && !/^.?$|[+\-.\s]|(.).*\1/.test(n)) _ = n.slice(0, 10) == "0123456789", g = n;
						else throw Error(cs + t + " invalid: " + n);
					}
				} else throw Error(cs + "Object expected: " + e);
			}
			return {
				DECIMAL_PLACES: o,
				ROUNDING_MODE: s,
				EXPONENTIAL_AT: [c, l],
				RANGE: [u, d],
				CRYPTO: f,
				MODULO_MODE: p,
				POW_PRECISION: m,
				FORMAT: h,
				ALPHABET: g
			};
		}, v.isBigNumber = function(e) {
			if (!e || e._isBigNumber !== !0) return !1;
			if (!v.DEBUG) return !0;
			var t, n, r = e.c, i = e.e, a = e.s;
			e: if ({}.toString.call(r) == "[object Array]") {
				if ((a === 1 || a === -1) && i >= -ms && i <= ms && i === ss(i)) {
					if (r[0] === 0) {
						if (i === 0 && r.length === 1) return !0;
						break e;
					}
					if (t = (i + 1) % X, t < 1 && (t += X), String(r[0]).length == t) {
						for (t = 0; t < r.length; t++) if (n = r[t], n < 0 || n >= us || n !== ss(n)) break e;
						if (n !== 0) return !0;
					}
				}
			} else if (r === null && i === null && (a === null || a === 1 || a === -1)) return !0;
			throw Error(cs + "Invalid BigNumber: " + e);
		}, v.maximum = v.max = function() {
			return b(arguments, -1);
		}, v.minimum = v.min = function() {
			return b(arguments, 1);
		}, v.random = function() {
			var e = 9007199254740992, t = Math.random() * e & 2097151 ? function() {
				return ss(Math.random() * e);
			} : function() {
				return (Math.random() * 1073741824 | 0) * 8388608 + (Math.random() * 8388608 | 0);
			};
			return function(e) {
				var n, r, i, s, c, l = 0, u = [], d = new v(a);
				if (e == null ? e = o : Z(e, 0, ms), s = os(e / X), f) {
					if (crypto.getRandomValues) {
						for (n = crypto.getRandomValues(new Uint32Array(s *= 2)); l < s;) c = n[l] * 131072 + (n[l + 1] >>> 11), c >= 9e15 ? (r = crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(2)), n[l] = r[0], n[l + 1] = r[1]) : (u.push(c % 0x5af3107a4000), l += 2);
						l = s / 2;
					} else if (crypto.randomBytes) {
						for (n = crypto.randomBytes(s *= 7); l < s;) c = (n[l] & 31) * 281474976710656 + n[l + 1] * 1099511627776 + n[l + 2] * 4294967296 + n[l + 3] * 16777216 + (n[l + 4] << 16) + (n[l + 5] << 8) + n[l + 6], c >= 9e15 ? crypto.randomBytes(7).copy(n, l) : (u.push(c % 0x5af3107a4000), l += 7);
						l = s / 7;
					} else throw f = !1, Error(cs + "crypto unavailable");
				}
				if (!f) for (; l < s;) c = t(), c < 9e15 && (u[l++] = c % 0x5af3107a4000);
				for (s = u[--l], e %= X, s && e && (c = fs[X - e], u[l] = ss(s / c) * c); u[l] === 0; u.pop(), l--);
				if (l < 0) u = [i = 0];
				else {
					for (i = -1; u[0] === 0; u.splice(0, 1), i -= X);
					for (l = 1, c = u[0]; c >= 10; c /= 10, l++);
					l < X && (i -= X - l);
				}
				return d.e = i, d.c = u, d;
			};
		}(), v.sum = function() {
			for (var e = 1, t = arguments, n = new v(t[0]); e < t.length;) n = n.plus(t[e++]);
			return n;
		}, n = function() {
			var e = "0123456789";
			function n(e, t, n, r) {
				for (var i, a = [0], o, s = 0, c = e.length; s < c;) {
					for (o = a.length; o--; a[o] *= t);
					for (a[0] += r.indexOf(e.charAt(s++)), i = 0; i < a.length; i++) a[i] > n - 1 && (a[i + 1] ?? (a[i + 1] = 0), a[i + 1] += a[i] / n | 0, a[i] %= n);
				}
				return a.reverse();
			}
			return function(r, i, a, c, l) {
				var u, d, f, p, h, _, y, b, x = r.indexOf("."), S = o, C = s;
				for (x >= 0 && (p = m, m = 0, r = r.replace(".", ""), b = new v(i), _ = b.pow(r.length - x), m = p, b.c = n(xs(_s(_.c), _.e, "0"), 10, a, e), b.e = b.c.length), y = n(r, i, a, l ? (u = g, e) : (u = e, g)), f = p = y.length; y[--p] == 0; y.pop());
				if (!y[0]) return u.charAt(0);
				if (x < 0 ? --f : (_.c = y, _.e = f, _.s = c, _ = t(_, b, S, C, a), y = _.c, h = _.r, f = _.e), d = f + S + 1, x = y[d], p = a / 2, h = h || d < 0 || y[d + 1] != null, h = C < 4 ? (x != null || h) && (C == 0 || C == (_.s < 0 ? 3 : 2)) : x > p || x == p && (C == 4 || h || C == 6 && y[d - 1] & 1 || C == (_.s < 0 ? 8 : 7)), d < 1 || !y[0]) r = h ? xs(u.charAt(1), -S, u.charAt(0)) : u.charAt(0);
				else {
					if (y.length = d, h) for (--a; ++y[--d] > a;) y[d] = 0, d || (++f, y = [1].concat(y));
					for (p = y.length; !y[--p];);
					for (x = 0, r = ""; x <= p; r += u.charAt(y[x++]));
					r = xs(r, f, u.charAt(0));
				}
				return r;
			};
		}(), t = function() {
			function e(e, t, n) {
				var r, i, a, o, s = 0, c = e.length, l = t % ps, u = t / ps | 0;
				for (e = e.slice(); c--;) a = e[c] % ps, o = e[c] / ps | 0, r = u * a + o * l, i = l * a + r % ps * ps + s, s = (i / n | 0) + (r / ps | 0) + u * o, e[c] = i % n;
				return s && (e = [s].concat(e)), e;
			}
			function t(e, t, n, r) {
				var i, a;
				if (n != r) a = n > r ? 1 : -1;
				else for (i = a = 0; i < n; i++) if (e[i] != t[i]) {
					a = e[i] > t[i] ? 1 : -1;
					break;
				}
				return a;
			}
			function n(e, t, n, r) {
				for (var i = 0; n--;) e[n] -= i, i = +(e[n] < t[n]), e[n] = i * r + e[n] - t[n];
				for (; !e[0] && e.length > 1; e.splice(0, 1));
			}
			return function(r, i, a, o, s) {
				var c, l, u, d, f, p, m, h, g, _, y, b, x, C, ee, w, T, E = r.s == i.s ? 1 : -1, D = r.c, O = i.c;
				if (!D || !D[0] || !O || !O[0]) return new v(!r.s || !i.s || (D ? O && D[0] == O[0] : !O) ? NaN : D && D[0] == 0 || !O ? E * 0 : E / 0);
				for (h = new v(E), g = h.c = [], l = r.e - i.e, E = a + l + 1, s || (s = us, l = gs(r.e / X) - gs(i.e / X), E = E / X | 0), u = 0; O[u] == (D[u] || 0); u++);
				if (O[u] > (D[u] || 0) && l--, E < 0) g.push(1), d = !0;
				else {
					for (C = D.length, w = O.length, u = 0, E += 2, f = ss(s / (O[0] + 1)), f > 1 && (O = e(O, f, s), D = e(D, f, s), w = O.length, C = D.length), x = w, _ = D.slice(0, w), y = _.length; y < w; _[y++] = 0);
					T = O.slice(), T = [0].concat(T), ee = O[0], O[1] >= s / 2 && ee++;
					do {
						if (f = 0, c = t(O, _, w, y), c < 0) {
							if (b = _[0], w != y && (b = b * s + (_[1] || 0)), f = ss(b / ee), f > 1) for (f >= s && (f = s - 1), p = e(O, f, s), m = p.length, y = _.length; t(p, _, m, y) == 1;) f--, n(p, w < m ? T : O, m, s), m = p.length, c = 1;
							else f == 0 && (c = f = 1), p = O.slice(), m = p.length;
							if (m < y && (p = [0].concat(p)), n(_, p, y, s), y = _.length, c == -1) for (; t(O, _, w, y) < 1;) f++, n(_, w < y ? T : O, y, s), y = _.length;
						} else c === 0 && (f++, _ = [0]);
						g[u++] = f, _[0] ? _[y++] = D[x] || 0 : (_ = [D[x]], y = 1);
					} while ((x++ < C || _[0] != null) && E--);
					d = _[0] != null, g[0] || g.splice(0, 1);
				}
				if (s == us) {
					for (u = 1, E = g[0]; E >= 10; E /= 10, u++);
					S(h, a + (h.e = u + l * X - 1) + 1, o, d);
				} else h.e = l, h.r = +d;
				return h;
			};
		}();
		function y(e, t, n, r) {
			var i, a, o, u, d;
			if (n == null ? n = s : Z(n, 0, 8), !e.c) return e.toString();
			if (i = e.c[0], o = e.e, t == null) d = _s(e.c), d = r == 1 || r == 2 && (o <= c || o >= l) ? bs(d, o) : xs(d, o, "0");
			else if (e = S(new v(e), t, n), a = e.e, d = _s(e.c), u = d.length, r == 1 || r == 2 && (t <= a || a <= c)) {
				for (; u < t; d += "0", u++);
				d = bs(d, a);
			} else if (t -= o + (r === 2 && a > o), d = xs(d, a, "0"), a + 1 > u) {
				if (--t > 0) for (d += "."; t--; d += "0");
			} else if (t += a - u, t > 0) for (a + 1 == u && (d += "."); t--; d += "0");
			return e.s < 0 && i ? "-" + d : d;
		}
		function b(e, t) {
			for (var n, r, i = 1, a = new v(e[0]); i < e.length; i++) r = new v(e[i]), (!r.s || (n = vs(a, r)) === t || n === 0 && a.s === t) && (a = r);
			return a;
		}
		function x(e, t, n) {
			for (var r = 1, i = t.length; !t[--i]; t.pop());
			for (i = t[0]; i >= 10; i /= 10, r++);
			return (n = r + n * X - 1) > d ? e.c = e.e = null : n < u ? e.c = [e.e = 0] : (e.e = n, e.c = t), e;
		}
		r = function() {
			var e = /^(-?)0([xbo])(?=\w[\w.]*$)/i, t = /^([^.]+)\.$/, n = /^\.([^.]+)$/, r = /^-?(Infinity|NaN)$/, i = /^\s*\+(?=[\w.])|^\s+|\s+$/g;
			return function(a, o, s, c) {
				var l, u = s ? o : o.replace(i, "");
				if (r.test(u)) a.s = isNaN(u) ? null : u < 0 ? -1 : 1;
				else {
					if (!s && (u = u.replace(e, function(e, t, n) {
						return l = (n = n.toLowerCase()) == "x" ? 16 : n == "b" ? 2 : 8, !c || c == l ? t : e;
					}), c && (l = c, u = u.replace(t, "$1").replace(n, "0.$1")), o != u)) return new v(u, l);
					if (v.DEBUG) throw Error(cs + "Not a" + (c ? " base " + c : "") + " number: " + o);
					a.s = null;
				}
				a.c = a.e = null;
			};
		}();
		function S(e, t, n, r) {
			var i, a, o, s, c, l, f, p = e.c, m = fs;
			if (p) {
				e: {
					for (i = 1, s = p[0]; s >= 10; s /= 10, i++);
					if (a = t - i, a < 0) a += X, o = t, c = p[l = 0], f = ss(c / m[i - o - 1] % 10);
					else if (l = os((a + 1) / X), l >= p.length) {
						if (r) {
							for (; p.length <= l; p.push(0));
							c = f = 0, i = 1, a %= X, o = a - X + 1;
						} else break e;
					} else {
						for (c = s = p[l], i = 1; s >= 10; s /= 10, i++);
						a %= X, o = a - X + i, f = o < 0 ? 0 : ss(c / m[i - o - 1] % 10);
					}
					if (r = r || t < 0 || p[l + 1] != null || (o < 0 ? c : c % m[i - o - 1]), r = n < 4 ? (f || r) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : f > 5 || f == 5 && (n == 4 || r || n == 6 && (a > 0 ? o > 0 ? c / m[i - o] : 0 : p[l - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7)), t < 1 || !p[0]) return p.length = 0, r ? (t -= e.e + 1, p[0] = m[(X - t % X) % X], e.e = -t || 0) : p[0] = e.e = 0, e;
					if (a == 0 ? (p.length = l, s = 1, l--) : (p.length = l + 1, s = m[X - a], p[l] = o > 0 ? ss(c / m[i - o] % m[o]) * s : 0), r) for (;;) if (l == 0) {
						for (a = 1, o = p[0]; o >= 10; o /= 10, a++);
						for (o = p[0] += s, s = 1; o >= 10; o /= 10, s++);
						a != s && (e.e++, p[0] == us && (p[0] = 1));
						break;
					} else {
						if (p[l] += s, p[l] != us) break;
						p[l--] = 0, s = 1;
					}
					for (a = p.length; p[--a] === 0; p.pop());
				}
				e.e > d ? e.c = e.e = null : e.e < u && (e.c = [e.e = 0]);
			}
			return e;
		}
		function C(e) {
			var t, n = e.e;
			return n === null ? e.toString() : (t = _s(e.c), t = n <= c || n >= l ? bs(t, n) : xs(t, n, "0"), e.s < 0 ? "-" + t : t);
		}
		return i.absoluteValue = i.abs = function() {
			var e = new v(this);
			return e.s < 0 && (e.s = 1), e;
		}, i.comparedTo = function(e, t) {
			return vs(this, new v(e, t));
		}, i.decimalPlaces = i.dp = function(e, t) {
			var n, r, i, a = this;
			if (e != null) return Z(e, 0, ms), t == null ? t = s : Z(t, 0, 8), S(new v(a), e + a.e + 1, t);
			if (!(n = a.c)) return null;
			if (r = ((i = n.length - 1) - gs(this.e / X)) * X, i = n[i]) for (; i % 10 == 0; i /= 10, r--);
			return r < 0 && (r = 0), r;
		}, i.dividedBy = i.div = function(e, n) {
			return t(this, new v(e, n), o, s);
		}, i.dividedToIntegerBy = i.idiv = function(e, n) {
			return t(this, new v(e, n), 0, 1);
		}, i.exponentiatedBy = i.pow = function(e, t) {
			var n, r, i, o, c, l, u, d, f, p = this;
			if (e = new v(e), e.c && !e.isInteger()) throw Error(cs + "Exponent not an integer: " + C(e));
			if (t != null && (t = new v(t)), l = e.e > 14, !p.c || !p.c[0] || p.c[0] == 1 && !p.e && p.c.length == 1 || !e.c || !e.c[0]) return f = new v((+C(p)) ** (l ? e.s * (2 - ys(e)) : +C(e))), t ? f.mod(t) : f;
			if (u = e.s < 0, t) {
				if (t.c ? !t.c[0] : !t.s) return new v(NaN);
				r = !u && p.isInteger() && t.isInteger(), r && (p = p.mod(t));
			} else {
				if (e.e > 9 && (p.e > 0 || p.e < -1 || (p.e == 0 ? p.c[0] > 1 || l && p.c[1] >= 24e7 : p.c[0] < 8e13 || l && p.c[0] <= 9999975e7))) return o = p.s < 0 && ys(e) ? -0 : 0, p.e > -1 && (o = 1 / o), new v(u ? 1 / o : o);
				m && (o = os(m / X + 2));
			}
			for (l ? (n = new v(.5), u && (e.s = 1), d = ys(e)) : (i = Math.abs(+C(e)), d = i % 2), f = new v(a);;) {
				if (d) {
					if (f = f.times(p), !f.c) break;
					o ? f.c.length > o && (f.c.length = o) : r && (f = f.mod(t));
				}
				if (i) {
					if (i = ss(i / 2), i === 0) break;
					d = i % 2;
				} else if (e = e.times(n), S(e, e.e + 1, 1), e.e > 14) d = ys(e);
				else {
					if (i = +C(e), i === 0) break;
					d = i % 2;
				}
				p = p.times(p), o ? p.c && p.c.length > o && (p.c.length = o) : r && (p = p.mod(t));
			}
			return r ? f : (u && (f = a.div(f)), t ? f.mod(t) : o ? S(f, m, s, c) : f);
		}, i.integerValue = function(e) {
			var t = new v(this);
			return e == null ? e = s : Z(e, 0, 8), S(t, t.e + 1, e);
		}, i.isEqualTo = i.eq = function(e, t) {
			return vs(this, new v(e, t)) === 0;
		}, i.isFinite = function() {
			return !!this.c;
		}, i.isGreaterThan = i.gt = function(e, t) {
			return vs(this, new v(e, t)) > 0;
		}, i.isGreaterThanOrEqualTo = i.gte = function(e, t) {
			return (t = vs(this, new v(e, t))) === 1 || t === 0;
		}, i.isInteger = function() {
			return !!this.c && gs(this.e / X) > this.c.length - 2;
		}, i.isLessThan = i.lt = function(e, t) {
			return vs(this, new v(e, t)) < 0;
		}, i.isLessThanOrEqualTo = i.lte = function(e, t) {
			return (t = vs(this, new v(e, t))) === -1 || t === 0;
		}, i.isNaN = function() {
			return !this.s;
		}, i.isNegative = function() {
			return this.s < 0;
		}, i.isPositive = function() {
			return this.s > 0;
		}, i.isZero = function() {
			return !!this.c && this.c[0] == 0;
		}, i.minus = function(e, t) {
			var n, r, i, a, o = this, c = o.s;
			if (e = new v(e, t), t = e.s, !c || !t) return new v(NaN);
			if (c != t) return e.s = -t, o.plus(e);
			var l = o.e / X, u = e.e / X, d = o.c, f = e.c;
			if (!l || !u) {
				if (!d || !f) return d ? (e.s = -t, e) : new v(f ? o : NaN);
				if (!d[0] || !f[0]) return f[0] ? (e.s = -t, e) : new v(d[0] ? o : s == 3 ? -0 : 0);
			}
			if (l = gs(l), u = gs(u), d = d.slice(), c = l - u) {
				for ((a = c < 0) ? (c = -c, i = d) : (u = l, i = f), i.reverse(), t = c; t--; i.push(0));
				i.reverse();
			} else for (r = (a = (c = d.length) < (t = f.length)) ? c : t, c = t = 0; t < r; t++) if (d[t] != f[t]) {
				a = d[t] < f[t];
				break;
			}
			if (a && (i = d, d = f, f = i, e.s = -e.s), t = (r = f.length) - (n = d.length), t > 0) for (; t--; d[n++] = 0);
			for (t = us - 1; r > c;) {
				if (d[--r] < f[r]) {
					for (n = r; n && !d[--n]; d[n] = t);
					--d[n], d[r] += us;
				}
				d[r] -= f[r];
			}
			for (; d[0] == 0; d.splice(0, 1), --u);
			return d[0] ? x(e, d, u) : (e.s = s == 3 ? -1 : 1, e.c = [e.e = 0], e);
		}, i.modulo = i.mod = function(e, n) {
			var r, i, a = this;
			return e = new v(e, n), !a.c || !e.s || e.c && !e.c[0] ? new v(NaN) : !e.c || a.c && !a.c[0] ? new v(a) : (p == 9 ? (i = e.s, e.s = 1, r = t(a, e, 0, 3), e.s = i, r.s *= i) : r = t(a, e, 0, p), e = a.minus(r.times(e)), !e.c[0] && p == 1 && (e.s = a.s), e);
		}, i.multipliedBy = i.times = function(e, t) {
			var n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _ = this, y = _.c, b = (e = new v(e, t)).c;
			if (!y || !b || !y[0] || !b[0]) return !_.s || !e.s || y && !y[0] && !b || b && !b[0] && !y ? e.c = e.e = e.s = null : (e.s *= _.s, !y || !b ? e.c = e.e = null : (e.c = [0], e.e = 0)), e;
			for (r = gs(_.e / X) + gs(e.e / X), e.s *= _.s, c = y.length, d = b.length, c < d && (m = y, y = b, b = m, i = c, c = d, d = i), i = c + d, m = []; i--; m.push(0));
			for (h = us, g = ps, i = d; --i >= 0;) {
				for (n = 0, f = b[i] % g, p = b[i] / g | 0, o = c, a = i + o; a > i;) l = y[--o] % g, u = y[o] / g | 0, s = p * l + u * f, l = f * l + s % g * g + m[a] + n, n = (l / h | 0) + (s / g | 0) + p * u, m[a--] = l % h;
				m[a] = n;
			}
			return n ? ++r : m.splice(0, 1), x(e, m, r);
		}, i.negated = function() {
			var e = new v(this);
			return e.s = -e.s || null, e;
		}, i.plus = function(e, t) {
			var n, r = this, i = r.s;
			if (e = new v(e, t), t = e.s, !i || !t) return new v(NaN);
			if (i != t) return e.s = -t, r.minus(e);
			var a = r.e / X, o = e.e / X, s = r.c, c = e.c;
			if (!a || !o) {
				if (!s || !c) return new v(i / 0);
				if (!s[0] || !c[0]) return c[0] ? e : new v(s[0] ? r : i * 0);
			}
			if (a = gs(a), o = gs(o), s = s.slice(), i = a - o) {
				for (i > 0 ? (o = a, n = c) : (i = -i, n = s), n.reverse(); i--; n.push(0));
				n.reverse();
			}
			for (i = s.length, t = c.length, i - t < 0 && (n = c, c = s, s = n, t = i), i = 0; t;) i = (s[--t] = s[t] + c[t] + i) / us | 0, s[t] = us === s[t] ? 0 : s[t] % us;
			return i && (s = [i].concat(s), ++o), x(e, s, o);
		}, i.precision = i.sd = function(e, t) {
			var n, r, i, a = this;
			if (e != null && e !== !!e) return Z(e, 1, ms), t == null ? t = s : Z(t, 0, 8), S(new v(a), e, t);
			if (!(n = a.c)) return null;
			if (i = n.length - 1, r = i * X + 1, i = n[i]) {
				for (; i % 10 == 0; i /= 10, r--);
				for (i = n[0]; i >= 10; i /= 10, r++);
			}
			return e && a.e + 1 > r && (r = a.e + 1), r;
		}, i.shiftedBy = function(e) {
			return Z(e, -ds, ds), this.times("1e" + e);
		}, i.squareRoot = i.sqrt = function() {
			var e, n, r, i, a, c = this, l = c.c, u = c.s, d = c.e, f = o + 4, p = new v("0.5");
			if (u !== 1 || !l || !l[0]) return new v(!u || u < 0 && (!l || l[0]) ? NaN : l ? c : 1 / 0);
			if (u = Math.sqrt(+C(c)), u == 0 || u == 1 / 0 ? (n = _s(l), (n.length + d) % 2 == 0 && (n += "0"), u = Math.sqrt(+n), d = gs((d + 1) / 2) - (d < 0 || d % 2), u == 1 / 0 ? n = "5e" + d : (n = u.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + d), r = new v(n)) : r = new v(u + ""), r.c[0]) {
				for (d = r.e, u = d + f, u < 3 && (u = 0);;) if (a = r, r = p.times(a.plus(t(c, a, f, 1))), _s(a.c).slice(0, u) === (n = _s(r.c)).slice(0, u)) {
					if (r.e < d && --u, n = n.slice(u - 3, u + 1), n == "9999" || !i && n == "4999") {
						if (!i && (S(a, a.e + o + 2, 0), a.times(a).eq(c))) {
							r = a;
							break;
						}
						f += 4, u += 4, i = 1;
					} else {
						(!+n || !+n.slice(1) && n.charAt(0) == "5") && (S(r, r.e + o + 2, 1), e = !r.times(r).eq(c));
						break;
					}
				}
			}
			return S(r, r.e + o + 1, s, e);
		}, i.toExponential = function(e, t) {
			return e != null && (Z(e, 0, ms), e++), y(this, e, t, 1);
		}, i.toFixed = function(e, t) {
			return e != null && (Z(e, 0, ms), e = e + this.e + 1), y(this, e, t);
		}, i.toFormat = function(e, t, n) {
			var r, i = this;
			if (n == null) e != null && t && typeof t == "object" ? (n = t, t = null) : e && typeof e == "object" ? (n = e, e = t = null) : n = h;
			else if (typeof n != "object") throw Error(cs + "Argument not an object: " + n);
			if (r = i.toFixed(e, t), i.c) {
				var a, o = r.split("."), s = +n.groupSize, c = +n.secondaryGroupSize, l = n.groupSeparator || "", u = o[0], d = o[1], f = i.s < 0, p = f ? u.slice(1) : u, m = p.length;
				if (c && (a = s, s = c, c = a, m -= a), s > 0 && m > 0) {
					for (a = m % s || s, u = p.substr(0, a); a < m; a += s) u += l + p.substr(a, s);
					c > 0 && (u += l + p.slice(a)), f && (u = "-" + u);
				}
				r = d ? u + (n.decimalSeparator || "") + ((c = +n.fractionGroupSize) ? d.replace(RegExp("\\d{" + c + "}\\B", "g"), "$&" + (n.fractionGroupSeparator || "")) : d) : u;
			}
			return (n.prefix || "") + r + (n.suffix || "");
		}, i.toFraction = function(e) {
			var n, r, i, o, c, l, u, f, p, m, h, g, _ = this, y = _.c;
			if (e != null && (u = new v(e), !u.isInteger() && (u.c || u.s !== 1) || u.lt(a))) throw Error(cs + "Argument " + (u.isInteger() ? "out of range: " : "not an integer: ") + C(u));
			if (!y) return new v(_);
			for (n = new v(a), p = r = new v(a), i = f = new v(a), g = _s(y), c = n.e = g.length - _.e - 1, n.c[0] = fs[(l = c % X) < 0 ? X + l : l], e = !e || u.comparedTo(n) > 0 ? c > 0 ? n : p : u, l = d, d = 1 / 0, u = new v(g), f.c[0] = 0; m = t(u, n, 0, 1), o = r.plus(m.times(i)), o.comparedTo(e) != 1;) r = i, i = o, p = f.plus(m.times(o = p)), f = o, n = u.minus(m.times(o = n)), u = o;
			return o = t(e.minus(r), i, 0, 1), f = f.plus(o.times(p)), r = r.plus(o.times(i)), f.s = p.s = _.s, c *= 2, h = t(p, i, c, s).minus(_).abs().comparedTo(t(f, r, c, s).minus(_).abs()) < 1 ? [p, i] : [f, r], d = l, h;
		}, i.toNumber = function() {
			return +C(this);
		}, i.toPrecision = function(e, t) {
			return e != null && Z(e, 1, ms), y(this, e, t, 2);
		}, i.toString = function(e) {
			var t, r = this, i = r.s, a = r.e;
			return a === null ? i ? (t = "Infinity", i < 0 && (t = "-" + t)) : t = "NaN" : (e == null ? t = a <= c || a >= l ? bs(_s(r.c), a) : xs(_s(r.c), a, "0") : e === 10 && _ ? (r = S(new v(r), o + a + 1, s), t = xs(_s(r.c), r.e, "0")) : (Z(e, 2, g.length, "Base"), t = n(xs(_s(r.c), a, "0"), 10, e, i, !0)), i < 0 && r.c[0] && (t = "-" + t)), t;
		}, i.valueOf = i.toJSON = function() {
			return C(this);
		}, i._isBigNumber = !0, i[Symbol.toStringTag] = "BigNumber", i[Symbol.for("nodejs.util.inspect.custom")] = i.valueOf, e != null && v.set(e), v;
	}
	function gs(e) {
		var t = e | 0;
		return e > 0 || e === t ? t : t - 1;
	}
	function _s(e) {
		for (var t, n, r = 1, i = e.length, a = e[0] + ""; r < i;) {
			for (t = e[r++] + "", n = X - t.length; n--; t = "0" + t);
			a += t;
		}
		for (i = a.length; a.charCodeAt(--i) === 48;);
		return a.slice(0, i + 1 || 1);
	}
	function vs(e, t) {
		var n, r, i = e.c, a = t.c, o = e.s, s = t.s, c = e.e, l = t.e;
		if (!o || !s) return null;
		if (n = i && !i[0], r = a && !a[0], n || r) return n ? r ? 0 : -s : o;
		if (o != s) return o;
		if (n = o < 0, r = c == l, !i || !a) return r ? 0 : !i ^ n ? 1 : -1;
		if (!r) return c > l ^ n ? 1 : -1;
		for (s = (c = i.length) < (l = a.length) ? c : l, o = 0; o < s; o++) if (i[o] != a[o]) return i[o] > a[o] ^ n ? 1 : -1;
		return c == l ? 0 : c > l ^ n ? 1 : -1;
	}
	function Z(e, t, n, r) {
		if (e < t || e > n || e !== ss(e)) throw Error(cs + (r || "Argument") + (typeof e == "number" ? e < t || e > n ? " out of range: " : " not an integer: " : " not a primitive number: ") + String(e));
	}
	function ys(e) {
		var t = e.c.length - 1;
		return gs(e.e / X) == t && e.c[t] % 2 != 0;
	}
	function bs(e, t) {
		return (e.length > 1 ? e.charAt(0) + "." + e.slice(1) : e) + (t < 0 ? "e" : "e+") + t;
	}
	function xs(e, t, n) {
		var r, i;
		if (t < 0) {
			for (i = n + "."; ++t; i += n);
			e = i + e;
		} else if (r = e.length, ++t > r) {
			for (i = n, t -= r; --t; i += n);
			e += i;
		} else t < r && (e = e.slice(0, t) + "." + e.slice(t));
		return e;
	}
	var Ss = hs(), Cs = 24, ws = 32, Ts = typeof globalThis < "u" && globalThis.crypto && typeof globalThis.crypto.getRandomValues == "function" ? () => {
		let e = /* @__PURE__ */ new Uint32Array(1);
		return globalThis.crypto.getRandomValues(e), e[0] / 4294967296;
	} : Math.random, Es = (e = 4, t = Ts) => {
		let n = "";
		for (; n.length < e;) n += Math.floor(t() * 36).toString(36);
		return n;
	};
	function Ds(e) {
		let t = new Ss(0);
		for (let n of e.values()) t = t.multipliedBy(256).plus(n);
		return t;
	}
	var Os = (e = "") => Ds(is(new TextEncoder().encode(e))).toString(36).slice(1), ks = Array.from({ length: 26 }, (e, t) => String.fromCharCode(t + 97)), As = (e) => ks[Math.floor(e() * ks.length)], js = ({ globalObj: e = typeof global < "u" ? global : typeof window < "u" ? window : {}, random: t = Ts } = {}) => {
		let n = Object.keys(e).toString();
		return Os(n.length ? n + Es(ws, t) : Es(ws, t)).substring(0, ws);
	}, Ms = (e) => () => e++, Ns = 476782367, Ps = Fs(({ random: e = Ts, counter: t = Ms(Math.floor(e() * Ns)), length: n = Cs, fingerprint: r = js({ random: e }) } = {}) => {
		if (n > ws) throw Error(`Length must be between 2 and ${ws}. Received: ${n}`);
		return function() {
			let i = As(e), a = Date.now().toString(36), o = t().toString(36);
			return `${i + Os(`${a + Es(n, e) + o + r}`).substring(1, n)}`;
		};
	});
	function Fs(e) {
		let t;
		return () => (t ||= e(), t());
	}
	var Is = ae("node:crypto"), Ls = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict", Rs = 128, zs, Bs;
	function Vs(e) {
		if (e < 0) throw RangeError("Wrong ID size");
		try {
			!zs || zs.length < e ? (zs = Buffer.allocUnsafe(e * Rs), Is.webcrypto.getRandomValues(zs), Bs = 0) : Bs + e > zs.length && (Is.webcrypto.getRandomValues(zs), Bs = 0);
		} catch (e) {
			throw zs = void 0, e;
		}
		Bs += e;
	}
	function Hs(e = 21) {
		Vs(e |= 0);
		let t = "";
		for (let n = Bs - e; n < Bs; n++) t += Ls[zs[n] & 63];
		return t;
	}
	var Us = f(ae("node:crypto"), 1), Ws = "0123456789ABCDEFGHJKMNPQRSTVWXYZ", Gs = 32, Ks = 16, qs = 10, Js = 0xffffffffffff, Ys;
	(function(e) {
		e.Base32IncorrectEncoding = "B32_ENC_INVALID", e.DecodeTimeInvalidCharacter = "DEC_TIME_CHAR", e.DecodeTimeValueMalformed = "DEC_TIME_MALFORMED", e.EncodeTimeNegative = "ENC_TIME_NEG", e.EncodeTimeSizeExceeded = "ENC_TIME_SIZE_EXCEED", e.EncodeTimeValueMalformed = "ENC_TIME_MALFORMED", e.PRNGDetectFailure = "PRNG_DETECT", e.ULIDInvalid = "ULID_INVALID", e.Unexpected = "UNEXPECTED", e.UUIDInvalid = "UUID_INVALID";
	})(Ys ||= {});
	var Xs = class extends Error {
		constructor(e, t) {
			super(`${t} (${e})`), this.name = "ULIDError", this.code = e;
		}
	};
	function Zs(e) {
		let t = Math.floor(e() * Gs);
		return t === Gs && (t = Gs - 1), Ws.charAt(t);
	}
	function Qs(e) {
		let t = $s(), n = t && (t.crypto || t.msCrypto) || (typeof Us.default < "u" ? Us.default : null);
		if (typeof n?.getRandomValues == "function") return () => {
			let e = /* @__PURE__ */ new Uint8Array(1);
			return n.getRandomValues(e), e[0] / 255;
		};
		if (typeof n?.randomBytes == "function") return () => n.randomBytes(1).readUInt8() / 255;
		if (Us.default?.randomBytes) return () => Us.default.randomBytes(1).readUInt8() / 255;
		throw new Xs(Ys.PRNGDetectFailure, "Failed to find a reliable PRNG");
	}
	function $s() {
		return nc() ? self : typeof window < "u" ? window : typeof global < "u" ? global : typeof globalThis < "u" ? globalThis : null;
	}
	function ec(e, t) {
		let n = "";
		for (; e > 0; e--) n = Zs(t) + n;
		return n;
	}
	function tc(e, t = qs) {
		if (isNaN(e)) throw new Xs(Ys.EncodeTimeValueMalformed, `Time must be a number: ${e}`);
		if (e > Js) throw new Xs(Ys.EncodeTimeSizeExceeded, `Cannot encode a time larger than ${Js}: ${e}`);
		if (e < 0) throw new Xs(Ys.EncodeTimeNegative, `Time must be positive: ${e}`);
		if (Number.isInteger(e) === !1) throw new Xs(Ys.EncodeTimeValueMalformed, `Time must be an integer: ${e}`);
		let n, r = "";
		for (let i = t; i > 0; i--) n = e % Gs, r = Ws.charAt(n) + r, e = (e - n) / Gs;
		return r;
	}
	function nc() {
		return typeof WorkerGlobalScope < "u" && self instanceof WorkerGlobalScope;
	}
	function rc(e, t) {
		let n = t || Qs();
		return tc(!e || isNaN(e) ? Date.now() : e, qs) + ec(Ks, n);
	}
	var ic = [];
	for (let e = 0; e < 256; ++e) ic.push((e + 256).toString(16).slice(1));
	function ac(e, t = 0) {
		return (ic[e[t + 0]] + ic[e[t + 1]] + ic[e[t + 2]] + ic[e[t + 3]] + "-" + ic[e[t + 4]] + ic[e[t + 5]] + "-" + ic[e[t + 6]] + ic[e[t + 7]] + "-" + ic[e[t + 8]] + ic[e[t + 9]] + "-" + ic[e[t + 10]] + ic[e[t + 11]] + ic[e[t + 12]] + ic[e[t + 13]] + ic[e[t + 14]] + ic[e[t + 15]]).toLowerCase();
	}
	var oc = /* @__PURE__ */ new Uint8Array(16);
	function sc() {
		return crypto.getRandomValues(oc);
	}
	function cc(e, t, n) {
		return !t && !e && crypto.randomUUID ? crypto.randomUUID() : lc(e, t, n);
	}
	function lc(e, t, n) {
		e ||= {};
		let r = e.random ?? e.rng?.() ?? sc();
		if (r.length < 16) throw Error("Random bytes length must be >= 16");
		if (r[6] = r[6] & 15 | 64, r[8] = r[8] & 63 | 128, t) {
			if (n ||= 0, n < 0 || n + 16 > t.length) throw RangeError(`UUID byte range ${n}:${n + 15} is out of buffer bounds`);
			for (let e = 0; e < 16; ++e) t[n + e] = r[e];
			return t;
		}
		return ac(r);
	}
	var uc = cc, dc = {};
	function fc(e, t, n) {
		let r;
		if (e) r = mc(e.random ?? e.rng?.() ?? sc(), e.msecs, e.seq, t, n);
		else {
			let e = Date.now(), i = sc();
			pc(dc, e, i), r = mc(i, dc.msecs, dc.seq, t, n);
		}
		return t ?? ac(r);
	}
	function pc(e, t, n) {
		return e.msecs ??= -1 / 0, e.seq ??= 0, t > e.msecs ? (e.seq = n[6] << 23 | n[7] << 16 | n[8] << 8 | n[9], e.msecs = t) : (e.seq = e.seq + 1 | 0, e.seq === 0 && e.msecs++), e;
	}
	function mc(e, t, n, r, i = 0) {
		if (e.length < 16) throw Error("Random bytes length must be >= 16");
		if (!r) r = /* @__PURE__ */ new Uint8Array(16), i = 0;
		else if (i < 0 || i + 16 > r.length) throw RangeError(`UUID byte range ${i}:${i + 15} is out of buffer bounds`);
		return t ??= Date.now(), n ??= e[6] * 127 << 24 | e[7] << 16 | e[8] << 8 | e[9], r[i++] = t / 1099511627776 & 255, r[i++] = t / 4294967296 & 255, r[i++] = t / 16777216 & 255, r[i++] = t / 65536 & 255, r[i++] = t / 256 & 255, r[i++] = t & 255, r[i++] = 112 | n >>> 28 & 15, r[i++] = n >>> 20 & 255, r[i++] = 128 | n >>> 14 & 63, r[i++] = n >>> 6 & 255, r[i++] = n << 2 & 255 | e[10] & 3, r[i++] = e[11], r[i++] = e[12], r[i++] = e[13], r[i++] = e[14], r[i++] = e[15], r;
	}
	var hc = fc, gc = class {
		#e = {};
		constructor() {
			this.register("uuid", new vc()), this.register("cuid", new yc()), this.register("ulid", new bc()), this.register("nanoid", new xc()), this.register("product", new Sc());
		}
		snapshot() {
			return Object.create(this.#e, { now: { value: new _c() } });
		}
		register(e, t) {
			this.#e[e] = t;
		}
	}, _c = class {
		#e;
		generate() {
			return this.#e === void 0 && (this.#e = /* @__PURE__ */ new Date()), this.#e.toISOString();
		}
	}, vc = class {
		generate(e) {
			if (e === 4) return uc();
			if (e === 7) return hc();
			throw Error("Invalid UUID generator arguments");
		}
	}, yc = class {
		generate(e) {
			if (e === 1) return bo();
			if (e === 2) return Ps();
			throw Error("Invalid CUID generator arguments");
		}
	}, bc = class {
		generate() {
			return rc();
		}
	}, xc = class {
		generate(e) {
			if (typeof e == "number") return Hs(e);
			if (e === void 0) return Hs();
			throw Error("Invalid Nanoid generator arguments");
		}
	}, Sc = class {
		generate(e, t) {
			if (e === void 0 || t === void 0) throw Error("Invalid Product generator arguments");
			return Array.isArray(e) && Array.isArray(t) ? e.flatMap((e) => t.map((t) => [e, t])) : Array.isArray(e) ? e.map((e) => [e, t]) : Array.isArray(t) ? t.map((t) => [e, t]) : [[e, t]];
		}
	};
	function Cc(e, t) {
		return e == null ? e : typeof e == "string" ? Cc(JSON.parse(e), t) : Array.isArray(e) ? Ec(e, t) : wc(e, t);
	}
	function wc(e, t) {
		if (t.pagination) {
			let { skip: n, take: r, cursor: i } = t.pagination;
			if (n !== null && n > 0 || r === 0 || i !== null && !ga(e, i)) return null;
		}
		return Tc(e, t.nested);
	}
	function Tc(e, t) {
		for (let [n, r] of Object.entries(t)) e[n] = Cc(e[n], r);
		return e;
	}
	function Ec(e, t) {
		if (t.distinct !== null) {
			let n = t.linkingFields === null ? t.distinct : [...t.distinct, ...t.linkingFields];
			e = Dc(e, n);
		}
		return t.pagination && (e = Oc(e, t.pagination, t.linkingFields)), t.reverse && e.reverse(), Object.keys(t.nested).length === 0 ? e : e.map((e) => Tc(e, t.nested));
	}
	function Dc(e, t) {
		let n = /* @__PURE__ */ new Set(), r = [];
		for (let i of e) {
			let e = Ac(i, t);
			n.has(e) || (n.add(e), r.push(i));
		}
		return r;
	}
	function Oc(e, t, n) {
		if (n === null) return kc(e, t);
		let r = /* @__PURE__ */ new Map();
		for (let t of e) {
			let e = Ac(t, n);
			r.has(e) || r.set(e, []), r.get(e).push(t);
		}
		let i = Array.from(r.entries());
		return i.sort(([e], [t]) => e < t ? -1 : +(e > t)), i.flatMap(([, e]) => kc(e, t));
	}
	function kc(e, { cursor: t, skip: n, take: r }) {
		let i = t === null ? 0 : e.findIndex((e) => ga(e, t));
		if (i === -1) return [];
		let a = i + (n ?? 0), o = r === null ? e.length : a + r;
		return e.slice(a, o);
	}
	function Ac(e, t, n) {
		let r = t.map((t, r) => n?.[r] ? e[t] === null ? null : n[r](e[t]) : e[t]);
		return JSON.stringify(r);
	}
	function jc(e) {
		return typeof e == "object" && !!e && e.prisma__type === "param";
	}
	function Mc(e) {
		return typeof e == "object" && !!e && e.prisma__type === "generatorCall";
	}
	function Nc(e, t, n, r) {
		let i = e.args.map((e) => Pc(e, t, n));
		switch (e.type) {
			case "rawSql": return [Rc(e.sql, i, e.argTypes)];
			case "templateSql": return (e.chunkable ? Hc(e.fragments, i, r) : [i]).map((t) => {
				let n = Fc(e.fragments, e.placeholderFormat, t, e.argTypes);
				if (r !== void 0 && n.args.length > r) throw new Aa("The query parameter limit supported by your database is exceeded.", "P2029");
				return n;
			});
			default: q(e.type, "Invalid query type");
		}
	}
	function Pc(e, t, n) {
		for (; zc(e);) if (jc(e)) {
			let n = t[e.prisma__value.name];
			if (n === void 0) throw Error(`Missing value for query variable ${e.prisma__value.name}`);
			e = e.prisma__value.type === "DateTime" && typeof n == "string" ? new Date(n) : n;
		} else if (Mc(e)) {
			let { name: r, args: i } = e.prisma__value, a = n[r];
			if (!a) throw Error(`Encountered an unknown generator '${r}'`);
			e = a.generate(...i.map((e) => Pc(e, t, n)));
		} else q(e, `Unexpected unevaluated value type: ${e}`);
		return Array.isArray(e) && (e = e.map((e) => Pc(e, t, n))), e;
	}
	function Fc(e, t, n, r) {
		let i = "", a = { placeholderNumber: 1 }, o = [], s = [];
		for (let c of Bc(e, n, r)) {
			if (i += Ic(c, t, a), c.type === "stringChunk") continue;
			let e = Array.from(Vc(c)), n = e.length;
			if (wa(o, e), c.argType.arity === "tuple") {
				if (n % c.argType.elements.length !== 0) throw Error(`Malformed query template. Expected the number of parameters to match the tuple arity, but got ${n} parameters for a tuple of arity ${c.argType.elements.length}.`);
				for (let e = 0; e < n / c.argType.elements.length; e++) s.push(...c.argType.elements);
			} else for (let e = 0; e < n; e++) s.push(c.argType);
		}
		return {
			sql: i,
			args: o,
			argTypes: s
		};
	}
	function Ic(e, t, n) {
		let r = e.type;
		switch (r) {
			case "parameter": return Lc(t, n.placeholderNumber++);
			case "stringChunk": return e.chunk;
			case "parameterTuple": return `(${e.value.length == 0 ? "NULL" : e.value.map(() => {
				let r = Lc(t, n.placeholderNumber++);
				return `${e.itemPrefix}${r}${e.itemSuffix}`;
			}).join(e.itemSeparator)})`;
			case "parameterTupleList": return e.value.map((r) => {
				let i = r.map(() => Lc(t, n.placeholderNumber++)).join(e.itemSeparator);
				return `${e.itemPrefix}${i}${e.itemSuffix}`;
			}).join(e.groupSeparator);
			default: q(r, "Invalid fragment type");
		}
	}
	function Lc(e, t) {
		return e.hasNumbering ? `${e.prefix}${t}` : e.prefix;
	}
	function Rc(e, t, n) {
		return {
			sql: e,
			args: t,
			argTypes: n
		};
	}
	function zc(e) {
		return jc(e) || Mc(e);
	}
	function* Bc(e, t, n) {
		let r = 0;
		for (let i of e) switch (i.type) {
			case "parameter":
				if (r >= t.length) throw Error(`Malformed query template. Fragments attempt to read over ${t.length} parameters.`);
				yield {
					...i,
					value: t[r],
					argType: n?.[r]
				}, r++;
				break;
			case "stringChunk":
				yield i;
				break;
			case "parameterTuple": {
				if (r >= t.length) throw Error(`Malformed query template. Fragments attempt to read over ${t.length} parameters.`);
				let e = t[r];
				yield {
					...i,
					value: Array.isArray(e) ? e : [e],
					argType: n?.[r]
				}, r++;
				break;
			}
			case "parameterTupleList": {
				if (r >= t.length) throw Error(`Malformed query template. Fragments attempt to read over ${t.length} parameters.`);
				let e = t[r];
				if (!Array.isArray(e)) throw Error("Malformed query template. Tuple list expected.");
				if (e.length === 0) throw Error("Malformed query template. Tuple list cannot be empty.");
				for (let t of e) if (!Array.isArray(t)) throw Error("Malformed query template. Tuple expected.");
				yield {
					...i,
					value: e,
					argType: n?.[r]
				}, r++;
				break;
			}
		}
	}
	function* Vc(e) {
		switch (e.type) {
			case "parameter":
				yield e.value;
				break;
			case "stringChunk": break;
			case "parameterTuple":
				yield* e.value;
				break;
			case "parameterTupleList": for (let t of e.value) yield* t;
		}
	}
	function Hc(e, t, n) {
		let r = 0, i = 0;
		for (let n of Bc(e, t, void 0)) {
			let e = 0;
			for (let t of Vc(n)) e++;
			i = Math.max(i, e), r += e;
		}
		let a = [[]];
		for (let o of Bc(e, t, void 0)) switch (o.type) {
			case "parameter":
				for (let e of a) e.push(o.value);
				break;
			case "stringChunk": break;
			case "parameterTuple": {
				let e = o.value.length, t = [];
				if (n && a.length === 1 && e === i && r > n && r - e < n) {
					let i = n - (r - e);
					t = Uc(o.value, i);
				} else t = [o.value];
				a = a.flatMap((e) => t.map((t) => [...e, t]));
				break;
			}
			case "parameterTupleList": {
				let e = o.value.reduce((e, t) => e + t.length, 0), t = [], s = [], c = 0;
				for (let l of o.value) n && a.length === 1 && e === i && s.length > 0 && r - e + c + l.length > n && (t.push(s), s = [], c = 0), s.push(l), c += l.length;
				s.length > 0 && t.push(s), a = a.flatMap((e) => t.map((t) => [...e, t]));
				break;
			}
		}
		return a;
	}
	function Uc(e, t) {
		let n = [];
		for (let r = 0; r < e.length; r += t) n.push(e.slice(r, r + t));
		return n;
	}
	function Wc(e) {
		return e.rows.map((t) => t.reduce((t, n, r) => (t[e.columnNames[r]] = n, t), {}));
	}
	function Gc(e) {
		return {
			columns: e.columnNames,
			types: e.columnTypes.map((e) => qc(e)),
			rows: e.rows.map((t) => t.map((t, n) => Kc(t, e.columnTypes[n])))
		};
	}
	function Kc(e, t) {
		if (e === null) return null;
		switch (t) {
			case J.Int32: switch (typeof e) {
				case "number": return Math.trunc(e);
				case "string": return Math.trunc(Number(e));
				default: throw Error(`Cannot serialize value of type ${typeof e} as Int32`);
			}
			case J.Int32Array:
				if (!Array.isArray(e)) throw Error(`Cannot serialize value of type ${typeof e} as Int32Array`);
				return e.map((e) => Kc(e, J.Int32));
			case J.Int64: switch (typeof e) {
				case "number": return BigInt(Math.trunc(e));
				case "string": return e;
				default: throw Error(`Cannot serialize value of type ${typeof e} as Int64`);
			}
			case J.Int64Array:
				if (!Array.isArray(e)) throw Error(`Cannot serialize value of type ${typeof e} as Int64Array`);
				return e.map((e) => Kc(e, J.Int64));
			case J.Json: switch (typeof e) {
				case "string": return JSON.parse(e);
				default: throw Error(`Cannot serialize value of type ${typeof e} as Json`);
			}
			case J.JsonArray:
				if (!Array.isArray(e)) throw Error(`Cannot serialize value of type ${typeof e} as JsonArray`);
				return e.map((e) => Kc(e, J.Json));
			case J.Boolean: switch (typeof e) {
				case "boolean": return e;
				case "string": return e === "true" || e === "1";
				case "number": return e === 1;
				default: throw Error(`Cannot serialize value of type ${typeof e} as Boolean`);
			}
			case J.BooleanArray:
				if (!Array.isArray(e)) throw Error(`Cannot serialize value of type ${typeof e} as BooleanArray`);
				return e.map((e) => Kc(e, J.Boolean));
			default: return e;
		}
	}
	function qc(e) {
		switch (e) {
			case J.Int32: return "int";
			case J.Int64: return "bigint";
			case J.Float: return "float";
			case J.Double: return "double";
			case J.Text: return "string";
			case J.Enum: return "enum";
			case J.Bytes: return "bytes";
			case J.Boolean: return "bool";
			case J.Character: return "char";
			case J.Numeric: return "decimal";
			case J.Json: return "json";
			case J.Uuid: return "uuid";
			case J.DateTime: return "datetime";
			case J.Date: return "date";
			case J.Time: return "time";
			case J.Int32Array: return "int-array";
			case J.Int64Array: return "bigint-array";
			case J.FloatArray: return "float-array";
			case J.DoubleArray: return "double-array";
			case J.TextArray: return "string-array";
			case J.EnumArray: return "string-array";
			case J.BytesArray: return "bytes-array";
			case J.BooleanArray: return "bool-array";
			case J.CharacterArray: return "char-array";
			case J.NumericArray: return "decimal-array";
			case J.JsonArray: return "json-array";
			case J.UuidArray: return "uuid-array";
			case J.DateTimeArray: return "datetime-array";
			case J.DateArray: return "date-array";
			case J.TimeArray: return "time-array";
			case J.UnknownNumber: return "unknown";
			case J.Set: return "string";
			default: q(e, `Unexpected column type: ${e}`);
		}
	}
	function Jc(e, t, n) {
		if (!t.every((t) => Yc(e, t))) throw new Aa(Xc(e, n), Zc(n), n.context);
	}
	function Yc(e, t) {
		switch (t.type) {
			case "rowCountEq": return Array.isArray(e) ? e.length === t.args : e === null ? t.args === 0 : t.args === 1;
			case "rowCountNeq": return Array.isArray(e) ? e.length !== t.args : e === null ? t.args !== 0 : t.args !== 1;
			case "affectedRowCountEq": return e === t.args;
			case "never": return !1;
			default: q(t, `Unknown rule type: ${t.type}`);
		}
	}
	function Xc(e, t) {
		switch (t.errorIdentifier) {
			case "RELATION_VIOLATION": return `The change you are trying to make would violate the required relation '${t.context.relation}' between the \`${t.context.modelA}\` and \`${t.context.modelB}\` models.`;
			case "MISSING_RECORD": return `An operation failed because it depends on one or more records that were required but not found. No record was found for ${t.context.operation}.`;
			case "MISSING_RELATED_RECORD": {
				let e = t.context.neededFor ? ` (needed to ${t.context.neededFor})` : "";
				return `An operation failed because it depends on one or more records that were required but not found. No '${t.context.model}' record${e} was found for ${t.context.operation} on ${t.context.relationType} relation '${t.context.relation}'.`;
			}
			case "INCOMPLETE_CONNECT_INPUT": return `An operation failed because it depends on one or more records that were required but not found. Expected ${t.context.expectedRows} records to be connected, found only ${Array.isArray(e) ? e.length : e}.`;
			case "INCOMPLETE_CONNECT_OUTPUT": return `The required connected records were not found. Expected ${t.context.expectedRows} records to be connected after connect operation on ${t.context.relationType} relation '${t.context.relation}', found ${Array.isArray(e) ? e.length : e}.`;
			case "RECORDS_NOT_CONNECTED": return `The records for relation \`${t.context.relation}\` between the \`${t.context.parent}\` and \`${t.context.child}\` models are not connected.`;
			default: q(t, `Unknown error identifier: ${t}`);
		}
	}
	function Zc(e) {
		switch (e.errorIdentifier) {
			case "RELATION_VIOLATION": return "P2014";
			case "RECORDS_NOT_CONNECTED": return "P2017";
			case "INCOMPLETE_CONNECT_OUTPUT": return "P2018";
			case "MISSING_RECORD":
			case "MISSING_RELATED_RECORD":
			case "INCOMPLETE_CONNECT_INPUT": return "P2025";
			default: q(e, `Unknown error identifier: ${e}`);
		}
	}
	var Qc = W("prisma:client:queryInterpreter"), $c = class e {
		#e;
		#t = new gc();
		#n;
		#r;
		#i;
		#a;
		#o;
		constructor({ onQuery: e, tracingHelper: t, serializer: n, rawSerializer: r, provider: i, connectionInfo: a }) {
			this.#e = e, this.#n = t, this.#r = n, this.#i = r ?? n, this.#a = i, this.#o = a;
		}
		static forSql(t) {
			return new e({
				onQuery: t.onQuery,
				tracingHelper: t.tracingHelper,
				serializer: Wc,
				rawSerializer: Gc,
				provider: t.provider,
				connectionInfo: t.connectionInfo
			});
		}
		async run(e, t) {
			let n = this.#t.snapshot(), r = {
				...t,
				generators: n
			}, i = ll(e, (e) => this.interpretNode(e, r))?.catch((e) => ja(e));
			if (i) try {
				return this.#s(await i, r.scope, n).value;
			} catch (e) {
				ja(e);
			}
			let { value: a } = await this.interpretNode(e, r).catch((e) => ja(e));
			return a;
		}
		async interpretNode(e, t) {
			switch (e.type) {
				case "value": return {
					value: Pc(e.args, t.scope, t.generators),
					lastInsertId: e.lastInsertId
				};
				case "seq": {
					let n;
					for (let r of e.args) n = await this.interpretNode(r, t);
					return n ?? { value: void 0 };
				}
				case "let": {
					let n = Object.create(t.scope);
					for (let r of e.args.bindings) {
						let { value: e } = await this.interpretNode(r.expr, {
							...t,
							scope: n
						});
						n[r.name] = e;
					}
					return this.interpretNode(e.args.expr, {
						...t,
						scope: n
					});
				}
				case "concat": {
					let n = await Promise.all(e.args.map((e) => this.interpretNode(e, t).then((e) => e.value)));
					return { value: n.length > 0 ? n.reduce((e, t) => e.concat(tl(t)), []) : [] };
				}
				case "sum": {
					let n = await Promise.all(e.args.map((e) => this.interpretNode(e, t).then((e) => e.value)));
					return { value: n.length > 0 ? n.reduce((e, t) => nl(e) + nl(t)) : 0 };
				}
				case "execute": {
					let n = Nc(e.args, t.scope, t.generators, this.#u());
					return this.#c(n.length, t, async (t) => {
						let r = 0;
						for (let i of n) {
							let n = fl(i, t.sqlCommenter);
							r += await this.#f(n, t.queryable, () => t.queryable.executeRaw(ml(n)).catch((t) => e.args.type === "rawSql" ? Ma(t) : ja(t)));
						}
						return { value: r };
					});
				}
				case "query": {
					let n = Nc(e.args, t.scope, t.generators, this.#u());
					return this.#c(n.length, t, async (t) => {
						let r;
						for (let i of n) {
							let n = fl(i, t.sqlCommenter), a = await this.#f(n, t.queryable, () => t.queryable.queryRaw(ml(n)).catch((t) => e.args.type === "rawSql" ? Ma(t) : ja(t)));
							r === void 0 ? r = a : (wa(r.rows, a.rows), r.lastInsertId = a.lastInsertId);
						}
						return {
							value: e.args.type === "rawSql" ? this.#i(r) : this.#r(r),
							lastInsertId: r?.lastInsertId
						};
					});
				}
				case "reverse": {
					let { value: n, lastInsertId: r } = await this.interpretNode(e.args, t);
					return {
						value: Array.isArray(n) ? n.reverse() : n,
						lastInsertId: r
					};
				}
				case "unique": {
					let { value: n, lastInsertId: r } = await this.interpretNode(e.args, t);
					if (!Array.isArray(n)) return {
						value: n,
						lastInsertId: r
					};
					if (n.length > 1) throw Error(`Expected zero or one element, got ${n.length}`);
					return {
						value: n[0] ?? null,
						lastInsertId: r
					};
				}
				case "required": {
					let { value: n, lastInsertId: r } = await this.interpretNode(e.args, t);
					if (el(n)) throw Error("Required value is empty");
					return {
						value: n,
						lastInsertId: r
					};
				}
				case "mapField": {
					let { value: n, lastInsertId: r } = await this.interpretNode(e.args.records, t);
					return {
						value: il(n, e.args.field),
						lastInsertId: r
					};
				}
				case "join": {
					let { value: n, lastInsertId: r } = await this.interpretNode(e.args.parent, t);
					return n === null ? {
						value: null,
						lastInsertId: r
					} : {
						value: al(n, await Promise.all(e.args.children.map(async (e) => ({
							joinExpr: e,
							childRecords: (await this.interpretNode(e.child, t)).value
						}))), e.args.canAssumeStrictEquality),
						lastInsertId: r
					};
				}
				case "transaction": return this.#l(t, (t) => this.interpretNode(e.args, t));
				case "dataMap": {
					let { value: n, lastInsertId: r } = await this.interpretNode(e.args.expr, t);
					return {
						value: qa(n, e.args.structure, e.args.enums),
						lastInsertId: r
					};
				}
				case "validate": {
					let { value: n, lastInsertId: r } = await this.interpretNode(e.args.expr, t);
					return Jc(n, e.args.rules, e.args), {
						value: n,
						lastInsertId: r
					};
				}
				case "if": {
					let { value: n } = await this.interpretNode(e.args.value, t);
					return Yc(n, e.args.rule) ? await this.interpretNode(e.args.then, t) : await this.interpretNode(e.args.else, t);
				}
				case "diff": {
					let { value: n } = await this.interpretNode(e.args.from, t), { value: r } = await this.interpretNode(e.args.to, t), i = (t) => t === null ? null : Ac(rl(t), e.args.fields), a = new Set(tl(r).map(i));
					return { value: tl(n).filter((e) => !a.has(i(e))) };
				}
				case "process": {
					let { value: n, lastInsertId: r } = await this.interpretNode(e.args.expr, t), i = ml(e.args.operations);
					return pl(i, t.scope, t.generators), {
						value: Cc(n, i),
						lastInsertId: r
					};
				}
				case "initializeRecord": {
					let { lastInsertId: n } = await this.interpretNode(e.args.expr, t), r = {};
					for (let [i, a] of Object.entries(e.args.fields)) r[i] = sl(a, n, t.scope, t.generators);
					return {
						value: r,
						lastInsertId: n
					};
				}
				case "mapRecord": {
					let { value: n, lastInsertId: r } = await this.interpretNode(e.args.expr, t), i = n === null ? {} : rl(n);
					for (let [n, r] of Object.entries(e.args.fields)) i[n] = cl(r, i[n], t.scope, t.generators);
					return {
						value: i,
						lastInsertId: r
					};
				}
				default: return this.#s(e, t.scope, t.generators);
			}
		}
		#s(e, t, n) {
			switch (e.type) {
				case "value": return {
					value: Pc(e.args, t, n),
					lastInsertId: e.lastInsertId
				};
				case "seq": {
					let r;
					for (let i of e.args) r = this.#s(i, t, n);
					return r ?? { value: void 0 };
				}
				case "get": return { value: t[e.args.name] };
				case "let": {
					let r = Object.create(t);
					for (let t of e.args.bindings) {
						let { value: e } = this.#s(t.expr, r, n);
						r[t.name] = e;
					}
					return this.#s(e.args.expr, r, n);
				}
				case "getFirstNonEmpty":
					for (let n of e.args.names) {
						let e = t[n];
						if (!el(e)) return { value: e };
					}
					return { value: [] };
				case "concat": {
					let r = e.args.map((e) => this.#s(e, t, n).value);
					return { value: r.length > 0 ? r.reduce((e, t) => e.concat(tl(t)), []) : [] };
				}
				case "sum": {
					let r = e.args.map((e) => this.#s(e, t, n).value);
					return { value: r.length > 0 ? r.reduce((e, t) => nl(e) + nl(t)) : 0 };
				}
				case "reverse": {
					let { value: r, lastInsertId: i } = this.#s(e.args, t, n);
					return {
						value: Array.isArray(r) ? r.reverse() : r,
						lastInsertId: i
					};
				}
				case "unique": {
					let { value: r, lastInsertId: i } = this.#s(e.args, t, n);
					if (!Array.isArray(r)) return {
						value: r,
						lastInsertId: i
					};
					if (r.length > 1) throw Error(`Expected zero or one element, got ${r.length}`);
					return {
						value: r[0] ?? null,
						lastInsertId: i
					};
				}
				case "required": {
					let { value: r, lastInsertId: i } = this.#s(e.args, t, n);
					if (el(r)) throw Error("Required value is empty");
					return {
						value: r,
						lastInsertId: i
					};
				}
				case "mapField": {
					let { value: r, lastInsertId: i } = this.#s(e.args.records, t, n);
					return {
						value: il(r, e.args.field),
						lastInsertId: i
					};
				}
				case "join": {
					let { value: r, lastInsertId: i } = this.#s(e.args.parent, t, n);
					return r === null ? {
						value: null,
						lastInsertId: i
					} : {
						value: al(r, e.args.children.map((e) => ({
							joinExpr: e,
							childRecords: this.#s(e.child, t, n).value
						})), e.args.canAssumeStrictEquality),
						lastInsertId: i
					};
				}
				case "dataMap": {
					let { value: r, lastInsertId: i } = this.#s(e.args.expr, t, n);
					return {
						value: qa(r, e.args.structure, e.args.enums),
						lastInsertId: i
					};
				}
				case "validate": {
					let { value: r, lastInsertId: i } = this.#s(e.args.expr, t, n);
					return Jc(r, e.args.rules, e.args), {
						value: r,
						lastInsertId: i
					};
				}
				case "if": {
					let { value: r } = this.#s(e.args.value, t, n);
					return Yc(r, e.args.rule) ? this.#s(e.args.then, t, n) : this.#s(e.args.else, t, n);
				}
				case "unit": return { value: void 0 };
				case "diff": {
					let { value: r } = this.#s(e.args.from, t, n), { value: i } = this.#s(e.args.to, t, n), a = (t) => t === null ? null : Ac(rl(t), e.args.fields), o = new Set(tl(i).map(a));
					return { value: tl(r).filter((e) => !o.has(a(e))) };
				}
				case "process": {
					let { value: r, lastInsertId: i } = this.#s(e.args.expr, t, n), a = ml(e.args.operations);
					return pl(a, t, n), {
						value: Cc(r, a),
						lastInsertId: i
					};
				}
				case "initializeRecord": {
					let { lastInsertId: r } = this.#s(e.args.expr, t, n), i = {};
					for (let [a, o] of Object.entries(e.args.fields)) i[a] = sl(o, r, t, n);
					return {
						value: i,
						lastInsertId: r
					};
				}
				case "mapRecord": {
					let { value: r, lastInsertId: i } = this.#s(e.args.expr, t, n), a = r === null ? {} : rl(r);
					for (let [r, i] of Object.entries(e.args.fields)) a[r] = cl(i, a[r], t, n);
					return {
						value: a,
						lastInsertId: i
					};
				}
				default: q(e, `Unexpected node type: ${e.type}`);
			}
		}
		#c(e, t, n) {
			return e <= 1 ? n(t) : this.#l(t, n);
		}
		async #l(e, t) {
			if (!e.transactionManager.enabled) return t(e);
			let n = e.transactionManager.manager, r = await n.startInternalTransaction(), i = await n.getTransaction(r, "query");
			try {
				let a = await t({
					...e,
					queryable: i,
					transactionManager: { enabled: !1 }
				});
				return await n.commitTransaction(r.id), a;
			} catch (e) {
				try {
					await n.rollbackTransaction(r.id);
				} catch (e) {
					Qc("failed to roll back an internal transaction", e);
				}
				throw e;
			}
		}
		#u() {
			return this.#o?.maxBindValues === void 0 ? this.#d() : this.#o.maxBindValues;
		}
		#d() {
			if (this.#a !== void 0) switch (this.#a) {
				case "cockroachdb":
				case "postgres":
				case "postgresql":
				case "prisma+postgres": return 32766;
				case "mysql": return 65535;
				case "sqlite": return 999;
				case "sqlserver": return 2098;
				case "mongodb": return;
				default: q(this.#a, `Unexpected provider: ${this.#a}`);
			}
		}
		#f(e, t, n) {
			return so({
				query: e,
				execute: n,
				provider: this.#a ?? t.provider,
				tracingHelper: this.#n,
				onQuery: this.#e
			});
		}
	};
	function el(e) {
		return Array.isArray(e) ? e.length === 0 : e == null;
	}
	function tl(e) {
		return Array.isArray(e) ? e : [e];
	}
	function nl(e) {
		if (typeof e == "number") return e;
		if (typeof e == "string") return Number(e);
		throw Error(`Expected number, got ${typeof e}`);
	}
	function rl(e) {
		if (typeof e == "object" && e) return e;
		throw Error(`Expected object, got ${typeof e}`);
	}
	function il(e, t) {
		return Array.isArray(e) ? e.map((e) => il(e, t)) : typeof e == "object" && e ? e[t] ?? null : e;
	}
	function al(e, t, n) {
		for (let { joinExpr: r, childRecords: i } of t) {
			let t = r.on.map(([e]) => e), a = r.on.map(([, e]) => e), o = {}, s = Array.isArray(e) ? e : [e];
			for (let e of s) {
				let n = rl(e), i = Ac(n, t);
				o[i] || (o[i] = []), o[i].push(n), r.isRelationUnique ? n[r.parentField] = null : n[r.parentField] = [];
			}
			let c = n ? void 0 : ol(s, t);
			for (let e of Array.isArray(i) ? i : [i]) {
				if (e === null) continue;
				let t = Ac(rl(e), a, c);
				for (let n of o[t] ?? []) r.isRelationUnique ? n[r.parentField] = e : n[r.parentField].push(e);
			}
		}
		return e;
	}
	function ol(e, t) {
		function n(e) {
			switch (e) {
				case "number": return Number;
				case "string": return String;
				case "boolean": return Boolean;
				case "bigint": return BigInt;
				default: return;
			}
		}
		let r = Array.from({ length: t.length }), i = 0;
		for (let a of e) {
			let e = rl(a);
			for (let [a, o] of t.entries()) if (e[o] !== null && r[a] === void 0) {
				let t = n(typeof e[o]);
				t !== void 0 && (r[a] = t), i++;
			}
			if (i === t.length) break;
		}
		return r;
	}
	function sl(e, t, n, r) {
		switch (e.type) {
			case "value": return Pc(e.value, n, r);
			case "lastInsertId": return t;
			default: q(e, `Unexpected field initializer type: ${e.type}`);
		}
	}
	function cl(e, t, n, r) {
		switch (e.type) {
			case "set": return Pc(e.value, n, r);
			case "add": return nl(t) + nl(Pc(e.value, n, r));
			case "subtract": return nl(t) - nl(Pc(e.value, n, r));
			case "multiply": return nl(t) * nl(Pc(e.value, n, r));
			case "divide": {
				let i = nl(t), a = nl(Pc(e.value, n, r));
				return a === 0 ? null : i / a;
			}
			default: q(e, `Unexpected field operation type: ${e.type}`);
		}
	}
	function ll(e, t) {
		let n = dl(e);
		if (n) return t(n).then((t) => {
			let r = {
				type: "value",
				args: t.value,
				lastInsertId: t.lastInsertId
			}, i = ul(e, n, r);
			if (!i) throw Error("Could not substitute the evaluated impure node into the query plan");
			return i;
		});
	}
	function ul(e, t, n) {
		if (e === t) return n;
		switch (e.type) {
			case "seq":
			case "sum":
			case "concat":
				for (let r = 0; r < e.args.length; r++) {
					let i = ul(e.args[r], t, n);
					if (i) return {
						...e,
						args: e.args.map((e, t) => t === r ? i : e)
					};
				}
				return;
			case "dataMap":
			case "validate":
			case "initializeRecord":
			case "mapRecord":
			case "process": {
				let r = ul(e.args.expr, t, n);
				return r && {
					...e,
					args: {
						...e.args,
						expr: r
					}
				};
			}
			case "mapField": {
				let r = ul(e.args.records, t, n);
				return r && {
					...e,
					args: {
						...e.args,
						records: r
					}
				};
			}
			case "reverse":
			case "unique":
			case "required": {
				let r = ul(e.args, t, n);
				return r && {
					...e,
					args: r
				};
			}
			default: return;
		}
	}
	function dl(e) {
		switch (e.type) {
			case "query":
			case "execute": return e;
			case "seq":
			case "sum":
			case "concat": {
				let t;
				for (let n of e.args) {
					let e = dl(n);
					if (e === null) return null;
					if (e) {
						if (t) return null;
						t = e;
					}
				}
				return t;
			}
			case "dataMap":
			case "validate":
			case "initializeRecord":
			case "mapRecord":
			case "process": return dl(e.args.expr);
			case "mapField": return dl(e.args.records);
			case "reverse":
			case "unique":
			case "required": return dl(e.args);
			case "let":
			case "join":
			case "diff":
			case "if":
			case "transaction": return null;
			case "value":
			case "get":
			case "getFirstNonEmpty":
			case "unit": return;
			default: q(e, `Unexpected node type: ${e.type}`);
		}
	}
	function fl(e, t) {
		if (!t || t.plugins.length === 0) return e;
		let n = ro(t.plugins, {
			query: t.queryInfo,
			sql: e.sql
		});
		return n ? {
			...e,
			sql: io(e.sql, n)
		} : e;
	}
	function pl(e, t, n) {
		let r = e.pagination?.cursor;
		if (r) for (let [e, i] of Object.entries(r)) r[e] = Pc(i, t, n);
		for (let r of Object.values(e.nested)) pl(r, t, n);
	}
	function ml(e) {
		return eo(e);
	}
	function hl(e) {
		return new _l(e).deserialize();
	}
	function gl(e) {
		return Buffer.from(e, "base64url");
	}
	var _l = class {
		#e;
		#t;
		#n = 0;
		constructor(e) {
			this.#e = e;
			let t = gl(e.graph);
			this.#t = new DataView(t.buffer, t.byteOffset, t.byteLength);
		}
		deserialize() {
			let { inputNodeCount: e, outputNodeCount: t, rootCount: n } = this.#s(), r = this.#c(e), i = this.#l(t), a = this.#u(n);
			return {
				strings: this.#e.strings,
				inputNodes: r,
				outputNodes: i,
				roots: a
			};
		}
		#r() {
			let e = 0, t = 0, n;
			do
				n = this.#t.getUint8(this.#n++), e |= (n & 127) << t, t += 7;
			while (n >= 128);
			return e;
		}
		#i() {
			let e = this.#r();
			return e === 0 ? void 0 : e - 1;
		}
		#a() {
			let e = this.#t.getUint8(this.#n);
			return this.#n += 1, e;
		}
		#o() {
			let e = this.#t.getUint16(this.#n, !0);
			return this.#n += 2, e;
		}
		#s() {
			return {
				inputNodeCount: this.#r(),
				outputNodeCount: this.#r(),
				rootCount: this.#r()
			};
		}
		#c(e) {
			let t = [];
			for (let n = 0; n < e; n++) {
				let e = this.#r(), n = {};
				for (let t = 0; t < e; t++) {
					let e = this.#r(), t = this.#o(), r = this.#i(), i = this.#i(), a = { flags: this.#a() };
					t !== 0 && (a.scalarMask = t), r !== void 0 && (a.childNodeId = r), i !== void 0 && (a.enumNameIndex = i), n[e] = a;
				}
				t.push({ edges: n });
			}
			return t;
		}
		#l(e) {
			let t = [];
			for (let n = 0; n < e; n++) {
				let e = this.#r(), n = {};
				for (let t = 0; t < e; t++) {
					let e = this.#r(), t = this.#i(), r = this.#i(), i = {};
					t !== void 0 && (i.argsNodeId = t), r !== void 0 && (i.outputNodeId = r), n[e] = i;
				}
				t.push({ edges: n });
			}
			return t;
		}
		#u(e) {
			let t = {};
			for (let n = 0; n < e; n++) {
				let e = this.#r(), n = this.#i(), r = this.#i(), i = this.#e.strings[e], a = {};
				n !== void 0 && (a.argsNodeId = n), r !== void 0 && (a.outputNodeId = r), t[i] = a;
			}
			return t;
		}
	}, vl = class e {
		#e;
		#t;
		#n;
		constructor(e, t) {
			this.#e = e, this.#n = t, this.#t = /* @__PURE__ */ new Map();
			for (let t = 0; t < e.strings.length; t++) this.#t.set(e.strings[t], t);
		}
		static deserialize(t, n) {
			let r = hl(t);
			return new e(r, n);
		}
		static fromData(t, n) {
			return new e(t, n);
		}
		root(e) {
			let t = this.#e.roots[e];
			if (t) return {
				argsNodeId: t.argsNodeId,
				outputNodeId: t.outputNodeId
			};
		}
		inputNode(e) {
			if (!(e === void 0 || e < 0 || e >= this.#e.inputNodes.length)) return { id: e };
		}
		outputNode(e) {
			if (!(e === void 0 || e < 0 || e >= this.#e.outputNodes.length)) return { id: e };
		}
		inputEdge(e, t) {
			if (!e) return;
			let n = this.#e.inputNodes[e.id];
			if (!n) return;
			let r = this.#t.get(t);
			if (r === void 0) return;
			let i = n.edges[r];
			if (i) return {
				flags: i.flags,
				childNodeId: i.childNodeId,
				scalarMask: i.scalarMask ?? 0,
				enumNameIndex: i.enumNameIndex
			};
		}
		outputEdge(e, t) {
			if (!e) return;
			let n = this.#e.outputNodes[e.id];
			if (!n) return;
			let r = this.#t.get(t);
			if (r === void 0) return;
			let i = n.edges[r];
			if (i) return {
				argsNodeId: i.argsNodeId,
				outputNodeId: i.outputNodeId
			};
		}
		enumValues(e) {
			if (e?.enumNameIndex === void 0) return;
			let t = this.#e.strings[e.enumNameIndex];
			if (t) return this.#n(t);
		}
		getString(e) {
			return this.#e.strings[e];
		}
	}, yl = {
		ParamScalar: 1,
		ParamEnum: 2,
		ParamListScalar: 4,
		ParamListEnum: 8,
		ListObject: 16,
		Object: 32
	}, bl = {
		String: 1,
		Int: 2,
		BigInt: 4,
		Float: 8,
		Decimal: 16,
		Boolean: 32,
		DateTime: 64,
		Json: 128,
		Bytes: 256
	};
	function xl(e, t) {
		return (e.flags & t) !== 0;
	}
	function Sl(e) {
		return e.scalarMask;
	}
	var Cl = /* @__PURE__ */ new Set([
		"DateTime",
		"Decimal",
		"BigInt",
		"Bytes",
		"Json",
		"Raw"
	]);
	function wl(e) {
		if (e == null) return { kind: "null" };
		if (typeof e == "string" || typeof e == "number" || typeof e == "boolean") return {
			kind: "primitive",
			value: e
		};
		if (Array.isArray(e)) return {
			kind: "array",
			items: e
		};
		if (typeof e == "object") {
			let t = e;
			if ("$type" in t && typeof t.$type == "string") {
				let e = t.$type;
				return Cl.has(e) ? {
					kind: "taggedScalar",
					tag: e,
					value: t.value
				} : {
					kind: "structural",
					value: t.value
				};
			}
			return {
				kind: "object",
				entries: t
			};
		}
		return {
			kind: "structural",
			value: e
		};
	}
	function Tl(e) {
		return typeof e == "object" && !!e && !Array.isArray(e) && !("$type" in e);
	}
	function El(e) {
		return typeof e == "object" && !!e && "$type" in e && typeof e.$type == "string";
	}
	function Dl(e, t) {
		let n = new kl(t), r = e.modelName ? `${e.modelName}.${e.action}` : e.action, i = t.root(r);
		return {
			parameterizedQuery: {
				...e,
				query: n.parameterizeFieldSelection(e.query, i?.argsNodeId, i?.outputNodeId)
			},
			placeholderValues: n.getPlaceholderValues()
		};
	}
	function Ol(e, t) {
		let n = new kl(t), r = [];
		for (let i = 0; i < e.batch.length; i++) {
			let a = e.batch[i], o = a.modelName ? `${a.modelName}.${a.action}` : a.action, s = t.root(o);
			r.push({
				...a,
				query: n.parameterizeFieldSelection(a.query, s?.argsNodeId, s?.outputNodeId)
			});
		}
		return {
			parameterizedBatch: {
				...e,
				batch: r
			},
			placeholderValues: n.getPlaceholderValues()
		};
	}
	var kl = class {
		#e;
		#t = /* @__PURE__ */ new Map();
		#n = /* @__PURE__ */ new Map();
		#r = 1;
		constructor(e) {
			this.#e = e;
		}
		getPlaceholderValues() {
			return Object.fromEntries(this.#t);
		}
		#i(e, t) {
			let n = Nl(e, t), r = this.#n.get(n);
			if (r !== void 0) return Al(r, t);
			let i = `%${this.#r++}`;
			return this.#n.set(n, i), this.#t.set(i, e), Al(i, t);
		}
		parameterizeFieldSelection(e, t, n) {
			let r = this.#e.inputNode(t), i = this.#e.outputNode(n), a = { ...e };
			return e.arguments && e.arguments.$type !== "Raw" && (a.arguments = this.#a(e.arguments, r)), e.selection && (a.selection = this.#d(e.selection, i)), a;
		}
		#a(e, t) {
			if (!t) return e;
			let n = {};
			for (let [r, i] of Object.entries(e)) {
				let e = this.#e.inputEdge(t, r);
				n[r] = e ? this.#o(i, e) : i;
			}
			return n;
		}
		#o(e, t) {
			let n = wl(e);
			switch (n.kind) {
				case "null": return e;
				case "structural": return e;
				case "primitive": return this.#s(n.value, t);
				case "taggedScalar": return this.#c(e, n.tag, t);
				case "array": return this.#l(n.items, e, t);
				case "object": return this.#u(n.entries, t);
				default: throw Error(`Unknown value kind ${n.kind}`);
			}
		}
		#s(e, t) {
			if (xl(t, yl.ParamEnum) && t.enumNameIndex !== void 0 && typeof e == "string") {
				let n = this.#e.enumValues(t);
				if (n && Object.hasOwn(n, e)) return this.#i(n[e], { type: "Enum" });
			}
			if (!xl(t, yl.ParamScalar)) return e;
			let n = Sl(t);
			if (n === 0) return e;
			let r = Il(e);
			return Ll(r, n) ? (n & bl.Json && (e = JSON.stringify(e)), this.#i(e, r)) : e;
		}
		#c(e, t, n) {
			if (!xl(n, yl.ParamScalar)) return e;
			let r = Sl(n);
			if (r === 0 || !Vl(t, r)) return e;
			let i = Rl(e.$type), a = Wl(e);
			return this.#i(a, i);
		}
		#l(e, t, n) {
			if (xl(n, yl.ParamScalar) && Sl(n) & bl.Json) {
				let t = Sa(Da(e));
				return this.#i(t, { type: "Json" });
			}
			if (xl(n, yl.ParamEnum)) {
				let t = this.#e.enumValues(n);
				if (t && e.every((e) => typeof e == "string" && Object.hasOwn(t, e))) return this.#i(e, {
					type: "List",
					inner: { type: "Enum" }
				});
			}
			if (xl(n, yl.ParamListScalar) && e.every((e) => Hl(e, n)) && e.length > 0) {
				let t = e.map((e) => Ul(e)), n = {
					type: "List",
					inner: zl(e)
				};
				return this.#i(t, n);
			}
			if (xl(n, yl.ListObject)) {
				let t = this.#e.inputNode(n.childNodeId);
				if (t) return e.map((e) => Tl(e) ? this.#a(e, t) : e);
			}
			return t;
		}
		#u(e, t) {
			if (xl(t, yl.Object)) {
				let n = this.#e.inputNode(t.childNodeId);
				if (n) return this.#a(e, n);
			}
			if (Sl(t) & bl.Json) {
				let t = Sa(Da(e));
				return this.#i(t, { type: "Json" });
			}
			return e;
		}
		#d(e, t) {
			if (!e || !t) return e;
			let n = {};
			for (let [r, i] of Object.entries(e)) {
				if (r === "$scalars" || r === "$composites" || typeof i == "boolean") {
					n[r] = i;
					continue;
				}
				let e = this.#e.outputEdge(t, r);
				if (e) {
					let t = i, a = this.#e.inputNode(e.argsNodeId), o = this.#e.outputNode(e.outputNodeId), s = { selection: t.selection ? this.#d(t.selection, o) : {} };
					t.arguments && (s.arguments = this.#a(t.arguments, a)), n[r] = s;
				} else n[r] = i;
			}
			return n;
		}
	};
	function Al(e, t) {
		return {
			$type: "Param",
			value: {
				name: e,
				...t
			}
		};
	}
	function jl(e) {
		return e.type === "List" ? `List<${jl(e.inner)}>` : e.type;
	}
	function Ml(e) {
		return ArrayBuffer.isView(e) ? Buffer.from(e.buffer, e.byteOffset, e.byteLength).toString("base64") : JSON.stringify(e);
	}
	function Nl(e, t) {
		return `${jl(t)}:${Ml(e)}`;
	}
	var Pl = 2 ** 31 - 1, Fl = -(2 ** 31);
	function Il(e) {
		switch (typeof e) {
			case "boolean": return { type: "Boolean" };
			case "number": return Number.isInteger(e) ? Fl <= e && e <= Pl ? { type: "Int" } : { type: "BigInt" } : { type: "Float" };
			case "string": return { type: "String" };
			default: throw Error("unreachable");
		}
	}
	function Ll({ type: e }, t) {
		switch (e) {
			case "Boolean": return (t & bl.Boolean) !== 0;
			case "Int": return (t & (bl.Int | bl.BigInt | bl.Float)) !== 0;
			case "BigInt": return (t & bl.BigInt) !== 0;
			case "Float": return (t & bl.Float) !== 0;
			case "String": return (t & bl.String) !== 0;
			default: return !1;
		}
	}
	function Rl(e) {
		switch (e) {
			case "BigInt":
			case "Bytes":
			case "DateTime":
			case "Json": return { type: e };
			case "Decimal": return { type: "Float" };
			default: return;
		}
	}
	function zl(e) {
		let t = { type: "Any" };
		for (let n of e) {
			let e = wl(n), r;
			switch (e.kind) {
				case "primitive":
					r = Il(e.value);
					break;
				case "taggedScalar":
					r = Rl(e.tag) ?? { type: "Any" };
					break;
				default: return { type: "Any" };
			}
			t = Bl(t, r);
		}
		return t;
	}
	function Bl(e, t) {
		if (e.type === "Any") return t;
		if (t.type === "Any" || e.type === t.type) return e;
		let n = {
			Int: 0,
			BigInt: 1,
			Float: 2
		}, r = n[e.type], i = n[t.type];
		return r !== void 0 && i !== void 0 ? r >= i ? e : t : { type: "Any" };
	}
	function Vl(e, t) {
		switch (e) {
			case "DateTime": return (t & bl.DateTime) !== 0;
			case "Decimal": return (t & bl.Decimal) !== 0;
			case "BigInt": return (t & bl.BigInt) !== 0;
			case "Bytes": return (t & bl.Bytes) !== 0;
			case "Json": return (t & bl.Json) !== 0;
			default: return !1;
		}
	}
	function Hl(e, t) {
		let n = wl(e);
		switch (n.kind) {
			case "structural": return !1;
			case "null": return !1;
			case "primitive": {
				let e = Il(n.value), r = Sl(t);
				return r !== 0 && Ll(e, r);
			}
			case "taggedScalar": {
				let e = Sl(t);
				return e !== 0 && Vl(n.tag, e);
			}
			default: return !1;
		}
	}
	function Ul(e) {
		return El(e) ? Wl(e) : e;
	}
	function Wl(e) {
		return e.value;
	}
	async function Gl() {
		return globalThis.crypto ?? await import("node:crypto");
	}
	async function Kl() {
		return (await Gl()).randomUUID();
	}
	async function ql(e, t) {
		return new Promise((n) => {
			e.addEventListener(t, n, { once: !0 });
		});
	}
	var Jl = class extends Aa {
		name = "TransactionManagerError";
		constructor(e, t) {
			super("Transaction API error: " + e, "P2028", t);
		}
	}, Yl = class extends Jl {
		constructor() {
			super("Transaction not found. Transaction ID is invalid, refers to an old closed transaction Prisma doesn't have information about anymore, or was obtained before disconnecting.");
		}
	}, Xl = class extends Jl {
		constructor(e) {
			super(`Transaction already closed: A ${e} cannot be executed on a committed transaction.`);
		}
	}, Zl = class extends Jl {
		constructor(e) {
			super(`Transaction already closed: A ${e} cannot be executed on a transaction that was rolled back.`);
		}
	}, Ql = class extends Jl {
		constructor() {
			super("Unable to start a transaction in the given time.");
		}
	}, $l = class extends Jl {
		constructor(e, { timeout: t, timeTaken: n }) {
			super(`A ${e} cannot be executed on an expired transaction. The timeout for this transaction was ${t} ms, however ${n} ms passed since the start of the transaction. Consider increasing the interactive transaction timeout or doing less work in the transaction.`, {
				operation: e,
				timeout: t,
				timeTaken: n
			});
		}
	}, eu = class extends Jl {
		constructor(e) {
			super(`Internal Consistency Error: ${e}`);
		}
	}, tu = class extends Jl {
		constructor(e) {
			super(`Invalid isolation level: ${e}`, { isolationLevel: e });
		}
	}, nu = 100, ru = 2e3;
	function iu() {
		let e, t = new Promise((t) => {
			e = t;
		});
		return {
			abortController: new AbortController(),
			settled: t,
			markSettled: e
		};
	}
	var au = W("prisma:client:transactionManager"), ou = () => ({
		sql: "COMMIT",
		args: [],
		argTypes: []
	}), su = () => ({
		sql: "ROLLBACK",
		args: [],
		argTypes: []
	}), cu = () => ({
		sql: "-- Implicit \"COMMIT\" query via underlying driver",
		args: [],
		argTypes: []
	}), lu = () => ({
		sql: "-- Implicit \"ROLLBACK\" query via underlying driver",
		args: [],
		argTypes: []
	}), uu = class {
		transactions = /* @__PURE__ */ new Map();
		closedTransactions = [];
		#e = /* @__PURE__ */ new Set();
		driverAdapter;
		transactionOptions;
		tracingHelper;
		#t;
		#n;
		constructor({ driverAdapter: e, transactionOptions: t, tracingHelper: n, onQuery: r, provider: i }) {
			this.driverAdapter = e, this.transactionOptions = t, this.tracingHelper = n, this.#t = r, this.#n = i;
		}
		async startInternalTransaction(e) {
			let t = e === void 0 ? {} : this.#h(e);
			return await this.tracingHelper.runInChildSpan("start_transaction", () => this.#r(t));
		}
		async startTransaction(e) {
			let t = e === void 0 ? this.transactionOptions : this.#h(e);
			return await this.tracingHelper.runInChildSpan("start_transaction", () => this.#r(t));
		}
		async #r(e) {
			if (e.newTxId) return await this.#f(e.newTxId, "start", async (e) => {
				if (e.status !== "running") throw new eu(`Transaction in invalid state ${e.status} when starting a nested transaction.`);
				if (!e.transaction) throw new eu("Transaction missing underlying driver transaction when starting a nested transaction.");
				e.depth += 1;
				let t = this.#o(e);
				e.savepoints.push(t);
				try {
					await this.#s(e.transaction)(t);
				} catch (t) {
					throw --e.depth, e.savepoints.pop(), t;
				}
				return { id: e.id };
			});
			let t = iu(), { abortController: n } = t;
			this.#e.add(t);
			let r;
			try {
				let t = {
					id: await Kl(),
					status: "waiting",
					timer: void 0,
					timeout: e.timeout,
					startedAt: Date.now(),
					transaction: void 0,
					operationQueue: Promise.resolve(),
					depth: 1,
					savepoints: [],
					savepointCounter: 0
				};
				if (n.signal.aborted) throw new Ql();
				let i = du(() => n.abort(), e.maxWait);
				i?.unref?.();
				let a = this.driverAdapter.startTransaction(e.isolationLevel).catch(ja);
				switch (t.transaction = await Promise.race([a.finally(() => clearTimeout(i)), ql(n.signal, "abort").then(() => {})]), this.transactions.set(t.id, t), t.status) {
					case "waiting":
						if (n.signal.aborted) throw t.transaction = void 0, r = this.#i(a), await this.#m(t, "timed_out"), new Ql();
						return t.status = "running", t.startedAt = Date.now(), t.timer = this.#d(t.id, e.timeout), { id: t.id };
					case "timed_out":
					case "running":
					case "committed":
					case "rolled_back": throw new eu(`Transaction in invalid state ${t.status} although it just finished startup.`);
					default: return q(t.status, "Unknown transaction status.");
				}
			} finally {
				this.#e.delete(t), r ? r.finally(t.markSettled) : t.markSettled();
			}
		}
		async #i(e) {
			try {
				let t = await e;
				if (t.options.usePhantomQuery) await t.rollback();
				else try {
					await t.executeRaw(su());
				} finally {
					await t.rollback();
				}
			} catch (e) {
				au("error in discarded transaction:", e);
			}
		}
		async commitTransaction(e) {
			return await this.tracingHelper.runInChildSpan("commit_transaction", async () => {
				await this.#f(e, "commit", async (e) => {
					if (e.depth > 1) {
						if (!e.transaction) throw new Yl();
						let t = e.savepoints.at(-1);
						if (!t) throw new eu(`Missing savepoint for nested commit. Depth: ${e.depth}, transactionId: ${e.id}`);
						try {
							await this.#l(e.transaction, t);
						} finally {
							e.savepoints.pop(), --e.depth;
						}
					} else await this.#m(e, "committed");
				});
			});
		}
		async rollbackTransaction(e) {
			return await this.tracingHelper.runInChildSpan("rollback_transaction", async () => {
				await this.#f(e, "rollback", async (e) => {
					if (e.depth > 1) {
						if (!e.transaction) throw new Yl();
						let t = e.savepoints.at(-1);
						if (!t) throw new eu(`Missing savepoint for nested rollback. Depth: ${e.depth}, transactionId: ${e.id}`);
						try {
							await this.#c(e.transaction)(t), await this.#l(e.transaction, t);
						} finally {
							e.savepoints.pop(), --e.depth;
						}
					} else await this.#m(e, "rolled_back");
				});
			});
		}
		async getTransaction(e, t) {
			let n = this.#a(e.id, t);
			if (n.status === "closing" && (await n.closing, n = this.#a(e.id, t)), !n.transaction) throw new Yl();
			return n.transaction;
		}
		#a(e, t) {
			let n = this.transactions.get(e);
			if (!n) {
				let n = this.closedTransactions.find((t) => t.id === e);
				if (n) switch (au("Transaction already closed.", {
					transactionId: e,
					status: n.status
				}), n.status) {
					case "closing":
					case "waiting":
					case "running": throw new eu("Active transaction found in closed transactions list.");
					case "committed": throw new Xl(t);
					case "rolled_back": throw new Zl(t);
					case "timed_out": throw new $l(t, {
						timeout: n.timeout,
						timeTaken: Date.now() - n.startedAt
					});
				}
				else throw au("Transaction not found.", e), new Yl();
			}
			if ([
				"committed",
				"rolled_back",
				"timed_out"
			].includes(n.status)) throw new eu("Closed transaction found in active transactions map.");
			return n;
		}
		async cancelAllTransactions() {
			let e = [...this.#e];
			for (let { abortController: t } of e) t.abort();
			await Promise.allSettled([...[...this.transactions.values()].map((e) => this.#p(e, async () => {
				let t = this.transactions.get(e.id);
				t && await this.#m(t, "rolled_back");
			})), ...e.map(({ settled: e }) => fu(e, ru))]);
		}
		#o(e) {
			return `prisma_sp_${e.savepointCounter++}`;
		}
		#s(e) {
			if (e.createSavepoint) return e.createSavepoint.bind(e);
			throw new Jl(`Nested transactions are not supported by adapter "${e.adapterName}" (${e.provider}): createSavepoint is not implemented.`);
		}
		#c(e) {
			if (e.rollbackToSavepoint) return e.rollbackToSavepoint.bind(e);
			throw new Jl(`Nested transactions are not supported by adapter "${e.adapterName}" (${e.provider}): rollbackToSavepoint is not implemented.`);
		}
		async #l(e, t) {
			e.releaseSavepoint && await e.releaseSavepoint(t);
		}
		#u(e) {
			au("Transaction already committed or rolled back when timeout happened.", e);
		}
		#d(e, t) {
			let n = Date.now(), r = du(async () => {
				try {
					au("Transaction timed out.", {
						transactionId: e,
						timeoutStartedAt: n,
						timeout: t
					});
					let r = this.transactions.get(e);
					if (!r) {
						this.#u(e);
						return;
					}
					await this.#p(r, async () => {
						let t = this.transactions.get(e);
						t && ["running", "waiting"].includes(t.status) ? await this.#m(t, "timed_out") : this.#u(e);
					});
				} catch (t) {
					au("Error while closing timed-out transaction.", {
						transactionId: e,
						error: t
					});
				}
			}, t);
			return r?.unref?.(), r;
		}
		async #f(e, t, n) {
			let r = this.#a(e, t);
			return await this.#p(r, async () => await n(this.#a(e, t)));
		}
		async #p(e, t) {
			let n = e.operationQueue, r;
			e.operationQueue = new Promise((e) => {
				r = e;
			}), await n;
			try {
				return await t();
			} finally {
				r();
			}
		}
		async #m(e, t) {
			e.status === "closing" ? (await e.closing, this.#a(e.id, t === "committed" ? "commit" : "rollback")) : await Object.assign(e, {
				status: "closing",
				reason: t,
				closing: (async () => {
					au("Closing transaction.", {
						transactionId: e.id,
						status: t
					});
					try {
						if (e.transaction && t === "committed") {
							if (e.transaction.options.usePhantomQuery) await this.#g(cu(), e.transaction, () => e.transaction.commit());
							else {
								let t = ou();
								await this.#g(t, e.transaction, () => e.transaction.executeRaw(t)).then(() => e.transaction.commit(), (t) => {
									let n = () => Promise.reject(t);
									return e.transaction.rollback().then(n, n);
								});
							}
						} else if (e.transaction) {
							if (e.transaction.options.usePhantomQuery) await this.#g(lu(), e.transaction, () => e.transaction.rollback());
							else {
								let t = su();
								try {
									await this.#g(t, e.transaction, () => e.transaction.executeRaw(t));
								} finally {
									await e.transaction.rollback();
								}
							}
						}
					} finally {
						e.status = t, clearTimeout(e.timer), e.timer = void 0, this.transactions.delete(e.id), this.closedTransactions.push(e), this.closedTransactions.length > nu && this.closedTransactions.shift();
					}
				})()
			}).closing;
		}
		#h(e) {
			if (!e.timeout) throw new Jl("timeout is required");
			if (!e.maxWait) throw new Jl("maxWait is required");
			if (e.isolationLevel === "SNAPSHOT") throw new tu(e.isolationLevel);
			return {
				...e,
				timeout: e.timeout,
				maxWait: e.maxWait
			};
		}
		#g(e, t, n) {
			return so({
				query: e,
				execute: n,
				provider: this.#n ?? t.provider,
				tracingHelper: this.tracingHelper,
				onQuery: this.#t
			});
		}
	};
	function du(e, t) {
		return t === void 0 ? void 0 : setTimeout(e, t);
	}
	function fu(e, t) {
		let n, r = new Promise((e) => {
			n = setTimeout(e, t), n?.unref?.();
		});
		return Promise.race([e, r]).finally(() => clearTimeout(n));
	}
	var pu = j(), mu = "7.10.1", hu = {
		bigint: "bigint",
		date: "datetime",
		decimal: "decimal",
		bytes: "bytes"
	};
	function gu(e) {
		let t;
		try {
			t = JSON.parse(e);
		} catch (e) {
			throw Error(`Received invalid serialized parameters: ${e.message}`);
		}
		if (!Array.isArray(t)) throw Error("Received invalid serialized parameters: expected an array");
		return {
			args: t.map((e) => _u(e)),
			argTypes: t.map((e) => vu(e))
		};
	}
	function _u(e) {
		if (Array.isArray(e)) return e.map((e) => _u(e));
		if (typeof e == "object" && e && "prisma__value" in e) {
			if (!("prisma__type" in e)) throw Error("Invalid serialized parameter, prisma__type should be present when prisma__value is present");
			return `${e.prisma__value}`;
		}
		return typeof e == "object" && e ? JSON.stringify(e) : e;
	}
	function vu(e) {
		return Array.isArray(e) ? {
			scalarType: e.length > 0 ? yu(e[0]) : "unknown",
			arity: "list"
		} : {
			scalarType: yu(e),
			arity: "scalar"
		};
	}
	function yu(e) {
		return typeof e == "object" && e && "prisma__type" in e && typeof e.prisma__type == "string" && e.prisma__type in hu ? hu[e.prisma__type] : typeof e == "number" ? "decimal" : typeof e == "string" ? "string" : "unknown";
	}
	function bu(e, t) {
		return {
			batch: e,
			transaction: t?.kind === "batch" ? { isolationLevel: t.options.isolationLevel } : void 0
		};
	}
	function xu(e) {
		return e ? e.replace(/"(?:[^"\\]|\\.)*"/g, "\"X\"").replace(/[\s:\[]([+-]?([0-9]*[.])?[0-9]+)/g, (e) => `${e[0]}5`) : "";
	}
	function Su(e) {
		return e.split("\n").map((e) => e.replace(/^\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z)\s*/, "").replace(/\+\d+\s*ms$/, "")).join("\n");
	}
	var Cu = f(v());
	function wu({ title: e, user: t = "prisma", repo: n = "prisma", template: r = "bug_report.yml", body: i }) {
		return (0, Cu.default)({
			user: t,
			repo: n,
			template: r,
			title: e,
			body: i
		});
	}
	function Tu({ version: e, binaryTarget: t, title: n, description: r, engineVersion: i, database: a, query: o }) {
		let s = Su(et(Ie(6e3 - (o?.length ?? 0)))), c = r ? `# Description
\`\`\`
${r}
\`\`\`` : "";
		return `${n}

This is a non-recoverable error which probably happens when the Prisma Query Engine has a panic.

${N(wu({
			title: n,
			body: et(`Hi Prisma Team! My Prisma Client just crashed. This is the report:
## Versions

| Name            | Version            |
|-----------------|--------------------|
| Node            | ${process.version?.padEnd(19)}| 
| OS              | ${t?.padEnd(19)}|
| Prisma Client   | ${e?.padEnd(19)}|
| Query Engine    | ${i?.padEnd(19)}|
| Database        | ${a?.padEnd(19)}|

${c}

## Logs
\`\`\`
${s}
\`\`\`

## Client Snippet
\`\`\`ts
// PLEASE FILL YOUR CODE SNIPPET HERE
\`\`\`

## Schema
\`\`\`prisma
// PLEASE ADD YOUR SCHEMA HERE IF POSSIBLE
\`\`\`

## Prisma Engine Query
\`\`\`
${o ? xu(o) : ""}
\`\`\`
`)
		}))}

If you want the Prisma team to look into it, please open the link above \u{1F64F}
To increase the chance of success, please post your schema and a snippet of
how you used Prisma Client in the issue. 
`;
	}
	var Eu = class e {
		#e;
		#t;
		#n;
		#r;
		#i;
		constructor(e, t, n) {
			this.#e = e, this.#t = t, this.#n = n, this.#r = t.getConnectionInfo?.(), this.#i = $c.forSql({
				onQuery: this.#e.onQuery,
				tracingHelper: this.#e.tracingHelper,
				provider: this.#e.provider,
				connectionInfo: this.#r
			});
		}
		static async connect(t) {
			let n, r;
			try {
				n = await t.driverAdapterFactory.connect(), r = new uu({
					driverAdapter: n,
					transactionOptions: t.transactionOptions,
					tracingHelper: t.tracingHelper,
					onQuery: t.onQuery,
					provider: t.provider
				});
			} catch (e) {
				throw await n?.dispose(), e;
			}
			return new e(t, n, r);
		}
		getConnectionInfo() {
			let e = this.#r ?? { supportsRelationJoins: !1 };
			return Promise.resolve({
				provider: this.#t.provider,
				connectionInfo: e
			});
		}
		async execute({ plan: e, placeholderValues: t, transaction: n, batchIndex: r, queryInfo: i }) {
			let a = n ? await this.#n.getTransaction(n, r === void 0 ? "query" : "batch query") : this.#t;
			return await this.#i.run(e, {
				queryable: a,
				transactionManager: n ? { enabled: !1 } : {
					enabled: !0,
					manager: this.#n
				},
				scope: t,
				sqlCommenter: this.#e.sqlCommenters && {
					plugins: this.#e.sqlCommenters,
					queryInfo: i
				}
			});
		}
		async startTransaction(e) {
			return {
				...await this.#n.startTransaction(e),
				payload: void 0
			};
		}
		async commitTransaction(e) {
			await this.#n.commitTransaction(e.id);
		}
		async rollbackTransaction(e) {
			await this.#n.rollbackTransaction(e.id);
		}
		async disconnect() {
			try {
				await this.#n.cancelAllTransactions();
			} finally {
				await this.#t.dispose();
			}
		}
		apiKey() {
			return null;
		}
	}, Du = class {
		#e;
		#t;
		#n;
		constructor(e = 1e3) {
			this.#e = /* @__PURE__ */ new Map(), this.#t = /* @__PURE__ */ new Map(), this.#n = e;
		}
		getSingle(e) {
			let t = this.#e.get(e);
			return t && (this.#e.delete(e), this.#e.set(e, t)), t;
		}
		setSingle(e, t) {
			if (this.#e.has(e)) this.#e.delete(e), this.#e.set(e, t);
			else {
				if (this.#e.size >= this.#n) {
					let e = this.#e.keys().next().value;
					e !== void 0 && this.#e.delete(e);
				}
				this.#e.set(e, t);
			}
		}
		getBatch(e) {
			let t = this.#t.get(e);
			return t && (this.#t.delete(e), this.#t.set(e, t)), t;
		}
		setBatch(e, t) {
			if (this.#t.has(e)) this.#t.delete(e), this.#t.set(e, t);
			else {
				if (this.#t.size >= this.#n) {
					let e = this.#t.keys().next().value;
					e !== void 0 && this.#t.delete(e);
				}
				this.#t.set(e, t);
			}
		}
		clear() {
			this.#e.clear(), this.#t.clear();
		}
		get size() {
			return this.#e.size + this.#t.size;
		}
		get singleCacheSize() {
			return this.#e.size;
		}
		get batchCacheSize() {
			return this.#t.size;
		}
	}, Ou = j(), ku = /^[\u0009\u0020-\u007E\u0080-\u00FF]+$/;
	function Au(e, t, n) {
		let r = n || {}, i = r.encode || encodeURIComponent;
		if (typeof i != "function") throw TypeError("option encode is invalid");
		if (!ku.test(e)) throw TypeError("argument name is invalid");
		let a = i(t);
		if (a && !ku.test(a)) throw TypeError("argument val is invalid");
		let o = e + "=" + a;
		if (r.maxAge !== void 0 && r.maxAge !== null) {
			let e = r.maxAge - 0;
			if (Number.isNaN(e) || !Number.isFinite(e)) throw TypeError("option maxAge is invalid");
			o += "; Max-Age=" + Math.floor(e);
		}
		if (r.domain) {
			if (!ku.test(r.domain)) throw TypeError("option domain is invalid");
			o += "; Domain=" + r.domain;
		}
		if (r.path) {
			if (!ku.test(r.path)) throw TypeError("option path is invalid");
			o += "; Path=" + r.path;
		}
		if (r.expires) {
			if (!ju(r.expires) || Number.isNaN(r.expires.valueOf())) throw TypeError("option expires is invalid");
			o += "; Expires=" + r.expires.toUTCString();
		}
		if (r.httpOnly && (o += "; HttpOnly"), r.secure && (o += "; Secure"), r.priority) switch (typeof r.priority == "string" ? r.priority.toLowerCase() : r.priority) {
			case "low":
				o += "; Priority=Low";
				break;
			case "medium":
				o += "; Priority=Medium";
				break;
			case "high":
				o += "; Priority=High";
				break;
			default: throw TypeError("option priority is invalid");
		}
		if (r.sameSite) switch (typeof r.sameSite == "string" ? r.sameSite.toLowerCase() : r.sameSite) {
			case !0:
				o += "; SameSite=Strict";
				break;
			case "lax":
				o += "; SameSite=Lax";
				break;
			case "strict":
				o += "; SameSite=Strict";
				break;
			case "none":
				o += "; SameSite=None";
				break;
			default: throw TypeError("option sameSite is invalid");
		}
		return r.partitioned && (o += "; Partitioned"), o;
	}
	function ju(e) {
		return Object.prototype.toString.call(e) === "[object Date]" || e instanceof Date;
	}
	function Mu(e, t) {
		let n = (e || "").split(";").filter((e) => typeof e == "string" && !!e.trim()), r = Nu(n.shift() || ""), i = r.name, a = r.value;
		try {
			a = t?.decode === !1 ? a : (t?.decode || decodeURIComponent)(a);
		} catch {}
		let o = {
			name: i,
			value: a
		};
		for (let e of n) {
			let t = e.split("="), n = (t.shift() || "").trimStart().toLowerCase(), r = t.join("=");
			switch (n) {
				case "expires":
					o.expires = new Date(r);
					break;
				case "max-age":
					o.maxAge = Number.parseInt(r, 10);
					break;
				case "secure":
					o.secure = !0;
					break;
				case "httponly":
					o.httpOnly = !0;
					break;
				case "samesite":
					o.sameSite = r;
					break;
				default: o[n] = r;
			}
		}
		return o;
	}
	function Nu(e) {
		let t = "", n = "", r = e.split("=");
		return r.length > 1 ? (t = r.shift(), n = r.join("=")) : n = e, {
			name: t,
			value: n
		};
	}
	var Pu = class extends Error {
		clientVersion;
		cause;
		constructor(e, t) {
			super(e), this.clientVersion = t.clientVersion, this.cause = t.cause;
		}
		get [Symbol.toStringTag]() {
			return this.name;
		}
	}, Fu = class extends Pu {
		isRetryable;
		constructor(e, t) {
			super(e, t), this.isRetryable = t.isRetryable ?? !0;
		}
	};
	function Iu(e, t) {
		return {
			...e,
			isRetryable: t
		};
	}
	var Lu = class extends Fu {
		name = "InvalidDatasourceError";
		code = "P6001";
		constructor(e, t) {
			super(e, Iu(t, !1));
		}
	};
	ot(Lu, "InvalidDatasourceError");
	function Ru(e) {
		let t = { clientVersion: e.clientVersion }, n;
		try {
			n = new URL(e.accelerateUrl);
		} catch (e) {
			let n = e.message;
			throw new Lu(`Error validating \`accelerateUrl\`, the URL cannot be parsed, reason: ${n}`, t);
		}
		let { protocol: r, searchParams: i } = n;
		if (r !== "prisma:" && r !== Ve) throw new Lu("Error validating `accelerateUrl`: the URL must start with the protocol `prisma://` or `prisma+postgres://`", t);
		let a = i.get("api_key");
		if (a === null || a.length < 1) throw new Lu("Error validating `accelerateUrl`: the URL must contain a valid API key", t);
		let o = Ue(n) ? "http:" : "https:";
		return process.env.TEST_CLIENT_ENGINE_REMOTE_EXECUTOR && n.searchParams.has("use_http") && (o = "http:"), {
			apiKey: a,
			url: new URL(n.href.replace(r, o))
		};
	}
	var zu = f(h()), Bu = class {
		apiKey;
		tracingHelper;
		logLevel;
		logQueries;
		engineHash;
		constructor({ apiKey: e, tracingHelper: t, logLevel: n, logQueries: r, engineHash: i }) {
			this.apiKey = e, this.tracingHelper = t, this.logLevel = n, this.logQueries = r, this.engineHash = i;
		}
		build({ traceparent: e, transactionId: t } = {}) {
			let n = {
				Accept: "application/json",
				Authorization: `Bearer ${this.apiKey}`,
				"Content-Type": "application/json",
				"Prisma-Engine-Hash": this.engineHash,
				"Prisma-Engine-Version": zu.enginesVersion
			};
			this.tracingHelper.isEnabled() && (n.traceparent = e ?? this.tracingHelper.getTraceParent()), t && (n["X-Transaction-Id"] = t);
			let r = this.#e();
			return r.length > 0 && (n["X-Capture-Telemetry"] = r.join(", ")), n;
		}
		#e() {
			let e = [];
			return this.tracingHelper.isEnabled() && e.push("tracing"), this.logLevel && e.push(this.logLevel), this.logQueries && e.push("query"), e;
		}
	};
	function Vu(e) {
		return e[0] * 1e3 + e[1] / 1e6;
	}
	function Hu(e) {
		return new Date(Vu(e));
	}
	var Uu = W("prisma:client:clientEngine:remoteExecutor"), Wu = class {
		#e;
		#t;
		#n;
		#r;
		#i;
		#a;
		constructor(e) {
			this.#e = e.clientVersion, this.#r = e.logEmitter, this.#i = e.tracingHelper, this.#a = e.sqlCommenters;
			let { url: t, apiKey: n } = Ru({
				clientVersion: e.clientVersion,
				accelerateUrl: e.accelerateUrl
			});
			this.#n = new Gu(t), this.#t = new Bu({
				apiKey: n,
				engineHash: e.clientVersion,
				logLevel: e.logLevel,
				logQueries: e.logQueries,
				tracingHelper: e.tracingHelper
			});
		}
		async getConnectionInfo() {
			return await this.#o({
				path: "/connection-info",
				method: "GET"
			});
		}
		async execute({ plan: e, placeholderValues: t, batchIndex: n, model: r, operation: i, transaction: a, customFetch: o, queryInfo: s }) {
			let c = s && this.#a?.length ? no(this.#a, { query: s }) : void 0;
			return (await this.#o({
				path: a ? `/transaction/${a.id}/query` : "/query",
				method: "POST",
				body: {
					model: r,
					operation: i,
					plan: e,
					params: t,
					comments: c && Object.keys(c).length > 0 ? c : void 0
				},
				batchRequestIdx: n,
				fetch: o
			})).data;
		}
		async startTransaction(e) {
			return {
				...await this.#o({
					path: "/transaction/start",
					method: "POST",
					body: e
				}),
				payload: void 0
			};
		}
		async commitTransaction(e) {
			await this.#o({
				path: `/transaction/${e.id}/commit`,
				method: "POST"
			});
		}
		async rollbackTransaction(e) {
			await this.#o({
				path: `/transaction/${e.id}/rollback`,
				method: "POST"
			});
		}
		disconnect() {
			return Promise.resolve();
		}
		apiKey() {
			return this.#t.apiKey;
		}
		async #o({ path: e, method: t, body: n, fetch: r = globalThis.fetch, batchRequestIdx: i }) {
			let a = await this.#n.request({
				method: t,
				path: e,
				headers: this.#t.build(),
				body: n,
				fetch: r
			});
			a.ok || await this.#s(a, i);
			let o = await a.json();
			return typeof o.extensions == "object" && o.extensions !== null && this.#c(o.extensions), o;
		}
		async #s(e, t) {
			let n = e.headers.get("Prisma-Error-Code"), r = await e.text(), i, a = r;
			try {
				i = JSON.parse(r);
			} catch {
				i = {};
			}
			typeof i.code == "string" && (n = i.code), typeof i.error == "string" ? a = i.error : typeof i.message == "string" ? a = i.message : typeof i.InvalidRequestError == "object" && i.InvalidRequestError !== null && typeof i.InvalidRequestError.reason == "string" && (a = i.InvalidRequestError.reason), a ||= `HTTP ${e.status}: ${e.statusText}`;
			let o = typeof i.meta == "object" && i.meta !== null ? i.meta : i;
			throw new Ou.PrismaClientKnownRequestError(a, {
				clientVersion: this.#e,
				code: n ?? "P6000",
				batchRequestIdx: t,
				meta: o
			});
		}
		#c(e) {
			let t = e.logs ?? [];
			if (e.spans) this.#i.dispatchEngineSpans(e.spans, t, (e) => this.#l(e));
			else for (let e of t) this.#l(e);
		}
		#l(e) {
			switch (e.level) {
				case "debug":
				case "trace":
					Uu(e);
					break;
				case "error":
				case "warn":
				case "info":
					this.#r.emit(e.level, {
						timestamp: Hu(e.timestamp),
						message: e.attributes.message ?? "",
						target: e.target ?? "RemoteExecutor"
					});
					break;
				case "query":
					this.#r.emit("query", {
						query: e.attributes.query ?? "",
						timestamp: Hu(e.timestamp),
						duration: e.attributes.duration_ms ?? 0,
						params: e.attributes.params ?? "",
						target: e.target ?? "RemoteExecutor"
					});
					break;
				default: throw Error(`Unexpected log level: ${e.level}`);
			}
		}
	}, Gu = class {
		#e;
		#t;
		#n;
		constructor(e) {
			this.#e = e, this.#t = /* @__PURE__ */ new Map();
		}
		async request({ method: e, path: t, headers: n, body: r, fetch: i }) {
			let a = new URL(t, this.#e), o = this.#r(a);
			o && (n.Cookie = o), this.#n && (n["Accelerate-Query-Engine-Jwt"] = this.#n);
			let s = await i(a.href, {
				method: e,
				body: r === void 0 ? void 0 : JSON.stringify(r),
				headers: n
			});
			return Uu(e, a, s.status, s.statusText), this.#n = s.headers.get("Accelerate-Query-Engine-Jwt") ?? void 0, this.#i(a, s), s;
		}
		#r(e) {
			let t = [], n = /* @__PURE__ */ new Date();
			for (let [r, i] of this.#t) {
				if (i.expires && i.expires < n) {
					this.#t.delete(r);
					continue;
				}
				let a = i.domain ?? e.hostname, o = i.path ?? "/";
				e.hostname.endsWith(a) && e.pathname.startsWith(o) && t.push(Au(i.name, i.value));
			}
			return t.length > 0 ? t.join("; ") : void 0;
		}
		#i(e, t) {
			let n = t.headers.getSetCookie?.() || [];
			if (n.length === 0) {
				let e = t.headers.get("Set-Cookie");
				e && n.push(e);
			}
			for (let t of n) {
				let n = Mu(t), r = n.domain ?? e.hostname, i = n.path ?? "/", a = `${r}:${i}:${n.name}`;
				this.#t.set(a, {
					name: n.name,
					value: n.value,
					domain: r,
					path: i,
					expires: n.expires
				});
			}
		}
	}, Ku = j(), qu = {}, Ju = { async loadQueryCompiler(e) {
		let { clientVersion: t, compilerWasm: n } = e;
		if (n === void 0) throw new Ku.PrismaClientInitializationError("WASM query compiler was unexpectedly `undefined`", t);
		let r;
		return e.activeProvider === void 0 || qu[e.activeProvider] === void 0 ? (r = (async () => {
			let e = await n.getRuntime(), r = await n.getQueryCompilerWasmModule();
			if (r == null) throw new Ku.PrismaClientInitializationError("The loaded wasm module was unexpectedly `undefined` or `null` once loaded", t);
			let i = { [n.importName]: e }, a = new WebAssembly.Instance(r, i), o = a.exports.__wbindgen_start;
			return e.__wbg_set_wasm(a.exports), o(), e.QueryCompiler;
		})(), e.activeProvider !== void 0 && (qu[e.activeProvider] = r)) : r = qu[e.activeProvider], await r;
	} }, Yu = "P2038", Xu = W("prisma:client:clientEngine"), Zu = globalThis;
	Zu.PRISMA_WASM_PANIC_REGISTRY = { set_message(e) {
		throw new pu.PrismaClientRustPanicError(e, mu);
	} };
	var Qu = class {
		name = "ClientEngine";
		#e;
		#t = { type: "disconnected" };
		#n;
		#r;
		#i;
		#a;
		config;
		datamodel;
		logEmitter;
		logQueries;
		logLevel;
		tracingHelper;
		#o;
		constructor(e, t) {
			if (e.accelerateUrl !== void 0) this.#r = {
				remote: !0,
				accelerateUrl: e.accelerateUrl
			};
			else if (e.adapter) this.#r = {
				remote: !1,
				driverAdapterFactory: e.adapter
			}, Xu("Using driver adapter: %O", e.adapter);
			else throw new pu.PrismaClientInitializationError("PrismaClient requires a driver adapter to connect to your database, but none was provided. Pass one to the PrismaClient constructor, e.g. `new PrismaClient({ adapter })`. Learn more: https://pris.ly/d/driver-adapters", e.clientVersion, Yu);
			this.#n = t ?? Ju, this.config = e, this.logQueries = e.logQueries ?? !1, this.logLevel = e.logLevel ?? "error", this.logEmitter = e.logEmitter, this.datamodel = e.inlineSchema, this.tracingHelper = e.tracingHelper, this.#i = e.queryPlanCacheMaxSize === 0 ? void 0 : new Du(e.queryPlanCacheMaxSize), this.#a = vl.deserialize(e.parameterizationSchema, (t) => {
				if (!Object.hasOwn(e.runtimeDataModel.enums, t)) return;
				let n = {};
				for (let r of e.runtimeDataModel.enums[t].values) n[r.name] = r.dbName ?? r.name;
				return n;
			}), e.enableDebugLogs && (this.logLevel = "debug"), this.logQueries && (this.#o = (e) => {
				this.logEmitter.emit("query", {
					...e,
					params: Sa(e.params),
					target: "ClientEngine"
				});
			});
		}
		async #s() {
			switch (this.#t.type) {
				case "disconnected": {
					let e = this.tracingHelper.runInChildSpan("connect", async () => {
						let e, t;
						try {
							e = await this.#c(), t = await this.#l(e);
						} catch (n) {
							throw this.#t = { type: "disconnected" }, t?.free(), await e?.disconnect(), n;
						}
						let n = {
							executor: e,
							queryCompiler: t
						};
						return this.#t = {
							type: "connected",
							engine: n
						}, n;
					});
					return this.#t = {
						type: "connecting",
						promise: e
					}, await e;
				}
				case "connecting": return await this.#t.promise;
				case "connected": return this.#t.engine;
				case "disconnecting": return await this.#t.promise, await this.#s();
			}
		}
		async #c() {
			return this.#r.remote ? new Wu({
				clientVersion: this.config.clientVersion,
				accelerateUrl: this.#r.accelerateUrl,
				logEmitter: this.logEmitter,
				logLevel: this.logLevel,
				logQueries: this.logQueries,
				tracingHelper: this.tracingHelper,
				sqlCommenters: this.config.sqlCommenters
			}) : await Eu.connect({
				driverAdapterFactory: this.#r.driverAdapterFactory,
				tracingHelper: this.tracingHelper,
				transactionOptions: {
					...this.config.transactionOptions,
					isolationLevel: this.#g(this.config.transactionOptions.isolationLevel)
				},
				onQuery: this.#o,
				provider: this.config.activeProvider,
				sqlCommenters: this.config.sqlCommenters
			});
		}
		async #l(e) {
			let t = this.#e;
			t === void 0 && (t = await this.#n.loadQueryCompiler(this.config), this.#e = t);
			let { provider: n, connectionInfo: r } = await e.getConnectionInfo();
			try {
				return this.#p(() => new t({
					datamodel: this.datamodel,
					provider: n,
					connectionInfo: r
				}), void 0, !1);
			} catch (e) {
				throw this.#u(e);
			}
		}
		#u(e) {
			if (e instanceof pu.PrismaClientRustPanicError) return e;
			try {
				let t = JSON.parse(e.message);
				return new pu.PrismaClientInitializationError(t.message, this.config.clientVersion, t.error_code);
			} catch {
				return e;
			}
		}
		#d(e, t) {
			if (e instanceof pu.PrismaClientInitializationError) return e;
			if (e.code === "GenericFailure" && e.message?.startsWith("PANIC:")) return new pu.PrismaClientRustPanicError($u(this, e.message, t), this.config.clientVersion);
			if (e instanceof Aa) return new pu.PrismaClientKnownRequestError(e.message, {
				code: e.code,
				meta: e.meta,
				clientVersion: this.config.clientVersion
			});
			try {
				let t = JSON.parse(e);
				return new pu.PrismaClientUnknownRequestError(`${t.message}
${t.backtrace}`, { clientVersion: this.config.clientVersion });
			} catch {
				return e;
			}
		}
		#f(e) {
			return e instanceof pu.PrismaClientRustPanicError ? e : typeof e.message == "string" && typeof e.code == "string" ? new pu.PrismaClientKnownRequestError(e.message, {
				code: e.code,
				meta: e.meta,
				clientVersion: this.config.clientVersion
			}) : typeof e.message == "string" ? new pu.PrismaClientUnknownRequestError(e.message, { clientVersion: this.config.clientVersion }) : e;
		}
		#p(e, t, n = !0) {
			let r = Zu.PRISMA_WASM_PANIC_REGISTRY.set_message, i;
			global.PRISMA_WASM_PANIC_REGISTRY.set_message = (e) => {
				i = e;
			};
			try {
				return e();
			} finally {
				if (global.PRISMA_WASM_PANIC_REGISTRY.set_message = r, i) throw this.#e = void 0, n && this.stop().catch((e) => Xu("failed to disconnect:", e)), new pu.PrismaClientRustPanicError($u(this, i, t), this.config.clientVersion);
			}
		}
		onBeforeExit() {
			throw Error("\"beforeExit\" hook is not applicable to the client engine, it is only relevant and implemented for the binary engine. Please add your event listener to the `process` object directly instead.");
		}
		async start() {
			await this.#s();
		}
		async stop() {
			switch (this.#t.type) {
				case "disconnected": return;
				case "connecting": return await this.#t.promise, await this.stop();
				case "connected": {
					let e = this.#t.engine, t = this.tracingHelper.runInChildSpan("disconnect", async () => {
						try {
							await e.executor.disconnect(), e.queryCompiler.free();
						} finally {
							this.#t = { type: "disconnected" };
						}
					});
					return this.#t = {
						type: "disconnecting",
						promise: t
					}, await t;
				}
				case "disconnecting": return await this.#t.promise;
			}
		}
		version() {
			return "unknown";
		}
		async transaction(e, t, n) {
			let r, { executor: i } = await this.#s();
			try {
				if (e === "start") {
					let e = n;
					r = await i.startTransaction({
						...e,
						isolationLevel: this.#g(e.isolationLevel)
					});
				} else if (e === "commit") {
					let e = n;
					await i.commitTransaction(e);
				} else if (e === "rollback") {
					let e = n;
					await i.rollbackTransaction(e);
				} else Re(e, "Invalid transaction action.");
			} catch (e) {
				throw this.#d(e);
			}
			return r ? {
				id: r.id,
				payload: void 0
			} : void 0;
		}
		async request(e, { interactiveTransaction: t, customDataProxyFetch: n }) {
			Xu("sending request");
			let { executor: r, queryCompiler: i } = await this.#s().catch((t) => {
				throw this.#d(t, JSON.stringify(e));
			}), a, o = {}, s = e.query;
			if (ed(e)) a = td(e);
			else {
				let { parameterizedQuery: t, placeholderValues: n } = Dl(e, this.#a), r = JSON.stringify(t);
				o = n, s = t.query;
				let c = e.action !== "createMany" && e.action !== "createManyAndReturn", l = c ? this.#i?.getSingle(r) : void 0;
				l ? (Xu("query plan cache hit"), a = l) : (Xu("query plan cache miss"), a = this.#m(t, r, i), c && this.#i?.setSingle(r, a));
			}
			try {
				Xu("query plan created", a);
				let i = await r.execute({
					plan: a,
					model: e.modelName,
					operation: e.action,
					placeholderValues: o,
					transaction: t,
					batchIndex: void 0,
					customFetch: n?.(globalThis.fetch),
					queryInfo: {
						type: "single",
						modelName: e.modelName,
						action: e.action,
						query: s
					}
				});
				return Xu("query plan executed"), { data: { [e.action]: i } };
			} catch (t) {
				throw this.#d(t, JSON.stringify(e));
			}
		}
		async requestBatch(e, { transaction: t, customDataProxyFetch: n }) {
			if (e.length === 0) return [];
			let r = e[0].action, i = e[0].modelName, a = bu(e, t), o = JSON.stringify(a), { executor: s, queryCompiler: c } = await this.#s().catch((e) => {
				throw this.#d(e, o);
			}), l = i === void 0, u, d = {}, f = e.map((e) => e.query);
			if (l) u = this.#h(e, o, c);
			else {
				let { parameterizedBatch: e, placeholderValues: t } = Ol(a, this.#a), n = JSON.stringify(e);
				d = t, f = e.batch.map((e) => e.query);
				let r = this.#i?.getBatch(n);
				if (r) Xu("batch query plan cache hit"), u = r;
				else {
					Xu("batch query plan cache miss");
					try {
						u = this.#h(e.batch, n, c), this.#i?.setBatch(n, u);
					} catch (e) {
						throw this.#f(e);
					}
				}
			}
			try {
				let a;
				switch (t?.kind === "itx" && (a = t.options), u.type) {
					case "multi": {
						if (t?.kind !== "itx") {
							let e = t?.options, n = {
								maxWait: e?.maxWait ?? this.config.transactionOptions.maxWait,
								timeout: e?.timeout ?? this.config.transactionOptions.timeout,
								isolationLevel: e?.isolationLevel ?? this.config.transactionOptions.isolationLevel
							};
							a = await this.transaction("start", {}, n);
						}
						let r = [], i = !1, o;
						for (let [c, l] of u.plans.entries()) try {
							let t = await s.execute({
								plan: l,
								placeholderValues: d,
								model: e[c].modelName,
								operation: e[c].action,
								batchIndex: c,
								transaction: a,
								customFetch: n?.(globalThis.fetch),
								queryInfo: {
									type: "single",
									modelName: e[c].modelName,
									action: e[c].action,
									query: f[c]
								}
							});
							r.push({ data: { [e[c].action]: t } });
						} catch (n) {
							if (o ??= t?.kind !== "batch" && e.every((e) => e.action === "findUnique" || e.action === "findUniqueOrThrow"), r.push(n), i = !0, !o) break;
						}
						return a !== void 0 && t?.kind !== "itx" && (i ? await this.transaction("rollback", {}, a) : await this.transaction("commit", {}, a)), r;
					}
					case "compacted":
						if (!e.every((e) => e.action === r && e.modelName === i)) {
							let t = e.map((e) => e.action).join(", "), n = e.map((e) => e.modelName).join(", ");
							throw Error(`Internal error: All queries in a compacted batch must have the same action and model name, but received actions: [${t}] and model names: [${n}]. This indicates a bug in the client. Please report this issue to the Prisma team with your query details.`);
						}
						if (i === void 0) throw Error("Internal error: A compacted batch cannot contain raw queries. This indicates a bug in the client. Please report this issue to the Prisma team with your query details.");
						return Ua(await s.execute({
							plan: u.plan,
							placeholderValues: d,
							model: i,
							operation: r,
							batchIndex: void 0,
							transaction: a,
							customFetch: n?.(globalThis.fetch),
							queryInfo: {
								type: "compacted",
								action: r,
								modelName: i,
								queries: f
							}
						}), u, d).map((e) => ({ data: { [r]: e } }));
				}
			} catch (e) {
				throw this.#d(e, o);
			}
		}
		async apiKey() {
			let { executor: e } = await this.#s();
			return e.apiKey();
		}
		#m(e, t, n) {
			try {
				return this.#p(() => this.#_({
					queries: [e],
					execute: () => n.compile(t)
				}));
			} catch (e) {
				throw this.#f(e);
			}
		}
		#h(e, t, n) {
			if (e.every(ed)) return {
				type: "multi",
				plans: e.map((e) => td(e))
			};
			try {
				return this.#p(() => this.#_({
					queries: e,
					execute: () => n.compileBatch(t)
				}));
			} catch (e) {
				throw this.#f(e);
			}
		}
		#g(e) {
			switch (e) {
				case void 0: return;
				case "ReadUncommitted": return "READ UNCOMMITTED";
				case "ReadCommitted": return "READ COMMITTED";
				case "RepeatableRead": return "REPEATABLE READ";
				case "Serializable": return "SERIALIZABLE";
				case "Snapshot": return "SNAPSHOT";
				default: throw new pu.PrismaClientKnownRequestError(`Inconsistent column data: Conversion failed: Invalid isolation level \`${e}\``, {
					code: "P2023",
					clientVersion: this.config.clientVersion,
					meta: { providedIsolationLevel: e }
				});
			}
		}
		#_({ queries: e, execute: t }) {
			return this.tracingHelper.runInChildSpan({
				name: "compile",
				attributes: {
					models: e.map((e) => e.modelName).filter((e) => e !== void 0),
					actions: e.map((e) => e.action)
				}
			}, t);
		}
	};
	function $u(e, t, n) {
		return Tu({
			binaryTarget: void 0,
			title: t,
			version: e.config.clientVersion,
			engineVersion: "unknown",
			database: e.config.activeProvider,
			query: n
		});
	}
	function ed(e) {
		return e.action === "queryRaw" || e.action === "executeRaw";
	}
	function td(e) {
		let t = e.query.arguments.query, { args: n, argTypes: r } = gu(e.query.arguments.parameters);
		return {
			type: e.action === "queryRaw" ? "query" : "execute",
			args: {
				type: "rawSql",
				sql: t,
				args: n,
				argTypes: r
			}
		};
	}
	function nd(e) {
		return new Qu(e);
	}
	var rd = (e) => ({ command: e }), id = j(), ad = (e) => e.strings.reduce((e, t, n) => `${e}@P${n}${t}`), od = j();
	function sd(e, t) {
		try {
			return cd(e, "fast", t);
		} catch (n) {
			if (n instanceof TypeError) return cd(e, "slow", t);
			throw n;
		}
	}
	function cd(e, t, n) {
		return JSON.stringify(e.map((e) => ld(e, t, n)));
	}
	function ld(e, t, n) {
		if (Array.isArray(e)) return e.map((e) => ld(e, t, n));
		if (typeof e == "bigint") return {
			prisma__type: "bigint",
			prisma__value: e.toString()
		};
		if (lt(e)) {
			if (!ut(e)) throw new od.PrismaClientValidationError("Provided Date object is invalid", { clientVersion: n });
			return {
				prisma__type: "date",
				prisma__value: e.toJSON()
			};
		}
		if (od.Decimal.isDecimal(e)) return {
			prisma__type: "decimal",
			prisma__value: e.toJSON()
		};
		if (Buffer.isBuffer(e)) return {
			prisma__type: "bytes",
			prisma__value: e.toString("base64")
		};
		if (ud(e)) return {
			prisma__type: "bytes",
			prisma__value: Buffer.from(e).toString("base64")
		};
		if (ArrayBuffer.isView(e)) {
			let { buffer: t, byteOffset: n, byteLength: r } = e;
			return {
				prisma__type: "bytes",
				prisma__value: Buffer.from(t, n, r).toString("base64")
			};
		}
		return typeof e == "object" && t === "slow" ? dd(e) : e;
	}
	function ud(e) {
		return e instanceof ArrayBuffer || e instanceof SharedArrayBuffer ? !0 : typeof e == "object" && e ? e[Symbol.toStringTag] === "ArrayBuffer" || e[Symbol.toStringTag] === "SharedArrayBuffer" : !1;
	}
	function dd(e) {
		if (typeof e != "object" || !e) return e;
		if (typeof e.toJSON == "function") return e.toJSON();
		if (Array.isArray(e)) return e.map(fd);
		let t = {};
		for (let n of Object.keys(e)) t[n] = fd(e[n]);
		return t;
	}
	function fd(e) {
		return typeof e == "bigint" ? e.toString() : dd(e);
	}
	var pd = /^(\s*alter\s)/i, md = W("prisma:client");
	function hd(e, t, n, r) {
		if ((e === "postgresql" || e === "cockroachdb") && n.length > 0 && pd.exec(t)) throw Error(`Running ALTER using ${r} is not supported
Using the example below you can still execute your query with Prisma, but please note that it is vulnerable to SQL injection attacks and requires you to take care of input sanitization.

Example:
  await prisma.$executeRawUnsafe(\`ALTER USER prisma WITH PASSWORD '\${password}'\`)

More Information: https://pris.ly/d/execute-raw
`);
	}
	var gd = ({ clientMethod: e, activeProvider: t, clientVersion: n }) => (r) => {
		let i = "", a;
		if (Mr(r)) i = r.sql, a = {
			values: sd(r.values, n),
			__prismaRawParameters__: !0
		};
		else if (Array.isArray(r)) {
			let [e, ...t] = r;
			i = e, a = {
				values: sd(t || [], n),
				__prismaRawParameters__: !0
			};
		} else switch (t) {
			case "sqlite":
			case "mysql":
				i = r.sql, a = {
					values: sd(r.values, n),
					__prismaRawParameters__: !0
				};
				break;
			case "cockroachdb":
			case "postgresql":
			case "postgres":
				i = r.text, a = {
					values: sd(r.values, n),
					__prismaRawParameters__: !0
				};
				break;
			case "sqlserver":
				i = ad(r), a = {
					values: sd(r.values, n),
					__prismaRawParameters__: !0
				};
				break;
			default: throw Error(`The ${t} provider does not support ${e}`);
		}
		return a?.values ? md(`prisma.${e}(${i}, ${a.values})`) : md(`prisma.${e}(${i})`), {
			query: i,
			parameters: a
		};
	}, _d = {
		requestArgsToMiddlewareArgs(e) {
			return [e.strings, ...e.values];
		},
		middlewareArgsToRequestArgs(e) {
			let [t, ...n] = e;
			return new id.Sql(t, n);
		}
	}, vd = {
		requestArgsToMiddlewareArgs(e) {
			return [e];
		},
		middlewareArgsToRequestArgs(e) {
			return e[0];
		}
	};
	function yd(e) {
		return function(t, n) {
			let r, i = (n = e) => {
				try {
					return n === void 0 || n?.kind === "itx" ? r ??= bd(t(n)) : bd(t(n));
				} catch (e) {
					return Promise.reject(e);
				}
			};
			return {
				get spec() {
					return n;
				},
				then(e, t) {
					return i().then(e, t);
				},
				catch(e) {
					return i().catch(e);
				},
				finally(e) {
					return i().finally(e);
				},
				requestTransaction(e) {
					let t = i(e);
					return t.requestTransaction ? t.requestTransaction(e) : t;
				},
				[Symbol.toStringTag]: "PrismaPromise"
			};
		};
	}
	function bd(e) {
		return typeof e.then == "function" ? e : Promise.resolve(e);
	}
	var xd = {
		name: "@prisma/instrumentation-contract",
		version: "7.10.1",
		description: "Shared types and utilities for Prisma instrumentation",
		main: "dist/index.js",
		module: "dist/index.mjs",
		types: "dist/index.d.ts",
		exports: { ".": {
			require: {
				types: "./dist/index.d.ts",
				default: "./dist/index.js"
			},
			import: {
				types: "./dist/index.d.mts",
				default: "./dist/index.mjs"
			}
		} },
		license: "Apache-2.0",
		homepage: "https://www.prisma.io",
		repository: {
			type: "git",
			url: "https://github.com/prisma/orm.git",
			directory: "packages/instrumentation-contract"
		},
		bugs: "https://github.com/prisma/prisma/issues",
		scripts: {
			dev: "DEV=true tsx helpers/build.ts",
			build: "tsx helpers/build.ts",
			prepublishOnly: "pnpm run build",
			test: "vitest run"
		},
		files: ["dist"],
		sideEffects: !1,
		devDependencies: { "@opentelemetry/api": "1.9.0" },
		peerDependencies: { "@opentelemetry/api": "^1.8" }
	}.version.split(".")[0], Sd = "PRISMA_INSTRUMENTATION", Cd = `V${xd}_PRISMA_INSTRUMENTATION`, wd = globalThis;
	function Td() {
		let e = wd[Cd];
		return e?.helper ? e.helper : wd[Sd]?.helper;
	}
	var Ed = {
		isEnabled() {
			return !1;
		},
		getTraceParent() {
			return "00-10-10-00";
		},
		dispatchEngineSpans(e, t, n) {
			for (let e of t) n(e);
		},
		getActiveContext() {},
		runInChildSpan(e, t) {
			return t();
		}
	}, Dd = class {
		isEnabled() {
			return this.getTracingHelper().isEnabled();
		}
		getTraceParent(e) {
			return this.getTracingHelper().getTraceParent(e);
		}
		dispatchEngineSpans(e, t, n) {
			return this.getTracingHelper().dispatchEngineSpans(e, t, n);
		}
		getActiveContext() {
			return this.getTracingHelper().getActiveContext();
		}
		runInChildSpan(e, t) {
			return this.getTracingHelper().runInChildSpan(e, t);
		}
		getTracingHelper() {
			return Td() ?? Ed;
		}
	};
	function Od() {
		return new Dd();
	}
	function kd(e, t = () => {}) {
		let n, r = new Promise((e) => n = e);
		return { then(i) {
			return --e === 0 && n(t()), i?.(r);
		} };
	}
	function Ad(e) {
		return typeof e == "string" ? e : e.reduce((e, t) => {
			let n = typeof t == "string" ? t : t.level;
			return n === "query" ? e : e && (t === "info" || e === "info") ? "info" : n;
		}, void 0);
	}
	var jd = j();
	function Md(e) {
		if (e.action !== "findUnique" && e.action !== "findUniqueOrThrow") return;
		let t = [];
		return e.modelName && t.push(e.modelName), e.query.arguments && t.push(Nd(e.query.arguments)), t.push(Nd(e.query.selection)), t.join("");
	}
	function Nd(e) {
		return `(${Object.keys(e).sort().map((t) => {
			let n = e[t];
			return typeof n == "object" && n ? `(${t} ${Nd(n)})` : t;
		}).join(" ")})`;
	}
	var Pd = {
		aggregate: !1,
		aggregateRaw: !1,
		createMany: !0,
		createManyAndReturn: !0,
		createOne: !0,
		deleteMany: !0,
		deleteOne: !0,
		executeRaw: !0,
		findFirst: !1,
		findFirstOrThrow: !1,
		findMany: !1,
		findRaw: !1,
		findUnique: !1,
		findUniqueOrThrow: !1,
		groupBy: !1,
		queryRaw: !1,
		runCommandRaw: !0,
		updateMany: !0,
		updateManyAndReturn: !0,
		updateOne: !0,
		upsertOne: !0
	};
	function Fd(e) {
		return Pd[e];
	}
	var Id = class {
		constructor(e) {
			this.options = e, this.batches = {};
		}
		batches;
		tickActive = !1;
		request(e) {
			let t = this.options.batchBy(e);
			return t ? (this.batches[t] || (this.batches[t] = [], this.tickActive || (this.tickActive = !0, process.nextTick(() => {
				this.dispatchBatches(), this.tickActive = !1;
			}))), new Promise((n, r) => {
				this.batches[t].push({
					request: e,
					resolve: n,
					reject: r
				});
			})) : this.options.singleLoader(e);
		}
		dispatchBatches() {
			for (let e in this.batches) {
				let t = this.batches[e];
				delete this.batches[e], t.length === 1 ? this.options.singleLoader(t[0].request).then((e) => {
					e instanceof Error ? t[0].reject(e) : t[0].resolve(e);
				}).catch((e) => {
					t[0].reject(e);
				}) : (t.sort((e, t) => this.options.batchOrder(e.request, t.request)), this.options.batchLoader(t.map((e) => e.request)).then((e) => {
					if (e instanceof Error) for (let n = 0; n < t.length; n++) t[n].reject(e);
					else for (let n = 0; n < t.length; n++) {
						let r = e[n];
						r instanceof Error ? t[n].reject(r) : t[n].resolve(r);
					}
				}).catch((e) => {
					for (let n = 0; n < t.length; n++) t[n].reject(e);
				}));
			}
		}
		get [Symbol.toStringTag]() {
			return "DataLoader";
		}
	}, Ld = j();
	function Rd(e, t) {
		if (t === null) return t;
		switch (e) {
			case "bigint": return BigInt(t);
			case "bytes": return new Uint8Array(Buffer.from(t, "base64"));
			case "decimal": return new Ld.Decimal(t);
			case "datetime":
			case "date": return new Date(t);
			case "time": return /* @__PURE__ */ new Date(`1970-01-01T${t}Z`);
			case "bigint-array": return t.map((e) => Rd("bigint", e));
			case "bytes-array": return t.map((e) => Rd("bytes", e));
			case "decimal-array": return t.map((e) => Rd("decimal", e));
			case "datetime-array": return t.map((e) => Rd("datetime", e));
			case "date-array": return t.map((e) => Rd("date", e));
			case "time-array": return t.map((e) => Rd("time", e));
			default: return t;
		}
	}
	function zd(e) {
		let t = [], n = Bd(e);
		for (let r = 0; r < e.rows.length; r++) {
			let i = e.rows[r], a = { ...n };
			for (let t = 0; t < i.length; t++) a[e.columns[t]] = Rd(e.types[t], i[t]);
			t.push(a);
		}
		return t;
	}
	function Bd(e) {
		let t = {};
		for (let n = 0; n < e.columns.length; n++) t[e.columns[n]] = null;
		return t;
	}
	function Vd(e, t) {
		let { schema: n, name: r } = Hd(t), i = Object.entries(e.models).filter(([e, t]) => (t.dbName ?? e) === r);
		if (i.length <= 1) return i[0]?.[0];
		if (n !== void 0) {
			let e = i.filter(([, e]) => e.schema === n);
			if (e.length === 1) return e[0][0];
		}
	}
	function Hd(e) {
		let t = e.lastIndexOf(".");
		return t === -1 ? {
			schema: void 0,
			name: e
		} : {
			schema: e.slice(0, t),
			name: e.slice(t + 1)
		};
	}
	var Ud = W("prisma:client:request_handler"), Wd = class {
		client;
		dataloader;
		logEmitter;
		constructor(e, t) {
			this.logEmitter = t, this.client = e, this.dataloader = new Id({
				batchLoader: ra(async ({ requests: e, customDataProxyFetch: t }) => {
					let { transaction: n, otelParentCtx: r } = e[0], i = e.map((e) => e.protocolQuery), a = this.client._tracingHelper.getTraceParent(r), o = e.some((e) => Fd(e.protocolQuery.action));
					return (await this.client._engine.requestBatch(i, {
						traceparent: a,
						transaction: Gd(n),
						containsWrite: o,
						customDataProxyFetch: t
					})).map((t, n) => {
						if (t instanceof Error) return t;
						try {
							return this.mapQueryEngineResult(e[n], t);
						} catch (e) {
							return e;
						}
					});
				}),
				singleLoader: async (e) => {
					let t = e.transaction?.kind === "itx" ? Kd(e.transaction) : void 0, n = await this.client._engine.request(e.protocolQuery, {
						traceparent: this.client._tracingHelper.getTraceParent(),
						interactiveTransaction: t,
						isWrite: Fd(e.protocolQuery.action),
						customDataProxyFetch: e.customDataProxyFetch
					});
					return this.mapQueryEngineResult(e, n);
				},
				batchBy: (e) => {
					if (e.transaction?.kind === "itx") {
						let t = Md(e.protocolQuery);
						return `itx-${e.transaction.id}${t ? `-${t}` : ""}`;
					}
					return e.transaction?.id ? `transaction-${e.transaction.id}` : Md(e.protocolQuery);
				},
				batchOrder(e, t) {
					return e.transaction?.kind === "batch" && t.transaction?.kind === "batch" ? e.transaction.index - t.transaction.index : 0;
				}
			});
		}
		async request(e) {
			try {
				return await this.dataloader.request(e);
			} catch (t) {
				let { clientMethod: n, callsite: r, transaction: i, args: a, modelName: o } = e;
				this.handleAndLogRequestError({
					error: t,
					clientMethod: n,
					callsite: r,
					transaction: i,
					args: a,
					modelName: o,
					globalOmit: e.globalOmit
				});
			}
		}
		mapQueryEngineResult({ dataPath: e, unpacker: t }, n) {
			let r = n?.data, i = this.unpack(r, e, t);
			return process.env.PRISMA_CLIENT_GET_TIME ? { data: i } : i;
		}
		handleAndLogRequestError(e) {
			try {
				this.handleRequestError(e);
			} catch (t) {
				throw this.logEmitter && this.logEmitter.emit("error", {
					message: t.message,
					target: e.clientMethod,
					timestamp: /* @__PURE__ */ new Date()
				}), t;
			}
		}
		handleRequestError({ error: e, clientMethod: t, callsite: n, transaction: r, args: i, modelName: a, globalOmit: o }) {
			if (Ud(e), qd(e, r)) throw e;
			e instanceof $.PrismaClientKnownRequestError && Jd(e) && Kn({
				args: i,
				errors: [Yd(e.meta)],
				callsite: n,
				errorFormat: this.client._errorFormat,
				originalMethod: t,
				clientVersion: this.client._clientVersion,
				globalOmit: o
			});
			let s = e.message;
			if (n && (s = It({
				callsite: n,
				originalMethod: t,
				isPanic: e.isPanic,
				showColors: this.client._errorFormat === "pretty",
				message: s
			})), s = this.sanitizeMessage(s), e.code) {
				let t = this.resolveErrorMeta(e.meta, e.code, a);
				throw new $.PrismaClientKnownRequestError(s, {
					code: e.code,
					clientVersion: this.client._clientVersion,
					meta: t,
					batchRequestIdx: e.batchRequestIdx
				});
			}
			throw e.isPanic ? new $.PrismaClientRustPanicError(s, this.client._clientVersion) : e instanceof $.PrismaClientUnknownRequestError ? new $.PrismaClientUnknownRequestError(s, {
				clientVersion: this.client._clientVersion,
				batchRequestIdx: e.batchRequestIdx
			}) : e instanceof $.PrismaClientInitializationError ? new $.PrismaClientInitializationError(s, this.client._clientVersion) : e instanceof $.PrismaClientRustPanicError ? new $.PrismaClientRustPanicError(s, this.client._clientVersion) : (e.clientVersion = this.client._clientVersion, e);
		}
		resolveErrorMeta(e, t, n) {
			if (t !== "P2002" || typeof e?.table != "string") return n ? {
				modelName: n,
				...e
			} : e;
			let r = { ...e };
			delete r.table;
			let i = Vd(this.client._runtimeDataModel, e.table) ?? (typeof r.modelName == "string" ? r.modelName : n);
			return i === void 0 ? r : {
				...r,
				modelName: i
			};
		}
		sanitizeMessage(e) {
			return this.client._errorFormat && this.client._errorFormat !== "pretty" ? et(e) : e;
		}
		unpack(e, t, n) {
			if (!e || (e.data && (e = e.data), !e)) return e;
			let r = Object.keys(e)[0], i = Object.values(e)[0], a = wi(i, Xd(t)), o = r === "queryRaw" ? zd(a) : Da(a);
			return n ? n(o) : o;
		}
		get [Symbol.toStringTag]() {
			return "RequestHandler";
		}
	};
	function Gd(e) {
		if (e) {
			if (e.kind === "batch") return {
				kind: "batch",
				options: {
					isolationLevel: e.isolationLevel,
					maxWait: e.maxWait,
					timeout: e.timeout
				}
			};
			if (e.kind === "itx") return {
				kind: "itx",
				options: Kd(e)
			};
			Re(e, "Unknown transaction kind");
		}
	}
	function Kd(e) {
		return {
			id: e.id,
			payload: e.payload
		};
	}
	function qd(e, t) {
		return (0, jd.hasBatchIndex)(e) && t?.kind === "batch" && e.batchRequestIdx !== t.index;
	}
	function Jd(e) {
		return e.code === "P2009" || e.code === "P2012";
	}
	function Yd(e) {
		if (e.kind === "Union") return {
			kind: "Union",
			errors: e.errors.map(Yd)
		};
		if (Array.isArray(e.selectionPath)) {
			let [, ...t] = e.selectionPath;
			return {
				...e,
				selectionPath: t
			};
		}
		return e;
	}
	function Xd(e) {
		let t = [];
		for (let n = 1; n < e.length; n += 2) t.push(e[n]);
		return t;
	}
	var Zd = mu, Qd = f(y()), Q = class extends Error {
		constructor(e) {
			super(e + "\nRead more at https://pris.ly/d/client-constructor"), this.name = "PrismaClientConstructorValidationError";
		}
		get [Symbol.toStringTag]() {
			return "PrismaClientConstructorValidationError";
		}
	};
	ot(Q, "PrismaClientConstructorValidationError");
	var $d = [
		"errorFormat",
		"adapter",
		"accelerateUrl",
		"log",
		"transactionOptions",
		"omit",
		"comments",
		"queryPlanCacheMaxSize",
		"__internal"
	], ef = [
		"pretty",
		"colorless",
		"minimal"
	], tf = [
		"info",
		"query",
		"warn",
		"error"
	], nf = {
		adapter: () => {},
		accelerateUrl: (e) => {
			if (e !== void 0) {
				if (typeof e != "string") throw new Q(`Invalid value ${JSON.stringify(e)} for "accelerateUrl" provided to PrismaClient constructor.`);
				if (e.trim().length === 0) throw new Q("\"accelerateUrl\" provided to PrismaClient constructor must be a non-empty string.");
			}
		},
		errorFormat: (e) => {
			if (e) {
				if (typeof e != "string") throw new Q(`Invalid value ${JSON.stringify(e)} for "errorFormat" provided to PrismaClient constructor.`);
				if (!ef.includes(e)) throw new Q(`Invalid errorFormat ${e} provided to PrismaClient constructor.${of(e, ef)}`);
			}
		},
		log: (e) => {
			if (!e) return;
			if (!Array.isArray(e)) throw new Q(`Invalid value ${JSON.stringify(e)} for "log" provided to PrismaClient constructor.`);
			function t(e) {
				if (typeof e == "string" && !tf.includes(e)) throw new Q(`Invalid log level "${e}" provided to PrismaClient constructor.${of(e, tf)}`);
			}
			for (let n of e) {
				t(n);
				let e = {
					level: t,
					emit: (e) => {
						let t = ["stdout", "event"];
						if (!t.includes(e)) {
							let n = of(e, t);
							throw new Q(`Invalid value ${JSON.stringify(e)} for "emit" in logLevel provided to PrismaClient constructor.${n}`);
						}
					}
				};
				if (n && typeof n == "object") for (let [t, r] of Object.entries(n)) if (e[t]) e[t](r);
				else throw new Q(`Invalid property ${t} for "log" provided to PrismaClient constructor`);
			}
		},
		transactionOptions: (e) => {
			if (!e) return;
			let t = e.maxWait;
			if (t != null && t <= 0) throw new Q(`Invalid value ${t} for maxWait in "transactionOptions" provided to PrismaClient constructor. maxWait needs to be greater than 0`);
			let n = e.timeout;
			if (n != null && n <= 0) throw new Q(`Invalid value ${n} for timeout in "transactionOptions" provided to PrismaClient constructor. timeout needs to be greater than 0`);
		},
		omit: (e, t) => {
			if (typeof e != "object") throw new Q("\"omit\" option is expected to be an object.");
			if (e === null) throw new Q("\"omit\" option can not be `null`");
			let n = [];
			for (let [r, i] of Object.entries(e)) {
				let e = cf(r, t.runtimeDataModel);
				if (!e) n.push({
					kind: "UnknownModel",
					modelKey: r
				});
				else for (let [t, a] of Object.entries(i)) {
					let i = e.fields.find((e) => e.name === t);
					i ? i.relationName ? n.push({
						kind: "RelationInOmit",
						modelKey: r,
						fieldName: t
					}) : typeof a != "boolean" && n.push({
						kind: "InvalidFieldValue",
						modelKey: r,
						fieldName: t
					}) : n.push({
						kind: "UnknownField",
						modelKey: r,
						fieldName: t
					});
				}
			}
			if (n.length > 0) throw new Q(uf(e, n));
		},
		queryPlanCacheMaxSize: (e) => {
			if (e !== void 0) {
				if (typeof e != "number") throw new Q(`Invalid value ${JSON.stringify(e)} for "queryPlanCacheMaxSize" provided to PrismaClient constructor. Expected a number.`);
				if (!Number.isInteger(e)) throw new Q(`Invalid value ${e} for "queryPlanCacheMaxSize" provided to PrismaClient constructor. Expected an integer.`);
				if (e < 0) throw new Q(`Invalid value ${e} for "queryPlanCacheMaxSize" provided to PrismaClient constructor. Cache size needs to be greater or equal to 0.`);
			}
		},
		comments: (e) => {
			if (e !== void 0) {
				if (!Array.isArray(e)) throw new Q(`Invalid value ${JSON.stringify(e)} for "comments" provided to PrismaClient constructor. Expected an array of SQL commenter plugins.`);
				for (let t = 0; t < e.length; t++) if (typeof e[t] != "function") throw new Q(`Invalid value at index ${t} for "comments" provided to PrismaClient constructor. Each plugin must be a function.`);
			}
		},
		__internal: (e) => {
			if (!e) return;
			let t = [
				"debug",
				"engine",
				"configOverride"
			];
			if (typeof e != "object") throw new Q(`Invalid value ${JSON.stringify(e)} for "__internal" to PrismaClient constructor`);
			for (let [n] of Object.entries(e)) if (!t.includes(n)) {
				let e = of(n, t);
				throw new Q(`Invalid property ${JSON.stringify(n)} for "__internal" provided to PrismaClient constructor.${e}`);
			}
		}
	};
	function rf(e) {
		let t = e.adapter !== void 0, n = e.accelerateUrl !== void 0;
		if (t && n) throw new Q("The \"adapter\" and \"accelerateUrl\" options are mutually exclusive. Please provide only one of them.");
		if (!t && !n) throw new Q("PrismaClient requires a driver adapter to connect to your database, but none was provided.\n\nPass a driver adapter to the PrismaClient constructor, for example:\n\n  import { PrismaPg } from '@prisma/adapter-pg'\n  import { PrismaClient } from './generated/prisma/client'\n\n  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })\n  const prisma = new PrismaClient({ adapter })\n\nLearn more about driver adapters: https://pris.ly/d/driver-adapters\n\nIf you use Prisma Accelerate instead of connecting to your database directly, pass `accelerateUrl` to the PrismaClient constructor instead of `adapter`.");
	}
	function af(e, t) {
		for (let [n, r] of Object.entries(e)) {
			if (!$d.includes(n)) throw new Q(`Unknown property ${n} provided to PrismaClient constructor.${of(n, $d)}`);
			nf[n](r, t);
		}
		rf(e);
	}
	function of(e, t) {
		if (t.length === 0 || typeof e != "string") return "";
		let n = sf(e, t);
		return n ? ` Did you mean "${n}"?` : "";
	}
	function sf(e, t) {
		if (t.length === 0) return null;
		let n = t.map((t) => ({
			value: t,
			distance: (0, Qd.default)(e, t)
		}));
		n.sort((e, t) => e.distance < t.distance ? -1 : 1);
		let r = n[0];
		return r.distance < 3 ? r.value : null;
	}
	function cf(e, t) {
		return lf(t.models, e) ?? lf(t.types, e);
	}
	function lf(e, t) {
		let n = Object.keys(e).find((e) => O(e) === t);
		if (n) return e[n];
	}
	function uf(e, t) {
		let n = Vn(e);
		for (let e of t) switch (e.kind) {
			case "UnknownModel":
				n.arguments.getField(e.modelKey)?.markAsError(), n.addErrorMessage(() => `Unknown model name: ${e.modelKey}.`);
				break;
			case "UnknownField":
				n.arguments.getDeepField([e.modelKey, e.fieldName])?.markAsError(), n.addErrorMessage(() => `Model "${e.modelKey}" does not have a field named "${e.fieldName}".`);
				break;
			case "RelationInOmit":
				n.arguments.getDeepField([e.modelKey, e.fieldName])?.markAsError(), n.addErrorMessage(() => "Relations are already excluded by default and can not be specified in \"omit\".");
				break;
			case "InvalidFieldValue": n.arguments.getDeepFieldValue([e.modelKey, e.fieldName])?.markAsError(), n.addErrorMessage(() => "Omit field option value must be a boolean.");
		}
		let { message: r, args: i } = Gn(n, "colorless");
		return `Error validating "omit" option:

${i}

${r}`;
	}
	var df = j();
	function ff(e) {
		return e.length === 0 ? Promise.resolve([]) : new Promise((t, n) => {
			let r = Array(e.length), i = null, a = !1, o = 0, s = () => {
				a || (o++, o === e.length && (a = !0, i ? n(i) : t(r)));
			}, c = (e) => {
				a || (a = !0, n(e));
			};
			for (let t = 0; t < e.length; t++) e[t].then((e) => {
				r[t] = e, s();
			}, (e) => {
				(0, df.hasBatchIndex)(e) ? e.batchRequestIdx === t ? c(e) : (i ||= e, s()) : c(e);
			});
		});
	}
	var pf = W("prisma:client");
	typeof globalThis == "object" && (globalThis.NODE_CLIENT = !0);
	var mf = {
		requestArgsToMiddlewareArgs: (e) => e,
		middlewareArgsToRequestArgs: (e) => e
	}, hf = Symbol.for("prisma.client.transaction.scope_context");
	function gf(e) {
		let t = e[hf];
		if (t === void 0) return { kind: "top-level" };
		if (_f(t)) return t;
		throw Error("Internal error: inconsistent transaction scope context.");
	}
	function _f(e) {
		if (typeof e != "object" || !e) return !1;
		let t = e;
		return t.kind === "nested" && typeof t.txId == "string" && typeof t.scopeId == "string" && vf(t.scopeState);
	}
	function vf(e) {
		return typeof e != "object" || !e ? !1 : Array.isArray(e.stack);
	}
	function yf() {
		return typeof globalThis.crypto?.randomUUID == "function" ? globalThis.crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
	}
	var bf = {
		id: 0,
		nextId() {
			return ++this.id;
		}
	};
	function xf(e) {
		class t {
			_originalClient = this;
			_runtimeDataModel;
			_requestHandler;
			_connectionPromise;
			_disconnectionPromise;
			_engineConfig;
			_accelerateEngineConfig;
			_clientVersion;
			_errorFormat;
			_tracingHelper;
			_previewFeatures;
			_activeProvider;
			_globalOmit;
			_extensions;
			_engine;
			_appliedParent;
			_createPrismaPromise = yd();
			constructor(t) {
				if (!t) throw new $.PrismaClientInitializationError("PrismaClient was instantiated without any options. A driver adapter is required to connect to your database.\n\nPass a driver adapter to the PrismaClient constructor, for example:\n\n  import { PrismaPg } from '@prisma/adapter-pg'\n  import { PrismaClient } from './generated/prisma/client'\n\n  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })\n  const prisma = new PrismaClient({ adapter })\n\nLearn more about driver adapters: https://pris.ly/d/driver-adapters\n\nIf you use Prisma Accelerate instead of connecting to your database directly, pass `accelerateUrl` to the PrismaClient constructor instead of `adapter`.", Zd);
				e = t.__internal?.configOverride?.(e) ?? e, af(t, e);
				let n = new Fr.EventEmitter().on("error", () => {});
				this._extensions = tr.empty(), this._previewFeatures = e.previewFeatures, this._clientVersion = e.clientVersion ?? Zd, this._activeProvider = e.activeProvider, this._globalOmit = t?.omit, this._tracingHelper = Od();
				let r;
				if (t.adapter) {
					r = t.adapter;
					let n = e.activeProvider === "postgresql" || e.activeProvider === "cockroachdb" ? "postgres" : e.activeProvider;
					if (r.provider !== n) throw new $.PrismaClientInitializationError(`The Driver Adapter \`${r.adapterName}\`, based on \`${r.provider}\`, is not compatible with the provider \`${n}\` specified in the Prisma schema.`, this._clientVersion);
				}
				try {
					let i = t ?? {}, a = (i.__internal ?? {}).debug === !0;
					if (a && W.enable("prisma:client"), this._errorFormat = i.errorFormat ? i.errorFormat : process.env.NODE_ENV === "production" ? "minimal" : (process.env.NO_COLOR, "colorless"), this._runtimeDataModel = e.runtimeDataModel, this._engineConfig = {
						enableDebugLogs: a,
						logLevel: i.log && Ad(i.log),
						logQueries: i.log && !!(typeof i.log == "string" ? i.log === "query" : i.log.find((e) => typeof e == "string" ? e === "query" : e.level === "query")),
						compilerWasm: e.compilerWasm,
						clientVersion: e.clientVersion,
						previewFeatures: this._previewFeatures,
						activeProvider: e.activeProvider,
						inlineSchema: e.inlineSchema,
						tracingHelper: this._tracingHelper,
						transactionOptions: {
							maxWait: i.transactionOptions?.maxWait ?? 2e3,
							timeout: i.transactionOptions?.timeout ?? 5e3,
							isolationLevel: i.transactionOptions?.isolationLevel
						},
						logEmitter: n,
						adapter: r,
						accelerateUrl: i.accelerateUrl,
						sqlCommenters: i.comments,
						parameterizationSchema: e.parameterizationSchema,
						runtimeDataModel: e.runtimeDataModel,
						queryPlanCacheMaxSize: t.queryPlanCacheMaxSize
					}, this._accelerateEngineConfig = Object.create(this._engineConfig), this._accelerateEngineConfig.accelerateUtils = { resolveDatasourceUrl: () => {
						if (i.accelerateUrl) return i.accelerateUrl;
						throw new $.PrismaClientInitializationError("`accelerateUrl` is required when using `@prisma/extension-accelerate`:\n\nnew PrismaClient({\n  accelerateUrl: \"prisma://...\",\n}).$extends(withAccelerate())\n", e.clientVersion);
					} }, pf("clientVersion", e.clientVersion), this._engine = nd(this._engineConfig), this._requestHandler = new Wd(this, n), i.log) for (let e of i.log) {
						let t = typeof e == "string" ? e : e.emit === "stdout" ? e.level : null;
						t && this.$on(t, (e) => {
							We.log(`${We.tags[t] ?? ""}`, e.message || e.query);
						});
					}
				} catch (e) {
					throw e.clientVersion = this._clientVersion, e;
				}
				return this._appliedParent = Ri(this);
			}
			get [Symbol.toStringTag]() {
				return "PrismaClient";
			}
			$on(e, t) {
				return e === "beforeExit" ? this._engine.onBeforeExit(t) : e && this._engineConfig.logEmitter.on(e, t), this;
			}
			$connect() {
				try {
					return this._engine.start();
				} catch (e) {
					throw e.clientVersion = this._clientVersion, e;
				}
			}
			async $disconnect() {
				try {
					await this._engine.stop();
				} catch (e) {
					throw e.clientVersion = this._clientVersion, e;
				} finally {
					Le();
				}
			}
			$executeRawInternal(e, t, n, r) {
				let i = this._activeProvider;
				return this._request({
					action: "executeRaw",
					args: n,
					transaction: e,
					clientMethod: t,
					argsMapper: gd({
						clientMethod: t,
						activeProvider: i,
						clientVersion: this._clientVersion
					}),
					callsite: li(this._errorFormat),
					dataPath: [],
					middlewareArgsMapper: r
				});
			}
			$executeRaw(e, ...t) {
				return this._createPrismaPromise((n) => {
					if (e.raw !== void 0 || e.sql !== void 0) {
						let [r, i] = Sf(e, t);
						return hd(this._activeProvider, r.text, r.values, Array.isArray(e) ? "prisma.$executeRaw`<SQL>`" : "prisma.$executeRaw(sql`<SQL>`)"), this.$executeRawInternal(n, "$executeRaw", r, i);
					}
					throw new $.PrismaClientValidationError("`$executeRaw` is a tag function, please use it like the following:\n```\nconst result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`\n```\n\nOr read our docs at https://www.prisma.io/docs/concepts/components/prisma-client/raw-database-access#executeraw\n", { clientVersion: this._clientVersion });
				});
			}
			$executeRawUnsafe(e, ...t) {
				return this._createPrismaPromise((n) => (hd(this._activeProvider, e, t, "prisma.$executeRawUnsafe(<SQL>, [...values])"), this.$executeRawInternal(n, "$executeRawUnsafe", [e, ...t])));
			}
			$runCommandRaw(t) {
				if (e.activeProvider !== "mongodb") throw new $.PrismaClientValidationError(`The ${e.activeProvider} provider does not support $runCommandRaw. Use the mongodb provider.`, { clientVersion: this._clientVersion });
				return this._createPrismaPromise((e) => this._request({
					args: t,
					clientMethod: "$runCommandRaw",
					dataPath: [],
					action: "runCommandRaw",
					argsMapper: rd,
					callsite: li(this._errorFormat),
					transaction: e
				}));
			}
			async $queryRawInternal(e, t, n, r) {
				let i = this._activeProvider;
				return this._request({
					action: "queryRaw",
					args: n,
					transaction: e,
					clientMethod: t,
					argsMapper: gd({
						clientMethod: t,
						activeProvider: i,
						clientVersion: this._clientVersion
					}),
					callsite: li(this._errorFormat),
					dataPath: [],
					middlewareArgsMapper: r
				});
			}
			$queryRaw(e, ...t) {
				return this._createPrismaPromise((n) => {
					if (e.raw !== void 0 || e.sql !== void 0) return this.$queryRawInternal(n, "$queryRaw", ...Sf(e, t));
					throw new $.PrismaClientValidationError("`$queryRaw` is a tag function, please use it like the following:\n```\nconst result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`\n```\n\nOr read our docs at https://www.prisma.io/docs/concepts/components/prisma-client/raw-database-access#queryraw\n", { clientVersion: this._clientVersion });
				});
			}
			$queryRawTyped(e) {
				return this._createPrismaPromise((t) => {
					if (!this._hasPreviewFlag("typedSql")) throw new $.PrismaClientValidationError("`typedSql` preview feature must be enabled in order to access $queryRawTyped API", { clientVersion: this._clientVersion });
					return this.$queryRawInternal(t, "$queryRawTyped", e);
				});
			}
			$queryRawUnsafe(e, ...t) {
				return this._createPrismaPromise((n) => this.$queryRawInternal(n, "$queryRawUnsafe", [e, ...t]));
			}
			_transactionWithArray({ promises: e, options: t }) {
				let n = bf.nextId(), r = kd(e.length);
				return ff(e.map((e, i) => {
					if (e?.[Symbol.toStringTag] !== "PrismaPromise") throw Error("All elements of the array need to be Prisma Client promises. Hint: Please make sure you are not awaiting the Prisma client calls you intended to pass in the $transaction function.");
					let a = t?.isolationLevel ?? this._engineConfig.transactionOptions.isolationLevel, o = {
						kind: "batch",
						id: n,
						index: i,
						isolationLevel: a,
						maxWait: t?.maxWait ?? this._engineConfig.transactionOptions.maxWait,
						timeout: t?.timeout ?? this._engineConfig.transactionOptions.timeout,
						lock: r
					};
					return e.requestTransaction?.(o) ?? e;
				}));
			}
			async _transactionWithCallback({ callback: e, options: t = {} }) {
				let n = gf(this), r = n.kind === "nested", i = r ? n.scopeState : { stack: [] }, a = i.stack, o = yf();
				if (r && a.at(-1) !== n.scopeId) throw Error("Concurrent nested transactions are not supported");
				a.push(o);
				let s = { traceparent: this._tracingHelper.getTraceParent() }, c = {
					maxWait: t?.maxWait ?? this._engineConfig.transactionOptions.maxWait,
					timeout: t?.timeout ?? this._engineConfig.transactionOptions.timeout,
					isolationLevel: t?.isolationLevel ?? this._engineConfig.transactionOptions.isolationLevel,
					newTxId: r ? n.txId : void 0
				}, l;
				try {
					l = await this._engine.transaction("start", s, c);
				} catch (e) {
					throw a.at(-1) === o && a.pop(), e;
				}
				let u;
				try {
					let t = {
						kind: "itx",
						...l
					};
					if (u = await e(this._createItxClient(t, o, i)), r) {
						if (a.at(-1) !== o) throw Error("Nested transactions must be closed in reverse order of creation.");
					} else if (a.length !== 1) throw Error("Cannot close transaction while a nested transaction is still active.");
					await this._engine.transaction("commit", s, l);
				} catch (e) {
					let t = a.at(-1) === o ? 1 : Math.max(1, a.length);
					for (let e = 0; e < t; e++) await this._engine.transaction("rollback", s, l).catch((n) => {
						pf("rollback attempt %d/%d failed: %O", e + 1, t, n);
					});
					throw e;
				} finally {
					a.at(-1) === o ? a.pop() : a.length = 0;
				}
				return u;
			}
			_createItxClient(e, t, n) {
				let r = {
					kind: "nested",
					txId: e.id,
					scopeId: t,
					scopeState: n
				};
				return Hr(Ri(Hr(Vi(this), [
					Lr("_appliedParent", () => this._appliedParent._createItxClient(e, t, n)),
					Lr("_createPrismaPromise", () => yd(e)),
					Lr(hf, () => r)
				])), [Gr(Xi)]);
			}
			$transaction(t, n) {
				let r;
				return r = typeof t == "function" ? this._engineConfig.adapter?.adapterName === "@prisma/adapter-d1" ? () => {
					throw Error("Cloudflare D1 does not support interactive transactions. We recommend you to refactor your queries with that limitation in mind, and use batch transactions with `prisma.$transactions([])` where applicable.");
				} : e.activeProvider === "mongodb" && gf(this).kind === "nested" ? () => {
					throw new $.PrismaClientValidationError(`The ${e.activeProvider} provider does not support nested transactions`, { clientVersion: this._clientVersion });
				} : () => this._transactionWithCallback({
					callback: t,
					options: n
				}) : () => this._transactionWithArray({
					promises: t,
					options: n
				}), this._tracingHelper.runInChildSpan({
					name: "transaction",
					attributes: { method: "$transaction" }
				}, r);
			}
			_request(e) {
				e.otelParentCtx = this._tracingHelper.getActiveContext();
				let t = e.middlewareArgsMapper ?? mf, n = {
					args: t.requestArgsToMiddlewareArgs(e.args),
					dataPath: e.dataPath,
					runInTransaction: !!e.transaction,
					action: e.action,
					model: e.model
				}, r = { operation: {
					name: "operation",
					attributes: {
						method: n.action,
						model: n.model,
						name: n.model ? `${n.model}.${n.action}` : n.action
					}
				} }, i = async (n) => {
					let { runInTransaction: r, args: i, ...a } = n, o = {
						...e,
						...a
					};
					i && (o.args = t.middlewareArgsToRequestArgs(i)), e.transaction !== void 0 && r === !1 && delete o.transaction;
					let s = await na(this, o);
					if (!o.model) return s;
					let c = sa({
						dataPath: o.dataPath,
						modelName: o.model,
						args: o.args,
						runtimeDataModel: this._runtimeDataModel
					});
					return Ji({
						result: s,
						modelName: c.modelName,
						args: c.args,
						extensions: this._extensions,
						runtimeDataModel: this._runtimeDataModel,
						globalOmit: this._globalOmit
					});
				};
				return this._tracingHelper.runInChildSpan(r.operation, () => new Pr.AsyncResource("prisma-client-request").runInAsyncScope(() => i(n)));
			}
			async _executeRequest({ args: e, clientMethod: t, dataPath: n, callsite: r, action: i, model: a, argsMapper: o, transaction: s, unpacker: c, otelParentCtx: l, customDataProxyFetch: u }) {
				try {
					e = o ? o(e) : e;
					let d = this._tracingHelper.runInChildSpan({ name: "serialize" }, () => dr({
						modelName: a,
						runtimeDataModel: this._runtimeDataModel,
						action: i,
						args: e,
						clientMethod: t,
						callsite: r,
						extensions: this._extensions,
						errorFormat: this._errorFormat,
						clientVersion: this._clientVersion,
						previewFeatures: this._previewFeatures,
						globalOmit: this._globalOmit
					}));
					return W.enabled("prisma:client") && (pf("Prisma Client call:"), pf(`prisma.${t}(${Kr(e)})`), pf("Generated request:"), pf(JSON.stringify(d, null, 2) + "\n")), s?.kind === "batch" && await s.lock, this._requestHandler.request({
						protocolQuery: d,
						modelName: a,
						action: i,
						clientMethod: t,
						dataPath: n,
						callsite: r,
						args: e,
						extensions: this._extensions,
						transaction: s,
						unpacker: c,
						otelParentCtx: l,
						otelChildCtx: this._tracingHelper.getActiveContext(),
						globalOmit: this._globalOmit,
						customDataProxyFetch: u
					});
				} catch (e) {
					throw e.clientVersion = this._clientVersion, e;
				}
			}
			_hasPreviewFlag(e) {
				return !!this._engineConfig.previewFeatures?.includes(e);
			}
			$extends = Hi;
		}
		return t;
	}
	function Sf(e, t) {
		return Cf(e) ? [new Nr.Sql(e, t), _d] : [e, vd];
	}
	function Cf(e) {
		return Array.isArray(e) && Array.isArray(e.raw);
	}
	var wf = /* @__PURE__ */ new Set([
		"toJSON",
		"$$typeof",
		"asymmetricMatch",
		Symbol.iterator,
		Symbol.toStringTag,
		Symbol.isConcatSpreadable,
		Symbol.toPrimitive
	]);
	function Tf(e) {
		return new Proxy(e, { get(e, t) {
			if (t in e) return e[t];
			if (!wf.has(t)) throw TypeError(`Invalid enum value: ${String(t)}`);
		} });
	}
	var Ef = () => globalThis.process?.release?.name === "node", Df = () => !!globalThis.Bun || !!globalThis.process?.versions?.bun, Of = () => !!globalThis.Deno, kf = () => typeof globalThis.Netlify == "object", Af = () => typeof globalThis.EdgeRuntime == "object", jf = () => globalThis.navigator?.userAgent === "Cloudflare-Workers";
	function Mf() {
		return [
			[kf, "netlify"],
			[Af, "edge-light"],
			[jf, "workerd"],
			[Of, "deno"],
			[Df, "bun"],
			[Ef, "node"]
		].flatMap((e) => e[0]() ? [e[1]] : []).at(0) ?? "";
	}
	var Nf = {
		node: "Node.js",
		workerd: "Cloudflare Workers",
		deno: "Deno and Deno Deploy",
		netlify: "Netlify Edge Functions",
		"edge-light": "Edge Runtime (Vercel Edge Functions, Vercel Edge Middleware, Next.js (Pages Router) Edge API Routes, Next.js (App Router) Edge Route Handlers or Next.js Middleware)"
	};
	function Pf() {
		let e = Mf();
		return {
			id: e,
			prettyName: Nf[e] || e,
			isEdge: [
				"workerd",
				"deno",
				"netlify",
				"edge-light"
			].includes(e)
		};
	}
	var $ = j(), Ff = j(), If = j(), Lf = j();
	0 && (t.exports = {
		AnyNull,
		DMMF,
		DbNull,
		Debug,
		Decimal,
		Extensions,
		JsonNull,
		NullTypes,
		ObjectEnumValue,
		PrismaClientInitializationError,
		PrismaClientKnownRequestError,
		PrismaClientRustPanicError,
		PrismaClientUnknownRequestError,
		PrismaClientValidationError,
		Public,
		Sql,
		createParam,
		defineDmmfProperty,
		deserializeJsonObject,
		deserializeRawResult,
		dmmfToRuntimeDataModel,
		empty,
		getPrismaClient,
		getRuntime,
		isAnyNull,
		isDbNull,
		isJsonNull,
		isObjectEnumValue,
		join,
		makeStrictEnum,
		makeTypedQueryFactory,
		raw,
		serializeJsonQuery,
		skip,
		sqltag,
		warnOnce
	});
})))(), 1), se = {
	previewFeatures: [],
	clientVersion: "7.10.1",
	engineVersion: "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8",
	activeProvider: "sqlite",
	inlineSchema: "generator client {\n  provider = \"prisma-client\"\n  output   = \"../generated/prisma\"\n}\n\ndatasource db {\n  provider = \"sqlite\"\n}\n\nmodel Customer {\n  id        String   @id\n  name      String\n  phone     String\n  email     String?\n  dob       String?\n  gender    String?\n  address   String?\n  notes     String?\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  eyeExaminations    EyeExamination[]\n  prescriptions      Prescription[]\n  orders             SpectacleOrder[]\n  bills              Bill[]\n  appointments       Appointment[]\n  registerReferences CustomerRegisterReference[]\n\n  @@index([name])\n  @@index([phone])\n}\n\nmodel CustomerRegisterReference {\n  id            String   @id\n  customerId    String\n  financialYear String\n  serialNo      Int\n  orderDate     DateTime\n  createdAt     DateTime @default(now())\n\n  customer Customer @relation(fields: [customerId], references: [id], onDelete: Cascade)\n\n  @@unique([financialYear, serialNo])\n  @@index([customerId])\n  @@index([orderDate])\n}\n\nmodel EyeExamination {\n  id         String @id\n  customerId String\n\n  examinationDate DateTime @default(now())\n  examinedBy      String?\n  chiefComplaints String?\n\n  // Visual acuity - Right Eye (OD)\n  unaidedVisionRight   String?\n  correctedVisionRight String?\n  pinholeVisionRight   String?\n  finalVisionRight     String?\n\n  // Visual acuity - Left Eye (OS)\n  unaidedVisionLeft   String?\n  correctedVisionLeft String?\n  pinholeVisionLeft   String?\n  finalVisionLeft     String?\n\n  // Refraction - Right Eye (OD)\n  sphRight  Float?\n  cylRight  Float?\n  axisRight Int?\n  addRight  Float?\n\n  // Refraction - Left Eye (OS)\n  sphLeft  Float?\n  cylLeft  Float?\n  axisLeft Int?\n  addLeft  Float?\n\n  // Additional measurements\n  pdDistance      Float?\n  pdNear          Float?\n  iopRight        Float?\n  iopLeft         Float?\n  nearVisionRight String?\n  nearVisionLeft  String?\n\n  // Clinical notes\n  examinationFindings String?\n  recommendations     String?\n  followUpDate        DateTime?\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  customer      Customer       @relation(fields: [customerId], references: [id], onDelete: Restrict)\n  prescriptions Prescription[]\n\n  @@index([customerId])\n  @@index([examinationDate])\n}\n\nmodel Prescription {\n  id         String @id\n  customerId String\n\n  // IN_HOUSE or EXTERNAL\n  source String\n\n  examinationId String?\n\n  doctorName String?\n  clinicName String?\n\n  prescriptionDate DateTime  @default(now())\n  expiryDate       DateTime?\n\n  // Right Eye (OD)\n  sphRight  Float?\n  cylRight  Float?\n  axisRight Int?\n  addRight  Float?\n\n  // Left Eye (OS)\n  sphLeft  Float?\n  cylLeft  Float?\n  axisLeft Int?\n  addLeft  Float?\n\n  pdDistance Float?\n  pdNear     Float?\n\n  notes String?\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  customer    Customer        @relation(fields: [customerId], references: [id], onDelete: Restrict)\n  examination EyeExamination? @relation(fields: [examinationId], references: [id], onDelete: SetNull)\n  orderItems  OrderItem[]\n\n  @@index([customerId])\n  @@index([examinationId])\n  @@index([prescriptionDate])\n}\n\nmodel SpectacleOrder {\n  id          String @id\n  orderNumber String @unique\n  customerId  String\n\n  orderDate            DateTime  @default(now())\n  expectedDeliveryDate DateTime?\n\n  status String @default(\"Pending\")\n\n  subtotal      Float @default(0)\n  discount      Float @default(0)\n  taxAmount     Float @default(0)\n  totalAmount   Float @default(0)\n  advanceAmount Float @default(0)\n\n  notes String?\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  customer       Customer        @relation(fields: [customerId], references: [id], onDelete: Restrict)\n  items          OrderItem[]\n  billLink       BillOrder?\n  laboratoryJobs LaboratoryJob[]\n  lensPurchases  LensPurchase[]\n\n  payments Payment[] // ADD THIS\n\n  @@index([customerId])\n  @@index([orderDate])\n  @@index([status])\n}\n\nmodel OrderItem {\n  id             String  @id\n  orderId        String\n  prescriptionId String?\n\n  // Frame details (existing fields retained)\n  frameBrand String?\n  frameModel String?\n  frameColor String?\n  frameSize  String?\n\n  // Inventory relationship\n  frameVariantId String?\n\n  // Lens details\n  lensBrand   String?\n  lensType    String?\n  lensIndex   String?\n  lensCoating String?\n\n  quantity Int @default(1)\n\n  // Separate price snapshots for this order\n  frameUnitPrice Float @default(0)\n  lensUnitPrice  Float @default(0)\n\n  // Calculated totals\n  frameTotal Float @default(0)\n  lensTotal  Float @default(0)\n\n  // Item-level discount and final amount\n  discount   Float @default(0)\n  totalPrice Float @default(0)\n\n  // Legacy field retained for existing records\n  unitPrice Float @default(0)\n\n  // Right Eye (OD)\n  sphRight  Float?\n  cylRight  Float?\n  axisRight Int?\n  addRight  Float?\n\n  // Left Eye (OS)\n  sphLeft  Float?\n  cylLeft  Float?\n  axisLeft Int?\n  addLeft  Float?\n\n  pdDistance Float?\n  pdNear     Float?\n\n  notes String?\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  laboratoryJobs LaboratoryJob[]\n  lensPurchases  LensPurchase[]\n\n  order        SpectacleOrder @relation(fields: [orderId], references: [id], onDelete: Cascade)\n  prescription Prescription?  @relation(fields: [prescriptionId], references: [id], onDelete: SetNull)\n  frameVariant FrameVariant?  @relation(fields: [frameVariantId], references: [id], onDelete: SetNull)\n\n  @@index([orderId])\n  @@index([prescriptionId])\n  @@index([frameVariantId])\n}\n\nmodel Frame {\n  id        String   @id\n  brand     String\n  frameType String   @default(\"SD\")\n  isActive  Boolean  @default(true)\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  variants  FrameVariant[]\n  purchases FramePurchase[]\n\n  @@index([brand])\n  @@index([frameType])\n}\n\nmodel FrameVariant {\n  id      String @id\n  frameId String\n  model   String\n\n  color String\n  size  String\n\n  purchasePrice Float @default(0)\n  sellingPrice  Float @default(0)\n\n  physicalQuantity Int @default(0)\n  reservedQuantity Int @default(0)\n  reorderLevel     Int @default(2)\n\n  isActive  Boolean  @default(true)\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  frame Frame @relation(fields: [frameId], references: [id], onDelete: Restrict)\n\n  movements  FrameStockMovement[]\n  orderItems OrderItem[]\n  purchases  FramePurchase[]\n\n  @@unique([frameId, model, color, size])\n  @@index([frameId])\n  @@index([model])\n  @@index([color])\n  @@index([size])\n}\n\nmodel FrameSupplier {\n  id            String  @id\n  name          String\n  contactPerson String?\n  phone         String?\n  email         String?\n  address       String?\n  gstin         String?\n  notes         String?\n  isActive      Boolean @default(true)\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  purchases FramePurchase[]\n\n  @@index([name])\n  @@index([isActive])\n}\n\nmodel FramePurchase {\n  id String @id\n\n  purchaseNumber String @unique\n\n  frameId        String\n  frameVariantId String\n  supplierId     String\n\n  purchaseDate  DateTime @default(now())\n  invoiceNumber String?\n\n  quantity  Int\n  unitCost  Float @default(0)\n  totalCost Float @default(0)\n\n  notes String?\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  frame        Frame         @relation(fields: [frameId], references: [id], onDelete: Restrict)\n  frameVariant FrameVariant  @relation(fields: [frameVariantId], references: [id], onDelete: Restrict)\n  supplier     FrameSupplier @relation(fields: [supplierId], references: [id], onDelete: Restrict)\n\n  @@index([frameId])\n  @@index([frameVariantId])\n  @@index([supplierId])\n  @@index([purchaseDate])\n}\n\nmodel FrameStockMovement {\n  id             String @id\n  frameVariantId String\n\n  movementType String\n  quantity     Int\n  note         String?\n  referenceId  String?\n\n  createdAt DateTime @default(now())\n\n  frameVariant FrameVariant @relation(fields: [frameVariantId], references: [id], onDelete: Restrict)\n\n  @@index([frameVariantId])\n  @@index([movementType])\n  @@index([createdAt])\n}\n\nmodel Bill {\n  id         String @id\n  billNumber String @unique\n  customerId String\n\n  billDate DateTime  @default(now())\n  dueDate  DateTime?\n\n  // Financial summary\n  subtotal           Float @default(0)\n  orderDiscount      Float @default(0)\n  additionalDiscount Float @default(0)\n  gstRate            Float @default(0)\n  gstAmount          Float @default(0)\n  totalAmount        Float @default(0)\n\n  // Draft, Issued, Cancelled\n  status String @default(\"Draft\")\n\n  notes String?\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  customer Customer    @relation(fields: [customerId], references: [id], onDelete: Restrict)\n  orders   BillOrder[]\n  payments Payment[]\n\n  @@index([customerId])\n  @@index([billDate])\n  @@index([status])\n}\n\nmodel BillOrder {\n  id      String @id\n  billId  String\n  orderId String @unique\n\n  // Financial snapshots at the time of billing\n  orderNumberSnapshot String\n  orderSubtotal       Float  @default(0)\n  orderDiscount       Float  @default(0)\n  orderTaxAmount      Float  @default(0)\n  orderTotalAmount    Float  @default(0)\n\n  createdAt DateTime @default(now())\n\n  bill  Bill           @relation(fields: [billId], references: [id], onDelete: Cascade)\n  order SpectacleOrder @relation(fields: [orderId], references: [id], onDelete: Restrict)\n\n  @@index([billId])\n}\n\nmodel Payment {\n  id String @id\n\n  // A payment can initially belong to an order.\n  // When the order is billed, it can also be linked to a bill.\n  billId  String?\n  orderId String?\n\n  amount Float\n\n  // Cash, UPI, Card, Bank Transfer, Other, Not specified\n  paymentMethod String\n\n  paymentDate DateTime @default(now())\n\n  transactionReference String?\n  notes                String?\n\n  createdAt DateTime @default(now())\n\n  bill  Bill?           @relation(fields: [billId], references: [id], onDelete: Restrict)\n  order SpectacleOrder? @relation(fields: [orderId], references: [id], onDelete: Restrict)\n\n  @@index([billId])\n  @@index([orderId])\n  @@index([paymentDate])\n}\n\nmodel ShopProfile {\n  id        String  @id\n  shopName  String\n  address   String?\n  mobile1   String?\n  mobile2   String?\n  whatsapp1 String?\n  whatsapp2 String?\n  email     String?\n  gstin     String?\n  logoPath  String?\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n}\n\nmodel Appointment {\n  id                String @id\n  appointmentNumber String @unique\n\n  customerId String\n\n  appointmentDate DateTime\n  endDate         DateTime\n\n  // Eye Examination, Follow-up, Spectacle Collection, etc.\n  appointmentType String\n\n  // Scheduled, Confirmed, Completed, Cancelled, No Show\n  status String @default(\"Scheduled\")\n\n  reason String?\n  notes  String?\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  customer Customer @relation(fields: [customerId], references: [id], onDelete: Restrict)\n\n  @@index([customerId])\n  @@index([appointmentDate])\n  @@index([status])\n  @@index([appointmentType])\n}\n\nmodel Laboratory {\n  id            String  @id\n  name          String\n  contactPerson String?\n  phone         String?\n  email         String?\n  address       String?\n  notes         String?\n  isActive      Boolean @default(true)\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  jobs LaboratoryJob[]\n\n  @@index([name])\n  @@index([isActive])\n}\n\nmodel LaboratoryJob {\n  id        String @id\n  jobNumber String @unique\n\n  orderId      String\n  orderItemId  String?\n  laboratoryId String\n\n  sentDate           DateTime?\n  expectedReturnDate DateTime?\n  receivedDate       DateTime?\n\n  // Pending, Sent to Lab, In Progress, Received,\n  // Quality Check, Completed, Cancelled\n  status String @default(\"Pending\")\n\n  labCharges        Float   @default(0)\n  notes             String?\n  qualityCheckNotes String?\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  order      SpectacleOrder @relation(fields: [orderId], references: [id], onDelete: Restrict)\n  orderItem  OrderItem?     @relation(fields: [orderItemId], references: [id], onDelete: SetNull)\n  laboratory Laboratory     @relation(fields: [laboratoryId], references: [id], onDelete: Restrict)\n\n  history LaboratoryJobHistory[]\n\n  @@index([orderId])\n  @@index([orderItemId])\n  @@index([laboratoryId])\n  @@index([status])\n  @@index([sentDate])\n  @@index([expectedReturnDate])\n}\n\nmodel LaboratoryJobHistory {\n  id              String @id\n  laboratoryJobId String\n\n  previousStatus String?\n  newStatus      String\n  remarks        String?\n\n  changedAt DateTime @default(now())\n\n  laboratoryJob LaboratoryJob @relation(fields: [laboratoryJobId], references: [id], onDelete: Cascade)\n\n  @@index([laboratoryJobId])\n  @@index([changedAt])\n}\n\nmodel LensSupplier {\n  id            String  @id\n  name          String\n  contactPerson String?\n  phone         String?\n  email         String?\n  address       String?\n  gstin         String?\n  notes         String?\n  isActive      Boolean @default(true)\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  purchases LensPurchase[]\n  bills     LensSupplierBill[]\n\n  @@index([name])\n  @@index([isActive])\n}\n\nmodel LensPurchase {\n  id String @id\n\n  purchaseNumber String @unique\n\n  orderId     String\n  orderItemId String\n  supplierId  String?\n\n  // Lens specification snapshots\n  lensBrand   String?\n  lensModel   String?\n  lensType    String?\n  lensIndex   String?\n  lensCoating String?\n\n  // Prescription snapshots\n  sphRight  Float?\n  cylRight  Float?\n  axisRight Int?\n  addRight  Float?\n\n  sphLeft  Float?\n  cylLeft  Float?\n  axisLeft Int?\n  addLeft  Float?\n\n  pdDistance Float?\n  pdNear     Float?\n\n  quantity Int @default(1)\n\n  unitCost  Float @default(0)\n  totalCost Float @default(0)\n\n  // Not Ordered, Ordered, Received,\n  // Sent to Lab, Completed, Cancelled\n  status String @default(\"Not Ordered\")\n\n  orderDate           DateTime?\n  expectedArrivalDate DateTime?\n  receivedDate        DateTime?\n\n  notes String?\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  order     SpectacleOrder @relation(fields: [orderId], references: [id], onDelete: Restrict)\n  orderItem OrderItem      @relation(fields: [orderItemId], references: [id], onDelete: Restrict)\n  supplier  LensSupplier?  @relation(fields: [supplierId], references: [id], onDelete: Restrict)\n\n  supplierBills LensSupplierBillPurchase[]\n\n  @@index([orderId])\n  @@index([orderItemId])\n  @@index([supplierId])\n  @@index([status])\n  @@index([orderDate])\n}\n\nmodel LensSupplierBill {\n  id String @id\n\n  billNumber    String\n  invoiceNumber String\n\n  supplierId String\n\n  billDate DateTime\n  dueDate  DateTime?\n\n  subtotal    Float @default(0)\n  taxAmount   Float @default(0)\n  totalAmount Float @default(0)\n\n  // Draft, Received, Cancelled\n  status String @default(\"Draft\")\n\n  notes String?\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  supplier  LensSupplier               @relation(fields: [supplierId], references: [id], onDelete: Restrict)\n  purchases LensSupplierBillPurchase[]\n  payments  LensSupplierPayment[]\n\n  @@unique([supplierId, invoiceNumber])\n  @@unique([billNumber])\n  @@index([supplierId])\n  @@index([billDate])\n  @@index([status])\n}\n\nmodel LensSupplierBillPurchase {\n  id String @id\n\n  billId     String\n  purchaseId String\n\n  // Cost snapshot for this invoice\n  quantity  Int\n  unitCost  Float\n  totalCost Float\n\n  bill     LensSupplierBill @relation(fields: [billId], references: [id], onDelete: Cascade)\n  purchase LensPurchase     @relation(fields: [purchaseId], references: [id], onDelete: Restrict)\n\n  @@unique([billId, purchaseId])\n  @@index([purchaseId])\n}\n\nmodel LensSupplierPayment {\n  id String @id\n\n  billId String\n\n  amount Float\n\n  // Cash, UPI, Card, Bank Transfer, Other\n  paymentMethod String\n\n  paymentDate          DateTime @default(now())\n  transactionReference String?\n  notes                String?\n\n  createdAt DateTime @default(now())\n\n  bill LensSupplierBill @relation(fields: [billId], references: [id], onDelete: Restrict)\n\n  @@index([billId])\n  @@index([paymentDate])\n}\n\nmodel InvoiceSettings {\n  id String @id @default(\"default\")\n\n  // Invoice defaults\n  defaultGstRate       Float  @default(0)\n  defaultPaymentMethod String @default(\"Cash\")\n  paperSize            String @default(\"A4\")\n\n  // Invoice appearance\n  showPaymentHistory    Boolean @default(true)\n  showPrescriptionPrint Boolean @default(true)\n  footerText            String  @default(\"Thank you for your visit!\")\n  termsAndConditions    String  @default(\"\")\n\n  // Payment instructions\n  paymentInstructions String @default(\"\")\n\n  // Bill numbering\n  billNumberPrefix String @default(\"BILL\")\n  billNumberFormat String @default(\"SHORT\")\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n}\n\nmodel GeneralSettings {\n  id                         String   @id @default(\"default\")\n  dateFormat                 String   @default(\"DD/MM/YYYY\")\n  appointmentDurationMinutes Int      @default(30)\n  lowStockThreshold          Int      @default(3)\n  dashboardDateRange         String   @default(\"THIS_MONTH\")\n  createdAt                  DateTime @default(now())\n  updatedAt                  DateTime @updatedAt\n}\n\nmodel Administrator {\n  id                String   @id @default(\"admin\")\n  username          String   @unique\n  passwordHash      String\n  recoveryCodeHash  String?\n  passwordChangedAt DateTime @default(now())\n  createdAt         DateTime @default(now())\n  updatedAt         DateTime @updatedAt\n}\n\nmodel OrderNumberSettings {\n  id             String   @id @default(\"default\")\n  prefix         String   @default(\"ORD\")\n  numberDigits   Int      @default(4)\n  startingNumber Int      @default(1)\n  createdAt      DateTime @default(now())\n  updatedAt      DateTime @updatedAt\n}\n\nmodel OrderNumberSequence {\n  financialYear String   @id\n  nextNumber    Int\n  createdAt     DateTime @default(now())\n  updatedAt     DateTime @updatedAt\n}\n",
	runtimeDataModel: {
		models: {},
		enums: {},
		types: {}
	},
	parameterizationSchema: {
		strings: [],
		graph: ""
	}
};
se.runtimeDataModel = JSON.parse("{\"models\":{\"Customer\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"name\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"phone\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"email\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"dob\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"gender\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"address\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"notes\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"eyeExaminations\",\"kind\":\"object\",\"type\":\"EyeExamination\",\"relationName\":\"CustomerToEyeExamination\"},{\"name\":\"prescriptions\",\"kind\":\"object\",\"type\":\"Prescription\",\"relationName\":\"CustomerToPrescription\"},{\"name\":\"orders\",\"kind\":\"object\",\"type\":\"SpectacleOrder\",\"relationName\":\"CustomerToSpectacleOrder\"},{\"name\":\"bills\",\"kind\":\"object\",\"type\":\"Bill\",\"relationName\":\"BillToCustomer\"},{\"name\":\"appointments\",\"kind\":\"object\",\"type\":\"Appointment\",\"relationName\":\"AppointmentToCustomer\"},{\"name\":\"registerReferences\",\"kind\":\"object\",\"type\":\"CustomerRegisterReference\",\"relationName\":\"CustomerToCustomerRegisterReference\"}],\"dbName\":null,\"schema\":null},\"CustomerRegisterReference\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"customerId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"financialYear\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"serialNo\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"orderDate\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"customer\",\"kind\":\"object\",\"type\":\"Customer\",\"relationName\":\"CustomerToCustomerRegisterReference\"}],\"dbName\":null,\"schema\":null},\"EyeExamination\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"customerId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"examinationDate\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"examinedBy\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"chiefComplaints\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"unaidedVisionRight\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"correctedVisionRight\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"pinholeVisionRight\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"finalVisionRight\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"unaidedVisionLeft\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"correctedVisionLeft\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"pinholeVisionLeft\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"finalVisionLeft\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"sphRight\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"cylRight\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"axisRight\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"addRight\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"sphLeft\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"cylLeft\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"axisLeft\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"addLeft\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"pdDistance\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"pdNear\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"iopRight\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"iopLeft\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"nearVisionRight\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"nearVisionLeft\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"examinationFindings\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"recommendations\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"followUpDate\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"customer\",\"kind\":\"object\",\"type\":\"Customer\",\"relationName\":\"CustomerToEyeExamination\"},{\"name\":\"prescriptions\",\"kind\":\"object\",\"type\":\"Prescription\",\"relationName\":\"EyeExaminationToPrescription\"}],\"dbName\":null,\"schema\":null},\"Prescription\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"customerId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"source\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"examinationId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"doctorName\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"clinicName\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"prescriptionDate\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"expiryDate\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"sphRight\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"cylRight\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"axisRight\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"addRight\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"sphLeft\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"cylLeft\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"axisLeft\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"addLeft\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"pdDistance\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"pdNear\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"notes\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"customer\",\"kind\":\"object\",\"type\":\"Customer\",\"relationName\":\"CustomerToPrescription\"},{\"name\":\"examination\",\"kind\":\"object\",\"type\":\"EyeExamination\",\"relationName\":\"EyeExaminationToPrescription\"},{\"name\":\"orderItems\",\"kind\":\"object\",\"type\":\"OrderItem\",\"relationName\":\"OrderItemToPrescription\"}],\"dbName\":null,\"schema\":null},\"SpectacleOrder\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"orderNumber\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"customerId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"orderDate\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"expectedDeliveryDate\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"status\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"subtotal\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"discount\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"taxAmount\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"totalAmount\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"advanceAmount\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"notes\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"customer\",\"kind\":\"object\",\"type\":\"Customer\",\"relationName\":\"CustomerToSpectacleOrder\"},{\"name\":\"items\",\"kind\":\"object\",\"type\":\"OrderItem\",\"relationName\":\"OrderItemToSpectacleOrder\"},{\"name\":\"billLink\",\"kind\":\"object\",\"type\":\"BillOrder\",\"relationName\":\"BillOrderToSpectacleOrder\"},{\"name\":\"laboratoryJobs\",\"kind\":\"object\",\"type\":\"LaboratoryJob\",\"relationName\":\"LaboratoryJobToSpectacleOrder\"},{\"name\":\"lensPurchases\",\"kind\":\"object\",\"type\":\"LensPurchase\",\"relationName\":\"LensPurchaseToSpectacleOrder\"},{\"name\":\"payments\",\"kind\":\"object\",\"type\":\"Payment\",\"relationName\":\"PaymentToSpectacleOrder\"}],\"dbName\":null,\"schema\":null},\"OrderItem\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"orderId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"prescriptionId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"frameBrand\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"frameModel\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"frameColor\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"frameSize\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"frameVariantId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"lensBrand\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"lensType\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"lensIndex\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"lensCoating\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"quantity\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"frameUnitPrice\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"lensUnitPrice\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"frameTotal\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"lensTotal\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"discount\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"totalPrice\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"unitPrice\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"sphRight\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"cylRight\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"axisRight\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"addRight\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"sphLeft\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"cylLeft\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"axisLeft\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"addLeft\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"pdDistance\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"pdNear\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"notes\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"laboratoryJobs\",\"kind\":\"object\",\"type\":\"LaboratoryJob\",\"relationName\":\"LaboratoryJobToOrderItem\"},{\"name\":\"lensPurchases\",\"kind\":\"object\",\"type\":\"LensPurchase\",\"relationName\":\"LensPurchaseToOrderItem\"},{\"name\":\"order\",\"kind\":\"object\",\"type\":\"SpectacleOrder\",\"relationName\":\"OrderItemToSpectacleOrder\"},{\"name\":\"prescription\",\"kind\":\"object\",\"type\":\"Prescription\",\"relationName\":\"OrderItemToPrescription\"},{\"name\":\"frameVariant\",\"kind\":\"object\",\"type\":\"FrameVariant\",\"relationName\":\"FrameVariantToOrderItem\"}],\"dbName\":null,\"schema\":null},\"Frame\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"brand\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"frameType\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"isActive\",\"kind\":\"scalar\",\"type\":\"Boolean\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"variants\",\"kind\":\"object\",\"type\":\"FrameVariant\",\"relationName\":\"FrameToFrameVariant\"},{\"name\":\"purchases\",\"kind\":\"object\",\"type\":\"FramePurchase\",\"relationName\":\"FrameToFramePurchase\"}],\"dbName\":null,\"schema\":null},\"FrameVariant\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"frameId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"model\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"color\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"size\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"purchasePrice\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"sellingPrice\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"physicalQuantity\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"reservedQuantity\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"reorderLevel\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"isActive\",\"kind\":\"scalar\",\"type\":\"Boolean\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"frame\",\"kind\":\"object\",\"type\":\"Frame\",\"relationName\":\"FrameToFrameVariant\"},{\"name\":\"movements\",\"kind\":\"object\",\"type\":\"FrameStockMovement\",\"relationName\":\"FrameStockMovementToFrameVariant\"},{\"name\":\"orderItems\",\"kind\":\"object\",\"type\":\"OrderItem\",\"relationName\":\"FrameVariantToOrderItem\"},{\"name\":\"purchases\",\"kind\":\"object\",\"type\":\"FramePurchase\",\"relationName\":\"FramePurchaseToFrameVariant\"}],\"dbName\":null,\"schema\":null},\"FrameSupplier\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"name\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"contactPerson\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"phone\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"email\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"address\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"gstin\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"notes\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"isActive\",\"kind\":\"scalar\",\"type\":\"Boolean\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"purchases\",\"kind\":\"object\",\"type\":\"FramePurchase\",\"relationName\":\"FramePurchaseToFrameSupplier\"}],\"dbName\":null,\"schema\":null},\"FramePurchase\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"purchaseNumber\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"frameId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"frameVariantId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"supplierId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"purchaseDate\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"invoiceNumber\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"quantity\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"unitCost\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"totalCost\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"notes\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"frame\",\"kind\":\"object\",\"type\":\"Frame\",\"relationName\":\"FrameToFramePurchase\"},{\"name\":\"frameVariant\",\"kind\":\"object\",\"type\":\"FrameVariant\",\"relationName\":\"FramePurchaseToFrameVariant\"},{\"name\":\"supplier\",\"kind\":\"object\",\"type\":\"FrameSupplier\",\"relationName\":\"FramePurchaseToFrameSupplier\"}],\"dbName\":null,\"schema\":null},\"FrameStockMovement\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"frameVariantId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"movementType\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"quantity\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"note\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"referenceId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"frameVariant\",\"kind\":\"object\",\"type\":\"FrameVariant\",\"relationName\":\"FrameStockMovementToFrameVariant\"}],\"dbName\":null,\"schema\":null},\"Bill\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"billNumber\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"customerId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"billDate\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"dueDate\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"subtotal\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"orderDiscount\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"additionalDiscount\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"gstRate\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"gstAmount\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"totalAmount\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"status\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"notes\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"customer\",\"kind\":\"object\",\"type\":\"Customer\",\"relationName\":\"BillToCustomer\"},{\"name\":\"orders\",\"kind\":\"object\",\"type\":\"BillOrder\",\"relationName\":\"BillToBillOrder\"},{\"name\":\"payments\",\"kind\":\"object\",\"type\":\"Payment\",\"relationName\":\"BillToPayment\"}],\"dbName\":null,\"schema\":null},\"BillOrder\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"billId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"orderId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"orderNumberSnapshot\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"orderSubtotal\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"orderDiscount\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"orderTaxAmount\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"orderTotalAmount\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"bill\",\"kind\":\"object\",\"type\":\"Bill\",\"relationName\":\"BillToBillOrder\"},{\"name\":\"order\",\"kind\":\"object\",\"type\":\"SpectacleOrder\",\"relationName\":\"BillOrderToSpectacleOrder\"}],\"dbName\":null,\"schema\":null},\"Payment\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"billId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"orderId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"amount\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"paymentMethod\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"paymentDate\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"transactionReference\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"notes\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"bill\",\"kind\":\"object\",\"type\":\"Bill\",\"relationName\":\"BillToPayment\"},{\"name\":\"order\",\"kind\":\"object\",\"type\":\"SpectacleOrder\",\"relationName\":\"PaymentToSpectacleOrder\"}],\"dbName\":null,\"schema\":null},\"ShopProfile\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"shopName\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"address\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"mobile1\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"mobile2\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"whatsapp1\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"whatsapp2\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"email\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"gstin\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"logoPath\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"}],\"dbName\":null,\"schema\":null},\"Appointment\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"appointmentNumber\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"customerId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"appointmentDate\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"endDate\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"appointmentType\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"status\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"reason\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"notes\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"customer\",\"kind\":\"object\",\"type\":\"Customer\",\"relationName\":\"AppointmentToCustomer\"}],\"dbName\":null,\"schema\":null},\"Laboratory\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"name\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"contactPerson\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"phone\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"email\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"address\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"notes\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"isActive\",\"kind\":\"scalar\",\"type\":\"Boolean\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"jobs\",\"kind\":\"object\",\"type\":\"LaboratoryJob\",\"relationName\":\"LaboratoryToLaboratoryJob\"}],\"dbName\":null,\"schema\":null},\"LaboratoryJob\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"jobNumber\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"orderId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"orderItemId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"laboratoryId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"sentDate\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"expectedReturnDate\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"receivedDate\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"status\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"labCharges\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"notes\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"qualityCheckNotes\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"order\",\"kind\":\"object\",\"type\":\"SpectacleOrder\",\"relationName\":\"LaboratoryJobToSpectacleOrder\"},{\"name\":\"orderItem\",\"kind\":\"object\",\"type\":\"OrderItem\",\"relationName\":\"LaboratoryJobToOrderItem\"},{\"name\":\"laboratory\",\"kind\":\"object\",\"type\":\"Laboratory\",\"relationName\":\"LaboratoryToLaboratoryJob\"},{\"name\":\"history\",\"kind\":\"object\",\"type\":\"LaboratoryJobHistory\",\"relationName\":\"LaboratoryJobToLaboratoryJobHistory\"}],\"dbName\":null,\"schema\":null},\"LaboratoryJobHistory\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"laboratoryJobId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"previousStatus\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"newStatus\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"remarks\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"changedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"laboratoryJob\",\"kind\":\"object\",\"type\":\"LaboratoryJob\",\"relationName\":\"LaboratoryJobToLaboratoryJobHistory\"}],\"dbName\":null,\"schema\":null},\"LensSupplier\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"name\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"contactPerson\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"phone\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"email\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"address\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"gstin\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"notes\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"isActive\",\"kind\":\"scalar\",\"type\":\"Boolean\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"purchases\",\"kind\":\"object\",\"type\":\"LensPurchase\",\"relationName\":\"LensPurchaseToLensSupplier\"},{\"name\":\"bills\",\"kind\":\"object\",\"type\":\"LensSupplierBill\",\"relationName\":\"LensSupplierToLensSupplierBill\"}],\"dbName\":null,\"schema\":null},\"LensPurchase\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"purchaseNumber\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"orderId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"orderItemId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"supplierId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"lensBrand\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"lensModel\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"lensType\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"lensIndex\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"lensCoating\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"sphRight\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"cylRight\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"axisRight\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"addRight\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"sphLeft\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"cylLeft\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"axisLeft\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"addLeft\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"pdDistance\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"pdNear\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"quantity\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"unitCost\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"totalCost\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"status\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"orderDate\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"expectedArrivalDate\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"receivedDate\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"notes\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"order\",\"kind\":\"object\",\"type\":\"SpectacleOrder\",\"relationName\":\"LensPurchaseToSpectacleOrder\"},{\"name\":\"orderItem\",\"kind\":\"object\",\"type\":\"OrderItem\",\"relationName\":\"LensPurchaseToOrderItem\"},{\"name\":\"supplier\",\"kind\":\"object\",\"type\":\"LensSupplier\",\"relationName\":\"LensPurchaseToLensSupplier\"},{\"name\":\"supplierBills\",\"kind\":\"object\",\"type\":\"LensSupplierBillPurchase\",\"relationName\":\"LensPurchaseToLensSupplierBillPurchase\"}],\"dbName\":null,\"schema\":null},\"LensSupplierBill\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"billNumber\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"invoiceNumber\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"supplierId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"billDate\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"dueDate\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"subtotal\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"taxAmount\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"totalAmount\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"status\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"notes\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"supplier\",\"kind\":\"object\",\"type\":\"LensSupplier\",\"relationName\":\"LensSupplierToLensSupplierBill\"},{\"name\":\"purchases\",\"kind\":\"object\",\"type\":\"LensSupplierBillPurchase\",\"relationName\":\"LensSupplierBillToLensSupplierBillPurchase\"},{\"name\":\"payments\",\"kind\":\"object\",\"type\":\"LensSupplierPayment\",\"relationName\":\"LensSupplierBillToLensSupplierPayment\"}],\"dbName\":null,\"schema\":null},\"LensSupplierBillPurchase\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"billId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"purchaseId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"quantity\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"unitCost\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"totalCost\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"bill\",\"kind\":\"object\",\"type\":\"LensSupplierBill\",\"relationName\":\"LensSupplierBillToLensSupplierBillPurchase\"},{\"name\":\"purchase\",\"kind\":\"object\",\"type\":\"LensPurchase\",\"relationName\":\"LensPurchaseToLensSupplierBillPurchase\"}],\"dbName\":null,\"schema\":null},\"LensSupplierPayment\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"billId\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"amount\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"paymentMethod\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"paymentDate\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"transactionReference\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"notes\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"bill\",\"kind\":\"object\",\"type\":\"LensSupplierBill\",\"relationName\":\"LensSupplierBillToLensSupplierPayment\"}],\"dbName\":null,\"schema\":null},\"InvoiceSettings\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"defaultGstRate\",\"kind\":\"scalar\",\"type\":\"Float\"},{\"name\":\"defaultPaymentMethod\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"paperSize\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"showPaymentHistory\",\"kind\":\"scalar\",\"type\":\"Boolean\"},{\"name\":\"showPrescriptionPrint\",\"kind\":\"scalar\",\"type\":\"Boolean\"},{\"name\":\"footerText\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"termsAndConditions\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"paymentInstructions\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"billNumberPrefix\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"billNumberFormat\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"}],\"dbName\":null,\"schema\":null},\"GeneralSettings\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"dateFormat\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"appointmentDurationMinutes\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"lowStockThreshold\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"dashboardDateRange\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"}],\"dbName\":null,\"schema\":null},\"Administrator\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"username\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"passwordHash\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"recoveryCodeHash\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"passwordChangedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"}],\"dbName\":null,\"schema\":null},\"OrderNumberSettings\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"prefix\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"numberDigits\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"startingNumber\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"}],\"dbName\":null,\"schema\":null},\"OrderNumberSequence\":{\"fields\":[{\"name\":\"financialYear\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"nextNumber\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"}],\"dbName\":null,\"schema\":null}},\"enums\":{},\"types\":{}}"), se.parameterizationSchema = {
	strings: JSON.parse("[\"where\",\"orderBy\",\"cursor\",\"customer\",\"examination\",\"items\",\"orders\",\"bill\",\"order\",\"payments\",\"_count\",\"billLink\",\"laboratoryJobs\",\"orderItem\",\"purchases\",\"supplier\",\"purchase\",\"bills\",\"supplierBills\",\"lensPurchases\",\"jobs\",\"laboratory\",\"laboratoryJob\",\"history\",\"prescription\",\"variants\",\"frame\",\"frameVariant\",\"movements\",\"orderItems\",\"prescriptions\",\"eyeExaminations\",\"appointments\",\"registerReferences\",\"Customer.findUnique\",\"Customer.findUniqueOrThrow\",\"Customer.findFirst\",\"Customer.findFirstOrThrow\",\"Customer.findMany\",\"data\",\"Customer.createOne\",\"Customer.createMany\",\"Customer.createManyAndReturn\",\"Customer.updateOne\",\"Customer.updateMany\",\"Customer.updateManyAndReturn\",\"create\",\"update\",\"Customer.upsertOne\",\"Customer.deleteOne\",\"Customer.deleteMany\",\"having\",\"_min\",\"_max\",\"Customer.groupBy\",\"Customer.aggregate\",\"CustomerRegisterReference.findUnique\",\"CustomerRegisterReference.findUniqueOrThrow\",\"CustomerRegisterReference.findFirst\",\"CustomerRegisterReference.findFirstOrThrow\",\"CustomerRegisterReference.findMany\",\"CustomerRegisterReference.createOne\",\"CustomerRegisterReference.createMany\",\"CustomerRegisterReference.createManyAndReturn\",\"CustomerRegisterReference.updateOne\",\"CustomerRegisterReference.updateMany\",\"CustomerRegisterReference.updateManyAndReturn\",\"CustomerRegisterReference.upsertOne\",\"CustomerRegisterReference.deleteOne\",\"CustomerRegisterReference.deleteMany\",\"_avg\",\"_sum\",\"CustomerRegisterReference.groupBy\",\"CustomerRegisterReference.aggregate\",\"EyeExamination.findUnique\",\"EyeExamination.findUniqueOrThrow\",\"EyeExamination.findFirst\",\"EyeExamination.findFirstOrThrow\",\"EyeExamination.findMany\",\"EyeExamination.createOne\",\"EyeExamination.createMany\",\"EyeExamination.createManyAndReturn\",\"EyeExamination.updateOne\",\"EyeExamination.updateMany\",\"EyeExamination.updateManyAndReturn\",\"EyeExamination.upsertOne\",\"EyeExamination.deleteOne\",\"EyeExamination.deleteMany\",\"EyeExamination.groupBy\",\"EyeExamination.aggregate\",\"Prescription.findUnique\",\"Prescription.findUniqueOrThrow\",\"Prescription.findFirst\",\"Prescription.findFirstOrThrow\",\"Prescription.findMany\",\"Prescription.createOne\",\"Prescription.createMany\",\"Prescription.createManyAndReturn\",\"Prescription.updateOne\",\"Prescription.updateMany\",\"Prescription.updateManyAndReturn\",\"Prescription.upsertOne\",\"Prescription.deleteOne\",\"Prescription.deleteMany\",\"Prescription.groupBy\",\"Prescription.aggregate\",\"SpectacleOrder.findUnique\",\"SpectacleOrder.findUniqueOrThrow\",\"SpectacleOrder.findFirst\",\"SpectacleOrder.findFirstOrThrow\",\"SpectacleOrder.findMany\",\"SpectacleOrder.createOne\",\"SpectacleOrder.createMany\",\"SpectacleOrder.createManyAndReturn\",\"SpectacleOrder.updateOne\",\"SpectacleOrder.updateMany\",\"SpectacleOrder.updateManyAndReturn\",\"SpectacleOrder.upsertOne\",\"SpectacleOrder.deleteOne\",\"SpectacleOrder.deleteMany\",\"SpectacleOrder.groupBy\",\"SpectacleOrder.aggregate\",\"OrderItem.findUnique\",\"OrderItem.findUniqueOrThrow\",\"OrderItem.findFirst\",\"OrderItem.findFirstOrThrow\",\"OrderItem.findMany\",\"OrderItem.createOne\",\"OrderItem.createMany\",\"OrderItem.createManyAndReturn\",\"OrderItem.updateOne\",\"OrderItem.updateMany\",\"OrderItem.updateManyAndReturn\",\"OrderItem.upsertOne\",\"OrderItem.deleteOne\",\"OrderItem.deleteMany\",\"OrderItem.groupBy\",\"OrderItem.aggregate\",\"Frame.findUnique\",\"Frame.findUniqueOrThrow\",\"Frame.findFirst\",\"Frame.findFirstOrThrow\",\"Frame.findMany\",\"Frame.createOne\",\"Frame.createMany\",\"Frame.createManyAndReturn\",\"Frame.updateOne\",\"Frame.updateMany\",\"Frame.updateManyAndReturn\",\"Frame.upsertOne\",\"Frame.deleteOne\",\"Frame.deleteMany\",\"Frame.groupBy\",\"Frame.aggregate\",\"FrameVariant.findUnique\",\"FrameVariant.findUniqueOrThrow\",\"FrameVariant.findFirst\",\"FrameVariant.findFirstOrThrow\",\"FrameVariant.findMany\",\"FrameVariant.createOne\",\"FrameVariant.createMany\",\"FrameVariant.createManyAndReturn\",\"FrameVariant.updateOne\",\"FrameVariant.updateMany\",\"FrameVariant.updateManyAndReturn\",\"FrameVariant.upsertOne\",\"FrameVariant.deleteOne\",\"FrameVariant.deleteMany\",\"FrameVariant.groupBy\",\"FrameVariant.aggregate\",\"FrameSupplier.findUnique\",\"FrameSupplier.findUniqueOrThrow\",\"FrameSupplier.findFirst\",\"FrameSupplier.findFirstOrThrow\",\"FrameSupplier.findMany\",\"FrameSupplier.createOne\",\"FrameSupplier.createMany\",\"FrameSupplier.createManyAndReturn\",\"FrameSupplier.updateOne\",\"FrameSupplier.updateMany\",\"FrameSupplier.updateManyAndReturn\",\"FrameSupplier.upsertOne\",\"FrameSupplier.deleteOne\",\"FrameSupplier.deleteMany\",\"FrameSupplier.groupBy\",\"FrameSupplier.aggregate\",\"FramePurchase.findUnique\",\"FramePurchase.findUniqueOrThrow\",\"FramePurchase.findFirst\",\"FramePurchase.findFirstOrThrow\",\"FramePurchase.findMany\",\"FramePurchase.createOne\",\"FramePurchase.createMany\",\"FramePurchase.createManyAndReturn\",\"FramePurchase.updateOne\",\"FramePurchase.updateMany\",\"FramePurchase.updateManyAndReturn\",\"FramePurchase.upsertOne\",\"FramePurchase.deleteOne\",\"FramePurchase.deleteMany\",\"FramePurchase.groupBy\",\"FramePurchase.aggregate\",\"FrameStockMovement.findUnique\",\"FrameStockMovement.findUniqueOrThrow\",\"FrameStockMovement.findFirst\",\"FrameStockMovement.findFirstOrThrow\",\"FrameStockMovement.findMany\",\"FrameStockMovement.createOne\",\"FrameStockMovement.createMany\",\"FrameStockMovement.createManyAndReturn\",\"FrameStockMovement.updateOne\",\"FrameStockMovement.updateMany\",\"FrameStockMovement.updateManyAndReturn\",\"FrameStockMovement.upsertOne\",\"FrameStockMovement.deleteOne\",\"FrameStockMovement.deleteMany\",\"FrameStockMovement.groupBy\",\"FrameStockMovement.aggregate\",\"Bill.findUnique\",\"Bill.findUniqueOrThrow\",\"Bill.findFirst\",\"Bill.findFirstOrThrow\",\"Bill.findMany\",\"Bill.createOne\",\"Bill.createMany\",\"Bill.createManyAndReturn\",\"Bill.updateOne\",\"Bill.updateMany\",\"Bill.updateManyAndReturn\",\"Bill.upsertOne\",\"Bill.deleteOne\",\"Bill.deleteMany\",\"Bill.groupBy\",\"Bill.aggregate\",\"BillOrder.findUnique\",\"BillOrder.findUniqueOrThrow\",\"BillOrder.findFirst\",\"BillOrder.findFirstOrThrow\",\"BillOrder.findMany\",\"BillOrder.createOne\",\"BillOrder.createMany\",\"BillOrder.createManyAndReturn\",\"BillOrder.updateOne\",\"BillOrder.updateMany\",\"BillOrder.updateManyAndReturn\",\"BillOrder.upsertOne\",\"BillOrder.deleteOne\",\"BillOrder.deleteMany\",\"BillOrder.groupBy\",\"BillOrder.aggregate\",\"Payment.findUnique\",\"Payment.findUniqueOrThrow\",\"Payment.findFirst\",\"Payment.findFirstOrThrow\",\"Payment.findMany\",\"Payment.createOne\",\"Payment.createMany\",\"Payment.createManyAndReturn\",\"Payment.updateOne\",\"Payment.updateMany\",\"Payment.updateManyAndReturn\",\"Payment.upsertOne\",\"Payment.deleteOne\",\"Payment.deleteMany\",\"Payment.groupBy\",\"Payment.aggregate\",\"ShopProfile.findUnique\",\"ShopProfile.findUniqueOrThrow\",\"ShopProfile.findFirst\",\"ShopProfile.findFirstOrThrow\",\"ShopProfile.findMany\",\"ShopProfile.createOne\",\"ShopProfile.createMany\",\"ShopProfile.createManyAndReturn\",\"ShopProfile.updateOne\",\"ShopProfile.updateMany\",\"ShopProfile.updateManyAndReturn\",\"ShopProfile.upsertOne\",\"ShopProfile.deleteOne\",\"ShopProfile.deleteMany\",\"ShopProfile.groupBy\",\"ShopProfile.aggregate\",\"Appointment.findUnique\",\"Appointment.findUniqueOrThrow\",\"Appointment.findFirst\",\"Appointment.findFirstOrThrow\",\"Appointment.findMany\",\"Appointment.createOne\",\"Appointment.createMany\",\"Appointment.createManyAndReturn\",\"Appointment.updateOne\",\"Appointment.updateMany\",\"Appointment.updateManyAndReturn\",\"Appointment.upsertOne\",\"Appointment.deleteOne\",\"Appointment.deleteMany\",\"Appointment.groupBy\",\"Appointment.aggregate\",\"Laboratory.findUnique\",\"Laboratory.findUniqueOrThrow\",\"Laboratory.findFirst\",\"Laboratory.findFirstOrThrow\",\"Laboratory.findMany\",\"Laboratory.createOne\",\"Laboratory.createMany\",\"Laboratory.createManyAndReturn\",\"Laboratory.updateOne\",\"Laboratory.updateMany\",\"Laboratory.updateManyAndReturn\",\"Laboratory.upsertOne\",\"Laboratory.deleteOne\",\"Laboratory.deleteMany\",\"Laboratory.groupBy\",\"Laboratory.aggregate\",\"LaboratoryJob.findUnique\",\"LaboratoryJob.findUniqueOrThrow\",\"LaboratoryJob.findFirst\",\"LaboratoryJob.findFirstOrThrow\",\"LaboratoryJob.findMany\",\"LaboratoryJob.createOne\",\"LaboratoryJob.createMany\",\"LaboratoryJob.createManyAndReturn\",\"LaboratoryJob.updateOne\",\"LaboratoryJob.updateMany\",\"LaboratoryJob.updateManyAndReturn\",\"LaboratoryJob.upsertOne\",\"LaboratoryJob.deleteOne\",\"LaboratoryJob.deleteMany\",\"LaboratoryJob.groupBy\",\"LaboratoryJob.aggregate\",\"LaboratoryJobHistory.findUnique\",\"LaboratoryJobHistory.findUniqueOrThrow\",\"LaboratoryJobHistory.findFirst\",\"LaboratoryJobHistory.findFirstOrThrow\",\"LaboratoryJobHistory.findMany\",\"LaboratoryJobHistory.createOne\",\"LaboratoryJobHistory.createMany\",\"LaboratoryJobHistory.createManyAndReturn\",\"LaboratoryJobHistory.updateOne\",\"LaboratoryJobHistory.updateMany\",\"LaboratoryJobHistory.updateManyAndReturn\",\"LaboratoryJobHistory.upsertOne\",\"LaboratoryJobHistory.deleteOne\",\"LaboratoryJobHistory.deleteMany\",\"LaboratoryJobHistory.groupBy\",\"LaboratoryJobHistory.aggregate\",\"LensSupplier.findUnique\",\"LensSupplier.findUniqueOrThrow\",\"LensSupplier.findFirst\",\"LensSupplier.findFirstOrThrow\",\"LensSupplier.findMany\",\"LensSupplier.createOne\",\"LensSupplier.createMany\",\"LensSupplier.createManyAndReturn\",\"LensSupplier.updateOne\",\"LensSupplier.updateMany\",\"LensSupplier.updateManyAndReturn\",\"LensSupplier.upsertOne\",\"LensSupplier.deleteOne\",\"LensSupplier.deleteMany\",\"LensSupplier.groupBy\",\"LensSupplier.aggregate\",\"LensPurchase.findUnique\",\"LensPurchase.findUniqueOrThrow\",\"LensPurchase.findFirst\",\"LensPurchase.findFirstOrThrow\",\"LensPurchase.findMany\",\"LensPurchase.createOne\",\"LensPurchase.createMany\",\"LensPurchase.createManyAndReturn\",\"LensPurchase.updateOne\",\"LensPurchase.updateMany\",\"LensPurchase.updateManyAndReturn\",\"LensPurchase.upsertOne\",\"LensPurchase.deleteOne\",\"LensPurchase.deleteMany\",\"LensPurchase.groupBy\",\"LensPurchase.aggregate\",\"LensSupplierBill.findUnique\",\"LensSupplierBill.findUniqueOrThrow\",\"LensSupplierBill.findFirst\",\"LensSupplierBill.findFirstOrThrow\",\"LensSupplierBill.findMany\",\"LensSupplierBill.createOne\",\"LensSupplierBill.createMany\",\"LensSupplierBill.createManyAndReturn\",\"LensSupplierBill.updateOne\",\"LensSupplierBill.updateMany\",\"LensSupplierBill.updateManyAndReturn\",\"LensSupplierBill.upsertOne\",\"LensSupplierBill.deleteOne\",\"LensSupplierBill.deleteMany\",\"LensSupplierBill.groupBy\",\"LensSupplierBill.aggregate\",\"LensSupplierBillPurchase.findUnique\",\"LensSupplierBillPurchase.findUniqueOrThrow\",\"LensSupplierBillPurchase.findFirst\",\"LensSupplierBillPurchase.findFirstOrThrow\",\"LensSupplierBillPurchase.findMany\",\"LensSupplierBillPurchase.createOne\",\"LensSupplierBillPurchase.createMany\",\"LensSupplierBillPurchase.createManyAndReturn\",\"LensSupplierBillPurchase.updateOne\",\"LensSupplierBillPurchase.updateMany\",\"LensSupplierBillPurchase.updateManyAndReturn\",\"LensSupplierBillPurchase.upsertOne\",\"LensSupplierBillPurchase.deleteOne\",\"LensSupplierBillPurchase.deleteMany\",\"LensSupplierBillPurchase.groupBy\",\"LensSupplierBillPurchase.aggregate\",\"LensSupplierPayment.findUnique\",\"LensSupplierPayment.findUniqueOrThrow\",\"LensSupplierPayment.findFirst\",\"LensSupplierPayment.findFirstOrThrow\",\"LensSupplierPayment.findMany\",\"LensSupplierPayment.createOne\",\"LensSupplierPayment.createMany\",\"LensSupplierPayment.createManyAndReturn\",\"LensSupplierPayment.updateOne\",\"LensSupplierPayment.updateMany\",\"LensSupplierPayment.updateManyAndReturn\",\"LensSupplierPayment.upsertOne\",\"LensSupplierPayment.deleteOne\",\"LensSupplierPayment.deleteMany\",\"LensSupplierPayment.groupBy\",\"LensSupplierPayment.aggregate\",\"InvoiceSettings.findUnique\",\"InvoiceSettings.findUniqueOrThrow\",\"InvoiceSettings.findFirst\",\"InvoiceSettings.findFirstOrThrow\",\"InvoiceSettings.findMany\",\"InvoiceSettings.createOne\",\"InvoiceSettings.createMany\",\"InvoiceSettings.createManyAndReturn\",\"InvoiceSettings.updateOne\",\"InvoiceSettings.updateMany\",\"InvoiceSettings.updateManyAndReturn\",\"InvoiceSettings.upsertOne\",\"InvoiceSettings.deleteOne\",\"InvoiceSettings.deleteMany\",\"InvoiceSettings.groupBy\",\"InvoiceSettings.aggregate\",\"GeneralSettings.findUnique\",\"GeneralSettings.findUniqueOrThrow\",\"GeneralSettings.findFirst\",\"GeneralSettings.findFirstOrThrow\",\"GeneralSettings.findMany\",\"GeneralSettings.createOne\",\"GeneralSettings.createMany\",\"GeneralSettings.createManyAndReturn\",\"GeneralSettings.updateOne\",\"GeneralSettings.updateMany\",\"GeneralSettings.updateManyAndReturn\",\"GeneralSettings.upsertOne\",\"GeneralSettings.deleteOne\",\"GeneralSettings.deleteMany\",\"GeneralSettings.groupBy\",\"GeneralSettings.aggregate\",\"Administrator.findUnique\",\"Administrator.findUniqueOrThrow\",\"Administrator.findFirst\",\"Administrator.findFirstOrThrow\",\"Administrator.findMany\",\"Administrator.createOne\",\"Administrator.createMany\",\"Administrator.createManyAndReturn\",\"Administrator.updateOne\",\"Administrator.updateMany\",\"Administrator.updateManyAndReturn\",\"Administrator.upsertOne\",\"Administrator.deleteOne\",\"Administrator.deleteMany\",\"Administrator.groupBy\",\"Administrator.aggregate\",\"OrderNumberSettings.findUnique\",\"OrderNumberSettings.findUniqueOrThrow\",\"OrderNumberSettings.findFirst\",\"OrderNumberSettings.findFirstOrThrow\",\"OrderNumberSettings.findMany\",\"OrderNumberSettings.createOne\",\"OrderNumberSettings.createMany\",\"OrderNumberSettings.createManyAndReturn\",\"OrderNumberSettings.updateOne\",\"OrderNumberSettings.updateMany\",\"OrderNumberSettings.updateManyAndReturn\",\"OrderNumberSettings.upsertOne\",\"OrderNumberSettings.deleteOne\",\"OrderNumberSettings.deleteMany\",\"OrderNumberSettings.groupBy\",\"OrderNumberSettings.aggregate\",\"OrderNumberSequence.findUnique\",\"OrderNumberSequence.findUniqueOrThrow\",\"OrderNumberSequence.findFirst\",\"OrderNumberSequence.findFirstOrThrow\",\"OrderNumberSequence.findMany\",\"OrderNumberSequence.createOne\",\"OrderNumberSequence.createMany\",\"OrderNumberSequence.createManyAndReturn\",\"OrderNumberSequence.updateOne\",\"OrderNumberSequence.updateMany\",\"OrderNumberSequence.updateManyAndReturn\",\"OrderNumberSequence.upsertOne\",\"OrderNumberSequence.deleteOne\",\"OrderNumberSequence.deleteMany\",\"OrderNumberSequence.groupBy\",\"OrderNumberSequence.aggregate\",\"AND\",\"OR\",\"NOT\",\"financialYear\",\"nextNumber\",\"createdAt\",\"updatedAt\",\"equals\",\"in\",\"notIn\",\"lt\",\"lte\",\"gt\",\"gte\",\"not\",\"contains\",\"startsWith\",\"endsWith\",\"id\",\"prefix\",\"numberDigits\",\"startingNumber\",\"username\",\"passwordHash\",\"recoveryCodeHash\",\"passwordChangedAt\",\"dateFormat\",\"appointmentDurationMinutes\",\"lowStockThreshold\",\"dashboardDateRange\",\"defaultGstRate\",\"defaultPaymentMethod\",\"paperSize\",\"showPaymentHistory\",\"showPrescriptionPrint\",\"footerText\",\"termsAndConditions\",\"paymentInstructions\",\"billNumberPrefix\",\"billNumberFormat\",\"billId\",\"amount\",\"paymentMethod\",\"paymentDate\",\"transactionReference\",\"notes\",\"purchaseId\",\"quantity\",\"unitCost\",\"totalCost\",\"billNumber\",\"invoiceNumber\",\"supplierId\",\"billDate\",\"dueDate\",\"subtotal\",\"taxAmount\",\"totalAmount\",\"status\",\"purchaseNumber\",\"orderId\",\"orderItemId\",\"lensBrand\",\"lensModel\",\"lensType\",\"lensIndex\",\"lensCoating\",\"sphRight\",\"cylRight\",\"axisRight\",\"addRight\",\"sphLeft\",\"cylLeft\",\"axisLeft\",\"addLeft\",\"pdDistance\",\"pdNear\",\"orderDate\",\"expectedArrivalDate\",\"receivedDate\",\"name\",\"contactPerson\",\"phone\",\"email\",\"address\",\"gstin\",\"isActive\",\"every\",\"some\",\"none\",\"laboratoryJobId\",\"previousStatus\",\"newStatus\",\"remarks\",\"changedAt\",\"jobNumber\",\"laboratoryId\",\"sentDate\",\"expectedReturnDate\",\"labCharges\",\"qualityCheckNotes\",\"appointmentNumber\",\"customerId\",\"appointmentDate\",\"endDate\",\"appointmentType\",\"reason\",\"shopName\",\"mobile1\",\"mobile2\",\"whatsapp1\",\"whatsapp2\",\"logoPath\",\"orderNumberSnapshot\",\"orderSubtotal\",\"orderDiscount\",\"orderTaxAmount\",\"orderTotalAmount\",\"additionalDiscount\",\"gstRate\",\"gstAmount\",\"frameVariantId\",\"movementType\",\"note\",\"referenceId\",\"frameId\",\"purchaseDate\",\"model\",\"color\",\"size\",\"purchasePrice\",\"sellingPrice\",\"physicalQuantity\",\"reservedQuantity\",\"reorderLevel\",\"brand\",\"frameType\",\"prescriptionId\",\"frameBrand\",\"frameModel\",\"frameColor\",\"frameSize\",\"frameUnitPrice\",\"lensUnitPrice\",\"frameTotal\",\"lensTotal\",\"discount\",\"totalPrice\",\"unitPrice\",\"orderNumber\",\"expectedDeliveryDate\",\"advanceAmount\",\"source\",\"examinationId\",\"doctorName\",\"clinicName\",\"prescriptionDate\",\"expiryDate\",\"examinationDate\",\"examinedBy\",\"chiefComplaints\",\"unaidedVisionRight\",\"correctedVisionRight\",\"pinholeVisionRight\",\"finalVisionRight\",\"unaidedVisionLeft\",\"correctedVisionLeft\",\"pinholeVisionLeft\",\"finalVisionLeft\",\"iopRight\",\"iopLeft\",\"nearVisionRight\",\"nearVisionLeft\",\"examinationFindings\",\"recommendations\",\"followUpDate\",\"serialNo\",\"dob\",\"gender\",\"financialYear_serialNo\",\"frameId_model_color_size\",\"billId_purchaseId\",\"supplierId_invoiceNumber\",\"is\",\"isNot\",\"connectOrCreate\",\"upsert\",\"createMany\",\"set\",\"disconnect\",\"delete\",\"connect\",\"updateMany\",\"deleteMany\",\"increment\",\"decrement\",\"multiply\",\"divide\"]"),
	graph: "wg2fAtADEwYAAPYGACARAAD3BgAgHgAA9QYAIB8AAPQGACAgAAD4BgAgIQAA-QYAIPoDAADzBgAw-wMAAH0AEPwDAADzBgAw_wNAALQGACGABEAAtAYAIYwEAQAAAAGnBAEAvQYAIcoEAQCyBgAhzAQBALIGACHNBAEAvQYAIc4EAQC9BgAhqwUBAL0GACGsBQEAvQYAIQEAAAABACAlAwAA_AYAIB4AAPUGACD6AwAArQcAMPsDAAADABD8AwAArQcAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIb0ECACaBwAhvgQIAJoHACG_BAIAmwcAIcAECACaBwAhwQQIAJoHACHCBAgAmgcAIcMEAgCbBwAhxAQIAJoHACHFBAgAmgcAIcYECACaBwAh4AQBALIGACGYBUAAtAYAIZkFAQC9BgAhmgUBAL0GACGbBQEAvQYAIZwFAQC9BgAhnQUBAL0GACGeBQEAvQYAIZ8FAQC9BgAhoAUBAL0GACGhBQEAvQYAIaIFAQC9BgAhowUIAJoHACGkBQgAmgcAIaUFAQC9BgAhpgUBAL0GACGnBQEAvQYAIagFAQC9BgAhqQVAAP8GACEdAwAA-gsAIB4AAPULACC9BAAAuwcAIL4EAAC7BwAgvwQAALsHACDABAAAuwcAIMEEAAC7BwAgwgQAALsHACDDBAAAuwcAIMQEAAC7BwAgxQQAALsHACDGBAAAuwcAIJkFAAC7BwAgmgUAALsHACCbBQAAuwcAIJwFAAC7BwAgnQUAALsHACCeBQAAuwcAIJ8FAAC7BwAgoAUAALsHACChBQAAuwcAIKIFAAC7BwAgowUAALsHACCkBQAAuwcAIKUFAAC7BwAgpgUAALsHACCnBQAAuwcAIKgFAAC7BwAgqQUAALsHACAlAwAA_AYAIB4AAPUGACD6AwAArQcAMPsDAAADABD8AwAArQcAMP8DQAC0BgAhgARAALQGACGMBAEAAAABvQQIAJoHACG-BAgAmgcAIb8EAgCbBwAhwAQIAJoHACHBBAgAmgcAIcIECACaBwAhwwQCAJsHACHEBAgAmgcAIcUECACaBwAhxgQIAJoHACHgBAEAsgYAIZgFQAC0BgAhmQUBAL0GACGaBQEAvQYAIZsFAQC9BgAhnAUBAL0GACGdBQEAvQYAIZ4FAQC9BgAhnwUBAL0GACGgBQEAvQYAIaEFAQC9BgAhogUBAL0GACGjBQgAmgcAIaQFCACaBwAhpQUBAL0GACGmBQEAvQYAIacFAQC9BgAhqAUBAL0GACGpBUAA_wYAIQMAAAADACABAAAEADACAAAFACAbAwAA_AYAIAQAAKwHACAdAACDBwAg-gMAAKsHADD7AwAABwAQ_AMAAKsHADD_A0AAtAYAIYAEQAC0BgAhjAQBALIGACGnBAEAvQYAIb0ECACaBwAhvgQIAJoHACG_BAIAmwcAIcAECACaBwAhwQQIAJoHACHCBAgAmgcAIcMEAgCbBwAhxAQIAJoHACHFBAgAmgcAIcYECACaBwAh4AQBALIGACGSBQEAsgYAIZMFAQC9BgAhlAUBAL0GACGVBQEAvQYAIZYFQAC0BgAhlwVAAP8GACESAwAA-gsAIAQAAI8MACAdAAD9CwAgpwQAALsHACC9BAAAuwcAIL4EAAC7BwAgvwQAALsHACDABAAAuwcAIMEEAAC7BwAgwgQAALsHACDDBAAAuwcAIMQEAAC7BwAgxQQAALsHACDGBAAAuwcAIJMFAAC7BwAglAUAALsHACCVBQAAuwcAIJcFAAC7BwAgGwMAAPwGACAEAACsBwAgHQAAgwcAIPoDAACrBwAw-wMAAAcAEPwDAACrBwAw_wNAALQGACGABEAAtAYAIYwEAQAAAAGnBAEAvQYAIb0ECACaBwAhvgQIAJoHACG_BAIAmwcAIcAECACaBwAhwQQIAJoHACHCBAgAmgcAIcMEAgCbBwAhxAQIAJoHACHFBAgAmgcAIcYECACaBwAh4AQBALIGACGSBQEAsgYAIZMFAQC9BgAhlAUBAL0GACGVBQEAvQYAIZYFQAC0BgAhlwVAAP8GACEDAAAABwAgAQAACAAwAgAACQAgAQAAAAMAICkIAACcBwAgDAAA3QYAIBMAANcGACAYAACpBwAgGwAAqgcAIPoDAACoBwAw-wMAAAwAEPwDAACoBwAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhpwQBAL0GACGpBAIAswYAIbYEAQCyBgAhuAQBAL0GACG6BAEAvQYAIbsEAQC9BgAhvAQBAL0GACG9BAgAmgcAIb4ECACaBwAhvwQCAJsHACHABAgAmgcAIcEECACaBwAhwgQIAJoHACHDBAIAmwcAIcQECACaBwAhxQQIAJoHACHGBAgAmgcAIfMEAQC9BgAhgwUBAL0GACGEBQEAvQYAIYUFAQC9BgAhhgUBAL0GACGHBQEAvQYAIYgFCADHBgAhiQUIAMcGACGKBQgAxwYAIYsFCADHBgAhjAUIAMcGACGNBQgAxwYAIY4FCADHBgAhGggAAIkMACAMAADoCAAgEwAAtwgAIBgAAI4MACAbAAD_CwAgpwQAALsHACC4BAAAuwcAILoEAAC7BwAguwQAALsHACC8BAAAuwcAIL0EAAC7BwAgvgQAALsHACC_BAAAuwcAIMAEAAC7BwAgwQQAALsHACDCBAAAuwcAIMMEAAC7BwAgxAQAALsHACDFBAAAuwcAIMYEAAC7BwAg8wQAALsHACCDBQAAuwcAIIQFAAC7BwAghQUAALsHACCGBQAAuwcAIIcFAAC7BwAgKQgAAJwHACAMAADdBgAgEwAA1wYAIBgAAKkHACAbAACqBwAg-gMAAKgHADD7AwAADAAQ_AMAAKgHADD_A0AAtAYAIYAEQAC0BgAhjAQBAAAAAacEAQC9BgAhqQQCALMGACG2BAEAsgYAIbgEAQC9BgAhugQBAL0GACG7BAEAvQYAIbwEAQC9BgAhvQQIAJoHACG-BAgAmgcAIb8EAgCbBwAhwAQIAJoHACHBBAgAmgcAIcIECACaBwAhwwQCAJsHACHEBAgAmgcAIcUECACaBwAhxgQIAJoHACHzBAEAvQYAIYMFAQC9BgAhhAUBAL0GACGFBQEAvQYAIYYFAQC9BgAhhwUBAL0GACGIBQgAxwYAIYkFCADHBgAhigUIAMcGACGLBQgAxwYAIYwFCADHBgAhjQUIAMcGACGOBQgAxwYAIQMAAAAMACABAAANADACAAAOACAVCAAAnAcAIA0AAKUHACAVAACmBwAgFwAApwcAIPoDAACkBwAw-wMAABAAEPwDAACkBwAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhpwQBAL0GACG0BAEAsgYAIbYEAQCyBgAhtwQBAL0GACHJBEAA_wYAIdkEAQCyBgAh2gQBALIGACHbBEAA_wYAIdwEQAD_BgAh3QQIAMcGACHeBAEAvQYAIQoIAACJDAAgDQAAigwAIBUAAIwMACAXAACNDAAgpwQAALsHACC3BAAAuwcAIMkEAAC7BwAg2wQAALsHACDcBAAAuwcAIN4EAAC7BwAgFQgAAJwHACANAAClBwAgFQAApgcAIBcAAKcHACD6AwAApAcAMPsDAAAQABD8AwAApAcAMP8DQAC0BgAhgARAALQGACGMBAEAAAABpwQBAL0GACG0BAEAsgYAIbYEAQCyBgAhtwQBAL0GACHJBEAA_wYAIdkEAQAAAAHaBAEAsgYAIdsEQAD_BgAh3ARAAP8GACHdBAgAxwYAId4EAQC9BgAhAwAAABAAIAEAABEAMAIAABIAIAMAAAAMACABAAANADACAAAOACAOBwAAowcAIAgAAJwHACD6AwAAogcAMPsDAAAVABD8AwAAogcAMP8DQAC0BgAhjAQBALIGACGiBAEAsgYAIbYEAQCyBgAh6wQBALIGACHsBAgAxwYAIe0ECADHBgAh7gQIAMcGACHvBAgAxwYAIQEAAAAVACACBwAAiwwAIAgAAIkMACAOBwAAowcAIAgAAJwHACD6AwAAogcAMPsDAAAVABD8AwAAogcAMP8DQAC0BgAhjAQBAAAAAaIEAQCyBgAhtgQBAAAAAesEAQCyBgAh7AQIAMcGACHtBAgAxwYAIe4ECADHBgAh7wQIAMcGACEDAAAAFQAgAQAAFwAwAgAAGAAgDgcAAKAHACAIAAChBwAg-gMAAJ8HADD7AwAAGgAQ_AMAAJ8HADD_A0AAtAYAIYwEAQCyBgAhogQBAL0GACGjBAgAxwYAIaQEAQCyBgAhpQRAALQGACGmBAEAvQYAIacEAQC9BgAhtgQBAL0GACEGBwAAiwwAIAgAAIkMACCiBAAAuwcAIKYEAAC7BwAgpwQAALsHACC2BAAAuwcAIA4HAACgBwAgCAAAoQcAIPoDAACfBwAw-wMAABoAEPwDAACfBwAw_wNAALQGACGMBAEAAAABogQBAL0GACGjBAgAxwYAIaQEAQCyBgAhpQRAALQGACGmBAEAvQYAIacEAQC9BgAhtgQBAL0GACEDAAAAGgAgAQAAGwAwAgAAHAAgFQMAAPwGACAGAACABwAgCQAAgQcAIPoDAAD-BgAw-wMAAB4AEPwDAAD-BgAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhpwQBAL0GACGsBAEAsgYAIa8EQAC0BgAhsARAAP8GACGxBAgAxwYAIbMECADHBgAhtAQBALIGACHgBAEAsgYAIe0ECADHBgAh8AQIAMcGACHxBAgAxwYAIfIECADHBgAhAQAAAB4AIBcDAAD8BgAgBQAAgwcAIAkAAIEHACALAACEBwAgDAAA3QYAIBMAANcGACD6AwAAggcAMPsDAAAgABD8AwAAggcAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIacEAQC9BgAhsQQIAMcGACGyBAgAxwYAIbMECADHBgAhtAQBALIGACHHBEAAtAYAIeAEAQCyBgAhjAUIAMcGACGPBQEAsgYAIZAFQAD_BgAhkQUIAMcGACEBAAAAIAAgAQAAABUAIAEAAAAaACADAAAAEAAgAQAAEQAwAgAAEgAgJQgAAJwHACANAACdBwAgDwAAngcAIBIAAJcHACD6AwAAmQcAMPsDAAAlABD8AwAAmQcAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIacEAQC9BgAhqQQCALMGACGqBAgAxwYAIasECADHBgAhrgQBAL0GACG0BAEAsgYAIbUEAQCyBgAhtgQBALIGACG3BAEAsgYAIbgEAQC9BgAhuQQBAL0GACG6BAEAvQYAIbsEAQC9BgAhvAQBAL0GACG9BAgAmgcAIb4ECACaBwAhvwQCAJsHACHABAgAmgcAIcEECACaBwAhwgQIAJoHACHDBAIAmwcAIcQECACaBwAhxQQIAJoHACHGBAgAmgcAIccEQAD_BgAhyARAAP8GACHJBEAA_wYAIRgIAACJDAAgDQAAigwAIA8AAIYMACASAACHDAAgpwQAALsHACCuBAAAuwcAILgEAAC7BwAguQQAALsHACC6BAAAuwcAILsEAAC7BwAgvAQAALsHACC9BAAAuwcAIL4EAAC7BwAgvwQAALsHACDABAAAuwcAIMEEAAC7BwAgwgQAALsHACDDBAAAuwcAIMQEAAC7BwAgxQQAALsHACDGBAAAuwcAIMcEAAC7BwAgyAQAALsHACDJBAAAuwcAICUIAACcBwAgDQAAnQcAIA8AAJ4HACASAACXBwAg-gMAAJkHADD7AwAAJQAQ_AMAAJkHADD_A0AAtAYAIYAEQAC0BgAhjAQBAAAAAacEAQC9BgAhqQQCALMGACGqBAgAxwYAIasECADHBgAhrgQBAL0GACG0BAEAsgYAIbUEAQAAAAG2BAEAsgYAIbcEAQCyBgAhuAQBAL0GACG5BAEAvQYAIboEAQC9BgAhuwQBAL0GACG8BAEAvQYAIb0ECACaBwAhvgQIAJoHACG_BAIAmwcAIcAECACaBwAhwQQIAJoHACHCBAgAmgcAIcMEAgCbBwAhxAQIAJoHACHFBAgAmgcAIcYECACaBwAhxwRAAP8GACHIBEAA_wYAIckEQAD_BgAhAwAAACUAIAEAACYAMAIAACcAIBAOAADXBgAgEQAA2AYAIPoDAADWBgAw-wMAACkAEPwDAADWBgAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhpwQBAL0GACHKBAEAsgYAIcsEAQC9BgAhzAQBAL0GACHNBAEAvQYAIc4EAQC9BgAhzwQBAL0GACHQBCAAyAYAIQEAAAApACADAAAAJQAgAQAAJgAwAgAAJwAgEwkAAJgHACAOAACXBwAgDwAAlgcAIPoDAACVBwAw-wMAACwAEPwDAACVBwAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhpwQBAL0GACGsBAEAsgYAIa0EAQCyBgAhrgQBALIGACGvBEAAtAYAIbAEQAD_BgAhsQQIAMcGACGyBAgAxwYAIbMECADHBgAhtAQBALIGACEFCQAAiAwAIA4AAIcMACAPAACGDAAgpwQAALsHACCwBAAAuwcAIBQJAACYBwAgDgAAlwcAIA8AAJYHACD6AwAAlQcAMPsDAAAsABD8AwAAlQcAMP8DQAC0BgAhgARAALQGACGMBAEAAAABpwQBAL0GACGsBAEAAAABrQQBALIGACGuBAEAsgYAIa8EQAC0BgAhsARAAP8GACGxBAgAxwYAIbIECADHBgAhswQIAMcGACG0BAEAsgYAIbAFAACUBwAgAwAAACwAIAEAAC0AMAIAAC4AIAsHAACQBwAgEAAAkwcAIPoDAACSBwAw-wMAADAAEPwDAACSBwAwjAQBALIGACGiBAEAsgYAIagEAQCyBgAhqQQCALMGACGqBAgAxwYAIasECADHBgAhAgcAAIQMACAQAACFDAAgDAcAAJAHACAQAACTBwAg-gMAAJIHADD7AwAAMAAQ_AMAAJIHADCMBAEAAAABogQBALIGACGoBAEAsgYAIakEAgCzBgAhqgQIAMcGACGrBAgAxwYAIa8FAACRBwAgAwAAADAAIAEAADEAMAIAADIAIAwHAACQBwAg-gMAAI8HADD7AwAANAAQ_AMAAI8HADD_A0AAtAYAIYwEAQCyBgAhogQBALIGACGjBAgAxwYAIaQEAQCyBgAhpQRAALQGACGmBAEAvQYAIacEAQC9BgAhAwcAAIQMACCmBAAAuwcAIKcEAAC7BwAgDAcAAJAHACD6AwAAjwcAMPsDAAA0ABD8AwAAjwcAMP8DQAC0BgAhjAQBAAAAAaIEAQCyBgAhowQIAMcGACGkBAEAsgYAIaUEQAC0BgAhpgQBAL0GACGnBAEAvQYAIQMAAAA0ACABAAA1ADACAAA2ACABAAAAMAAgAQAAADQAIAEAAAAlACABAAAALAAgAwAAADAAIAEAADEAMAIAADIAIAEAAAAwACADAAAAGgAgAQAAGwAwAgAAHAAgAQAAAAwAIAEAAAAQACABAAAAJQAgAQAAABoAIAEAAAAMACADAAAAEAAgAQAAEQAwAgAAEgAgAQAAABAAIAoWAACOBwAg-gMAAI0HADD7AwAARgAQ_AMAAI0HADCMBAEAsgYAIdQEAQCyBgAh1QQBAL0GACHWBAEAsgYAIdcEAQC9BgAh2ARAALQGACEDFgAAgwwAINUEAAC7BwAg1wQAALsHACAKFgAAjgcAIPoDAACNBwAw-wMAAEYAEPwDAACNBwAwjAQBAAAAAdQEAQCyBgAh1QQBAL0GACHWBAEAsgYAIdcEAQC9BgAh2ARAALQGACEDAAAARgAgAQAARwAwAgAASAAgAQAAAEYAIAMAAAAlACABAAAmADACAAAnACABAAAABwAgFA4AAOgGACAaAACIBwAgHAAAjAcAIB0AAIMHACD6AwAAiwcAMPsDAABNABD8AwAAiwcAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIdAEIADIBgAh9wQBALIGACH5BAEAsgYAIfoEAQCyBgAh-wQBALIGACH8BAgAxwYAIf0ECADHBgAh_gQCALMGACH_BAIAswYAIYAFAgCzBgAhAQAAAE0AIAQOAADJCQAgGgAAgAwAIBwAAIIMACAdAAD9CwAgFQ4AAOgGACAaAACIBwAgHAAAjAcAIB0AAIMHACD6AwAAiwcAMPsDAABNABD8AwAAiwcAMP8DQAC0BgAhgARAALQGACGMBAEAAAAB0AQgAMgGACH3BAEAsgYAIfkEAQCyBgAh-gQBALIGACH7BAEAsgYAIfwECADHBgAh_QQIAMcGACH-BAIAswYAIf8EAgCzBgAhgAUCALMGACGuBQAAigcAIAMAAABNACABAABPADACAABQACATDwAAiQcAIBoAAIgHACAbAACGBwAg-gMAAIcHADD7AwAAUgAQ_AMAAIcHADD_A0AAtAYAIYAEQAC0BgAhjAQBALIGACGnBAEAvQYAIakEAgCzBgAhqgQIAMcGACGrBAgAxwYAIa0EAQC9BgAhrgQBALIGACG1BAEAsgYAIfMEAQCyBgAh9wQBALIGACH4BEAAtAYAIQUPAACBDAAgGgAAgAwAIBsAAP8LACCnBAAAuwcAIK0EAAC7BwAgEw8AAIkHACAaAACIBwAgGwAAhgcAIPoDAACHBwAw-wMAAFIAEPwDAACHBwAw_wNAALQGACGABEAAtAYAIYwEAQAAAAGnBAEAvQYAIakEAgCzBgAhqgQIAMcGACGrBAgAxwYAIa0EAQC9BgAhrgQBALIGACG1BAEAAAAB8wQBALIGACH3BAEAsgYAIfgEQAC0BgAhAwAAAFIAIAEAAFMAMAIAAFQAIAMAAABSACABAABTADACAABUACABAAAAUgAgAQAAAE0AIAEAAABSACALGwAAhgcAIPoDAACFBwAw-wMAAFoAEPwDAACFBwAw_wNAALQGACGMBAEAsgYAIakEAgCzBgAh8wQBALIGACH0BAEAsgYAIfUEAQC9BgAh9gQBAL0GACEDGwAA_wsAIPUEAAC7BwAg9gQAALsHACALGwAAhgcAIPoDAACFBwAw-wMAAFoAEPwDAACFBwAw_wNAALQGACGMBAEAAAABqQQCALMGACHzBAEAsgYAIfQEAQCyBgAh9QQBAL0GACH2BAEAvQYAIQMAAABaACABAABbADACAABcACADAAAADAAgAQAADQAwAgAADgAgAwAAAFIAIAEAAFMAMAIAAFQAIAEAAABaACABAAAADAAgAQAAAFIAIAEAAAAQACABAAAAJQAgAQAAAAwAIAEAAAAHACADAAAABwAgAQAACAAwAgAACQAgCAMAAPoLACAFAAD9CwAgCQAA_AsAIAsAAP4LACAMAADoCAAgEwAAtwgAIKcEAAC7BwAgkAUAALsHACAXAwAA_AYAIAUAAIMHACAJAACBBwAgCwAAhAcAIAwAAN0GACATAADXBgAg-gMAAIIHADD7AwAAIAAQ_AMAAIIHADD_A0AAtAYAIYAEQAC0BgAhjAQBAAAAAacEAQC9BgAhsQQIAMcGACGyBAgAxwYAIbMECADHBgAhtAQBALIGACHHBEAAtAYAIeAEAQCyBgAhjAUIAMcGACGPBQEAAAABkAVAAP8GACGRBQgAxwYAIQMAAAAgACABAABoADACAABpACAFAwAA-gsAIAYAAPsLACAJAAD8CwAgpwQAALsHACCwBAAAuwcAIBUDAAD8BgAgBgAAgAcAIAkAAIEHACD6AwAA_gYAMPsDAAAeABD8AwAA_gYAMP8DQAC0BgAhgARAALQGACGMBAEAAAABpwQBAL0GACGsBAEAAAABrwRAALQGACGwBEAA_wYAIbEECADHBgAhswQIAMcGACG0BAEAsgYAIeAEAQCyBgAh7QQIAMcGACHwBAgAxwYAIfEECADHBgAh8gQIAMcGACEDAAAAHgAgAQAAawAwAgAAbAAgDwMAAPwGACD6AwAA_QYAMPsDAABuABD8AwAA_QYAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIacEAQC9BgAhtAQBALIGACHfBAEAsgYAIeAEAQCyBgAh4QRAALQGACHiBEAAtAYAIeMEAQCyBgAh5AQBAL0GACEDAwAA-gsAIKcEAAC7BwAg5AQAALsHACAPAwAA_AYAIPoDAAD9BgAw-wMAAG4AEPwDAAD9BgAw_wNAALQGACGABEAAtAYAIYwEAQAAAAGnBAEAvQYAIbQEAQCyBgAh3wQBAAAAAeAEAQCyBgAh4QRAALQGACHiBEAAtAYAIeMEAQCyBgAh5AQBAL0GACEDAAAAbgAgAQAAbwAwAgAAcAAgCgMAAPwGACD6AwAA-wYAMPsDAAByABD8AwAA-wYAMP0DAQCyBgAh_wNAALQGACGMBAEAsgYAIccEQAC0BgAh4AQBALIGACGqBQIAswYAIQEDAAD6CwAgCwMAAPwGACD6AwAA-wYAMPsDAAByABD8AwAA-wYAMP0DAQCyBgAh_wNAALQGACGMBAEAAAABxwRAALQGACHgBAEAsgYAIaoFAgCzBgAhrQUAAPoGACADAAAAcgAgAQAAcwAwAgAAdAAgAQAAAAMAIAEAAAAHACABAAAAIAAgAQAAAB4AIAEAAABuACABAAAAcgAgAQAAAAEAIBMGAAD2BgAgEQAA9wYAIB4AAPUGACAfAAD0BgAgIAAA-AYAICEAAPkGACD6AwAA8wYAMPsDAAB9ABD8AwAA8wYAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIacEAQC9BgAhygQBALIGACHMBAEAsgYAIc0EAQC9BgAhzgQBAL0GACGrBQEAvQYAIawFAQC9BgAhCwYAAPYLACARAAD3CwAgHgAA9QsAIB8AAPQLACAgAAD4CwAgIQAA-QsAIKcEAAC7BwAgzQQAALsHACDOBAAAuwcAIKsFAAC7BwAgrAUAALsHACADAAAAfQAgAQAAfgAwAgAAAQAgAwAAAH0AIAEAAH4AMAIAAAEAIAMAAAB9ACABAAB-ADACAAABACAQBgAA8AsAIBEAAPELACAeAADvCwAgHwAA7gsAICAAAPILACAhAADzCwAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAcoEAQAAAAHMBAEAAAABzQQBAAAAAc4EAQAAAAGrBQEAAAABrAUBAAAAAQEnAACCAQAgCv8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAHKBAEAAAABzAQBAAAAAc0EAQAAAAHOBAEAAAABqwUBAAAAAawFAQAAAAEBJwAAhAEAMAEnAACEAQAwEAYAAKULACARAACmCwAgHgAApAsAIB8AAKMLACAgAACnCwAgIQAAqAsAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhygQBALMHACHMBAEAswcAIc0EAQC_BwAhzgQBAL8HACGrBQEAvwcAIawFAQC_BwAhAgAAAAEAICcAAIcBACAK_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACHKBAEAswcAIcwEAQCzBwAhzQQBAL8HACHOBAEAvwcAIasFAQC_BwAhrAUBAL8HACECAAAAfQAgJwAAiQEAIAIAAAB9ACAnAACJAQAgAwAAAAEAIC4AAIIBACAvAACHAQAgAQAAAAEAIAEAAAB9ACAICgAAoAsAIDQAAKILACA1AAChCwAgpwQAALsHACDNBAAAuwcAIM4EAAC7BwAgqwUAALsHACCsBQAAuwcAIA36AwAA8gYAMPsDAACQAQAQ_AMAAPIGADD_A0AAqQYAIYAEQACpBgAhjAQBAKcGACGnBAEAuAYAIcoEAQCnBgAhzAQBAKcGACHNBAEAuAYAIc4EAQC4BgAhqwUBALgGACGsBQEAuAYAIQMAAAB9ACABAACPAQAwMwAAkAEAIAMAAAB9ACABAAB-ADACAAABACABAAAAdAAgAQAAAHQAIAMAAAByACABAABzADACAAB0ACADAAAAcgAgAQAAcwAwAgAAdAAgAwAAAHIAIAEAAHMAMAIAAHQAIAcDAACfCwAg_QMBAAAAAf8DQAAAAAGMBAEAAAABxwRAAAAAAeAEAQAAAAGqBQIAAAABAScAAJgBACAG_QMBAAAAAf8DQAAAAAGMBAEAAAABxwRAAAAAAeAEAQAAAAGqBQIAAAABAScAAJoBADABJwAAmgEAMAcDAACeCwAg_QMBALMHACH_A0AAtQcAIYwEAQCzBwAhxwRAALUHACHgBAEAswcAIaoFAgC0BwAhAgAAAHQAICcAAJ0BACAG_QMBALMHACH_A0AAtQcAIYwEAQCzBwAhxwRAALUHACHgBAEAswcAIaoFAgC0BwAhAgAAAHIAICcAAJ8BACACAAAAcgAgJwAAnwEAIAMAAAB0ACAuAACYAQAgLwAAnQEAIAEAAAB0ACABAAAAcgAgBQoAAJkLACA0AACcCwAgNQAAmwsAIEYAAJoLACBHAACdCwAgCfoDAADxBgAw-wMAAKYBABD8AwAA8QYAMP0DAQCnBgAh_wNAAKkGACGMBAEApwYAIccEQACpBgAh4AQBAKcGACGqBQIAqAYAIQMAAAByACABAAClAQAwMwAApgEAIAMAAAByACABAABzADACAAB0ACABAAAABQAgAQAAAAUAIAMAAAADACABAAAEADACAAAFACADAAAAAwAgAQAABAAwAgAABQAgAwAAAAMAIAEAAAQAMAIAAAUAICIDAACXCwAgHgAAmAsAIP8DQAAAAAGABEAAAAABjAQBAAAAAb0ECAAAAAG-BAgAAAABvwQCAAAAAcAECAAAAAHBBAgAAAABwgQIAAAAAcMEAgAAAAHEBAgAAAABxQQIAAAAAcYECAAAAAHgBAEAAAABmAVAAAAAAZkFAQAAAAGaBQEAAAABmwUBAAAAAZwFAQAAAAGdBQEAAAABngUBAAAAAZ8FAQAAAAGgBQEAAAABoQUBAAAAAaIFAQAAAAGjBQgAAAABpAUIAAAAAaUFAQAAAAGmBQEAAAABpwUBAAAAAagFAQAAAAGpBUAAAAABAScAAK4BACAg_wNAAAAAAYAEQAAAAAGMBAEAAAABvQQIAAAAAb4ECAAAAAG_BAIAAAABwAQIAAAAAcEECAAAAAHCBAgAAAABwwQCAAAAAcQECAAAAAHFBAgAAAABxgQIAAAAAeAEAQAAAAGYBUAAAAABmQUBAAAAAZoFAQAAAAGbBQEAAAABnAUBAAAAAZ0FAQAAAAGeBQEAAAABnwUBAAAAAaAFAQAAAAGhBQEAAAABogUBAAAAAaMFCAAAAAGkBQgAAAABpQUBAAAAAaYFAQAAAAGnBQEAAAABqAUBAAAAAakFQAAAAAEBJwAAsAEAMAEnAACwAQAwIgMAAIkLACAeAACKCwAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAhvQQIAIUIACG-BAgAhQgAIb8EAgCGCAAhwAQIAIUIACHBBAgAhQgAIcIECACFCAAhwwQCAIYIACHEBAgAhQgAIcUECACFCAAhxgQIAIUIACHgBAEAswcAIZgFQAC1BwAhmQUBAL8HACGaBQEAvwcAIZsFAQC_BwAhnAUBAL8HACGdBQEAvwcAIZ4FAQC_BwAhnwUBAL8HACGgBQEAvwcAIaEFAQC_BwAhogUBAL8HACGjBQgAhQgAIaQFCACFCAAhpQUBAL8HACGmBQEAvwcAIacFAQC_BwAhqAUBAL8HACGpBUAA4QcAIQIAAAAFACAnAACzAQAgIP8DQAC1BwAhgARAALUHACGMBAEAswcAIb0ECACFCAAhvgQIAIUIACG_BAIAhggAIcAECACFCAAhwQQIAIUIACHCBAgAhQgAIcMEAgCGCAAhxAQIAIUIACHFBAgAhQgAIcYECACFCAAh4AQBALMHACGYBUAAtQcAIZkFAQC_BwAhmgUBAL8HACGbBQEAvwcAIZwFAQC_BwAhnQUBAL8HACGeBQEAvwcAIZ8FAQC_BwAhoAUBAL8HACGhBQEAvwcAIaIFAQC_BwAhowUIAIUIACGkBQgAhQgAIaUFAQC_BwAhpgUBAL8HACGnBQEAvwcAIagFAQC_BwAhqQVAAOEHACECAAAAAwAgJwAAtQEAIAIAAAADACAnAAC1AQAgAwAAAAUAIC4AAK4BACAvAACzAQAgAQAAAAUAIAEAAAADACAgCgAAhAsAIDQAAIcLACA1AACGCwAgRgAAhQsAIEcAAIgLACC9BAAAuwcAIL4EAAC7BwAgvwQAALsHACDABAAAuwcAIMEEAAC7BwAgwgQAALsHACDDBAAAuwcAIMQEAAC7BwAgxQQAALsHACDGBAAAuwcAIJkFAAC7BwAgmgUAALsHACCbBQAAuwcAIJwFAAC7BwAgnQUAALsHACCeBQAAuwcAIJ8FAAC7BwAgoAUAALsHACChBQAAuwcAIKIFAAC7BwAgowUAALsHACCkBQAAuwcAIKUFAAC7BwAgpgUAALsHACCnBQAAuwcAIKgFAAC7BwAgqQUAALsHACAj-gMAAPAGADD7AwAAvAEAEPwDAADwBgAw_wNAAKkGACGABEAAqQYAIYwEAQCnBgAhvQQIANAGACG-BAgA0AYAIb8EAgDRBgAhwAQIANAGACHBBAgA0AYAIcIECADQBgAhwwQCANEGACHEBAgA0AYAIcUECADQBgAhxgQIANAGACHgBAEApwYAIZgFQACpBgAhmQUBALgGACGaBQEAuAYAIZsFAQC4BgAhnAUBALgGACGdBQEAuAYAIZ4FAQC4BgAhnwUBALgGACGgBQEAuAYAIaEFAQC4BgAhogUBALgGACGjBQgA0AYAIaQFCADQBgAhpQUBALgGACGmBQEAuAYAIacFAQC4BgAhqAUBALgGACGpBUAAzAYAIQMAAAADACABAAC7AQAwMwAAvAEAIAMAAAADACABAAAEADACAAAFACABAAAACQAgAQAAAAkAIAMAAAAHACABAAAIADACAAAJACADAAAABwAgAQAACAAwAgAACQAgAwAAAAcAIAEAAAgAMAIAAAkAIBgDAACBCwAgBAAAggsAIB0AAIMLACD_A0AAAAABgARAAAAAAYwEAQAAAAGnBAEAAAABvQQIAAAAAb4ECAAAAAG_BAIAAAABwAQIAAAAAcEECAAAAAHCBAgAAAABwwQCAAAAAcQECAAAAAHFBAgAAAABxgQIAAAAAeAEAQAAAAGSBQEAAAABkwUBAAAAAZQFAQAAAAGVBQEAAAABlgVAAAAAAZcFQAAAAAEBJwAAxAEAIBX_A0AAAAABgARAAAAAAYwEAQAAAAGnBAEAAAABvQQIAAAAAb4ECAAAAAG_BAIAAAABwAQIAAAAAcEECAAAAAHCBAgAAAABwwQCAAAAAcQECAAAAAHFBAgAAAABxgQIAAAAAeAEAQAAAAGSBQEAAAABkwUBAAAAAZQFAQAAAAGVBQEAAAABlgVAAAAAAZcFQAAAAAEBJwAAxgEAMAEnAADGAQAwAQAAAAMAIBgDAAD1CgAgBAAA9goAIB0AAPcKACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIb0ECACFCAAhvgQIAIUIACG_BAIAhggAIcAECACFCAAhwQQIAIUIACHCBAgAhQgAIcMEAgCGCAAhxAQIAIUIACHFBAgAhQgAIcYECACFCAAh4AQBALMHACGSBQEAswcAIZMFAQC_BwAhlAUBAL8HACGVBQEAvwcAIZYFQAC1BwAhlwVAAOEHACECAAAACQAgJwAAygEAIBX_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIb0ECACFCAAhvgQIAIUIACG_BAIAhggAIcAECACFCAAhwQQIAIUIACHCBAgAhQgAIcMEAgCGCAAhxAQIAIUIACHFBAgAhQgAIcYECACFCAAh4AQBALMHACGSBQEAswcAIZMFAQC_BwAhlAUBAL8HACGVBQEAvwcAIZYFQAC1BwAhlwVAAOEHACECAAAABwAgJwAAzAEAIAIAAAAHACAnAADMAQAgAQAAAAMAIAMAAAAJACAuAADEAQAgLwAAygEAIAEAAAAJACABAAAABwAgFAoAAPAKACA0AADzCgAgNQAA8goAIEYAAPEKACBHAAD0CgAgpwQAALsHACC9BAAAuwcAIL4EAAC7BwAgvwQAALsHACDABAAAuwcAIMEEAAC7BwAgwgQAALsHACDDBAAAuwcAIMQEAAC7BwAgxQQAALsHACDGBAAAuwcAIJMFAAC7BwAglAUAALsHACCVBQAAuwcAIJcFAAC7BwAgGPoDAADvBgAw-wMAANQBABD8AwAA7wYAMP8DQACpBgAhgARAAKkGACGMBAEApwYAIacEAQC4BgAhvQQIANAGACG-BAgA0AYAIb8EAgDRBgAhwAQIANAGACHBBAgA0AYAIcIECADQBgAhwwQCANEGACHEBAgA0AYAIcUECADQBgAhxgQIANAGACHgBAEApwYAIZIFAQCnBgAhkwUBALgGACGUBQEAuAYAIZUFAQC4BgAhlgVAAKkGACGXBUAAzAYAIQMAAAAHACABAADTAQAwMwAA1AEAIAMAAAAHACABAAAIADACAAAJACABAAAAaQAgAQAAAGkAIAMAAAAgACABAABoADACAABpACADAAAAIAAgAQAAaAAwAgAAaQAgAwAAACAAIAEAAGgAMAIAAGkAIBQDAADqCgAgBQAA6woAIAkAAO8KACALAADsCgAgDAAA7QoAIBMAAO4KACD_A0AAAAABgARAAAAAAYwEAQAAAAGnBAEAAAABsQQIAAAAAbIECAAAAAGzBAgAAAABtAQBAAAAAccEQAAAAAHgBAEAAAABjAUIAAAAAY8FAQAAAAGQBUAAAAABkQUIAAAAAQEnAADcAQAgDv8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGxBAgAAAABsgQIAAAAAbMECAAAAAG0BAEAAAABxwRAAAAAAeAEAQAAAAGMBQgAAAABjwUBAAAAAZAFQAAAAAGRBQgAAAABAScAAN4BADABJwAA3gEAMBQDAAC7CgAgBQAAvAoAIAkAAMAKACALAAC9CgAgDAAAvgoAIBMAAL8KACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIbEECADKBwAhsgQIAMoHACGzBAgAygcAIbQEAQCzBwAhxwRAALUHACHgBAEAswcAIYwFCADKBwAhjwUBALMHACGQBUAA4QcAIZEFCADKBwAhAgAAAGkAICcAAOEBACAO_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACGxBAgAygcAIbIECADKBwAhswQIAMoHACG0BAEAswcAIccEQAC1BwAh4AQBALMHACGMBQgAygcAIY8FAQCzBwAhkAVAAOEHACGRBQgAygcAIQIAAAAgACAnAADjAQAgAgAAACAAICcAAOMBACADAAAAaQAgLgAA3AEAIC8AAOEBACABAAAAaQAgAQAAACAAIAcKAAC2CgAgNAAAuQoAIDUAALgKACBGAAC3CgAgRwAAugoAIKcEAAC7BwAgkAUAALsHACAR-gMAAO4GADD7AwAA6gEAEPwDAADuBgAw_wNAAKkGACGABEAAqQYAIYwEAQCnBgAhpwQBALgGACGxBAgAwQYAIbIECADBBgAhswQIAMEGACG0BAEApwYAIccEQACpBgAh4AQBAKcGACGMBQgAwQYAIY8FAQCnBgAhkAVAAMwGACGRBQgAwQYAIQMAAAAgACABAADpAQAwMwAA6gEAIAMAAAAgACABAABoADACAABpACABAAAADgAgAQAAAA4AIAMAAAAMACABAAANADACAAAOACADAAAADAAgAQAADQAwAgAADgAgAwAAAAwAIAEAAA0AMAIAAA4AICYIAACACgAgDAAA_gkAIBMAAP8JACAYAACBCgAgGwAAtQoAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGpBAIAAAABtgQBAAAAAbgEAQAAAAG6BAEAAAABuwQBAAAAAbwEAQAAAAG9BAgAAAABvgQIAAAAAb8EAgAAAAHABAgAAAABwQQIAAAAAcIECAAAAAHDBAIAAAABxAQIAAAAAcUECAAAAAHGBAgAAAAB8wQBAAAAAYMFAQAAAAGEBQEAAAABhQUBAAAAAYYFAQAAAAGHBQEAAAABiAUIAAAAAYkFCAAAAAGKBQgAAAABiwUIAAAAAYwFCAAAAAGNBQgAAAABjgUIAAAAAQEnAADyAQAgIf8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGpBAIAAAABtgQBAAAAAbgEAQAAAAG6BAEAAAABuwQBAAAAAbwEAQAAAAG9BAgAAAABvgQIAAAAAb8EAgAAAAHABAgAAAABwQQIAAAAAcIECAAAAAHDBAIAAAABxAQIAAAAAcUECAAAAAHGBAgAAAAB8wQBAAAAAYMFAQAAAAGEBQEAAAABhQUBAAAAAYYFAQAAAAGHBQEAAAABiAUIAAAAAYkFCAAAAAGKBQgAAAABiwUIAAAAAYwFCAAAAAGNBQgAAAABjgUIAAAAAQEnAAD0AQAwAScAAPQBADABAAAABwAgAQAAAE0AICYIAADpCQAgDAAA5wkAIBMAAOgJACAYAADqCQAgGwAAtAoAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhqQQCALQHACG2BAEAswcAIbgEAQC_BwAhugQBAL8HACG7BAEAvwcAIbwEAQC_BwAhvQQIAIUIACG-BAgAhQgAIb8EAgCGCAAhwAQIAIUIACHBBAgAhQgAIcIECACFCAAhwwQCAIYIACHEBAgAhQgAIcUECACFCAAhxgQIAIUIACHzBAEAvwcAIYMFAQC_BwAhhAUBAL8HACGFBQEAvwcAIYYFAQC_BwAhhwUBAL8HACGIBQgAygcAIYkFCADKBwAhigUIAMoHACGLBQgAygcAIYwFCADKBwAhjQUIAMoHACGOBQgAygcAIQIAAAAOACAnAAD5AQAgIf8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhqQQCALQHACG2BAEAswcAIbgEAQC_BwAhugQBAL8HACG7BAEAvwcAIbwEAQC_BwAhvQQIAIUIACG-BAgAhQgAIb8EAgCGCAAhwAQIAIUIACHBBAgAhQgAIcIECACFCAAhwwQCAIYIACHEBAgAhQgAIcUECACFCAAhxgQIAIUIACHzBAEAvwcAIYMFAQC_BwAhhAUBAL8HACGFBQEAvwcAIYYFAQC_BwAhhwUBAL8HACGIBQgAygcAIYkFCADKBwAhigUIAMoHACGLBQgAygcAIYwFCADKBwAhjQUIAMoHACGOBQgAygcAIQIAAAAMACAnAAD7AQAgAgAAAAwAICcAAPsBACABAAAABwAgAQAAAE0AIAMAAAAOACAuAADyAQAgLwAA-QEAIAEAAAAOACABAAAADAAgGgoAAK8KACA0AACyCgAgNQAAsQoAIEYAALAKACBHAACzCgAgpwQAALsHACC4BAAAuwcAILoEAAC7BwAguwQAALsHACC8BAAAuwcAIL0EAAC7BwAgvgQAALsHACC_BAAAuwcAIMAEAAC7BwAgwQQAALsHACDCBAAAuwcAIMMEAAC7BwAgxAQAALsHACDFBAAAuwcAIMYEAAC7BwAg8wQAALsHACCDBQAAuwcAIIQFAAC7BwAghQUAALsHACCGBQAAuwcAIIcFAAC7BwAgJPoDAADtBgAw-wMAAIQCABD8AwAA7QYAMP8DQACpBgAhgARAAKkGACGMBAEApwYAIacEAQC4BgAhqQQCAKgGACG2BAEApwYAIbgEAQC4BgAhugQBALgGACG7BAEAuAYAIbwEAQC4BgAhvQQIANAGACG-BAgA0AYAIb8EAgDRBgAhwAQIANAGACHBBAgA0AYAIcIECADQBgAhwwQCANEGACHEBAgA0AYAIcUECADQBgAhxgQIANAGACHzBAEAuAYAIYMFAQC4BgAhhAUBALgGACGFBQEAuAYAIYYFAQC4BgAhhwUBALgGACGIBQgAwQYAIYkFCADBBgAhigUIAMEGACGLBQgAwQYAIYwFCADBBgAhjQUIAMEGACGOBQgAwQYAIQMAAAAMACABAACDAgAwMwAAhAIAIAMAAAAMACABAAANADACAAAOACALDgAA6AYAIBkAAOwGACD6AwAA6wYAMPsDAACKAgAQ_AMAAOsGADD_A0AAtAYAIYAEQAC0BgAhjAQBAAAAAdAEIADIBgAhgQUBALIGACGCBQEAsgYAIQEAAACHAgAgAQAAAIcCACALDgAA6AYAIBkAAOwGACD6AwAA6wYAMPsDAACKAgAQ_AMAAOsGADD_A0AAtAYAIYAEQAC0BgAhjAQBALIGACHQBCAAyAYAIYEFAQCyBgAhggUBALIGACECDgAAyQkAIBkAAK4KACADAAAAigIAIAEAAIsCADACAACHAgAgAwAAAIoCACABAACLAgAwAgAAhwIAIAMAAACKAgAgAQAAiwIAMAIAAIcCACAIDgAArQoAIBkAAKwKACD_A0AAAAABgARAAAAAAYwEAQAAAAHQBCAAAAABgQUBAAAAAYIFAQAAAAEBJwAAjwIAIAb_A0AAAAABgARAAAAAAYwEAQAAAAHQBCAAAAABgQUBAAAAAYIFAQAAAAEBJwAAkQIAMAEnAACRAgAwCA4AAJYKACAZAACVCgAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAh0AQgAMsHACGBBQEAswcAIYIFAQCzBwAhAgAAAIcCACAnAACUAgAgBv8DQAC1BwAhgARAALUHACGMBAEAswcAIdAEIADLBwAhgQUBALMHACGCBQEAswcAIQIAAACKAgAgJwAAlgIAIAIAAACKAgAgJwAAlgIAIAMAAACHAgAgLgAAjwIAIC8AAJQCACABAAAAhwIAIAEAAACKAgAgAwoAAJIKACA0AACUCgAgNQAAkwoAIAn6AwAA6gYAMPsDAACdAgAQ_AMAAOoGADD_A0AAqQYAIYAEQACpBgAhjAQBAKcGACHQBCAAwgYAIYEFAQCnBgAhggUBAKcGACEDAAAAigIAIAEAAJwCADAzAACdAgAgAwAAAIoCACABAACLAgAwAgAAhwIAIAEAAABQACABAAAAUAAgAwAAAE0AIAEAAE8AMAIAAFAAIAMAAABNACABAABPADACAABQACADAAAATQAgAQAATwAwAgAAUAAgEQ4AAJEKACAaAACOCgAgHAAAjwoAIB0AAJAKACD_A0AAAAABgARAAAAAAYwEAQAAAAHQBCAAAAAB9wQBAAAAAfkEAQAAAAH6BAEAAAAB-wQBAAAAAfwECAAAAAH9BAgAAAAB_gQCAAAAAf8EAgAAAAGABQIAAAABAScAAKUCACAN_wNAAAAAAYAEQAAAAAGMBAEAAAAB0AQgAAAAAfcEAQAAAAH5BAEAAAAB-gQBAAAAAfsEAQAAAAH8BAgAAAAB_QQIAAAAAf4EAgAAAAH_BAIAAAABgAUCAAAAAQEnAACnAgAwAScAAKcCADARDgAA0gkAIBoAAM8JACAcAADQCQAgHQAA0QkAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIdAEIADLBwAh9wQBALMHACH5BAEAswcAIfoEAQCzBwAh-wQBALMHACH8BAgAygcAIf0ECADKBwAh_gQCALQHACH_BAIAtAcAIYAFAgC0BwAhAgAAAFAAICcAAKoCACAN_wNAALUHACGABEAAtQcAIYwEAQCzBwAh0AQgAMsHACH3BAEAswcAIfkEAQCzBwAh-gQBALMHACH7BAEAswcAIfwECADKBwAh_QQIAMoHACH-BAIAtAcAIf8EAgC0BwAhgAUCALQHACECAAAATQAgJwAArAIAIAIAAABNACAnAACsAgAgAwAAAFAAIC4AAKUCACAvAACqAgAgAQAAAFAAIAEAAABNACAFCgAAygkAIDQAAM0JACA1AADMCQAgRgAAywkAIEcAAM4JACAQ-gMAAOkGADD7AwAAswIAEPwDAADpBgAw_wNAAKkGACGABEAAqQYAIYwEAQCnBgAh0AQgAMIGACH3BAEApwYAIfkEAQCnBgAh-gQBAKcGACH7BAEApwYAIfwECADBBgAh_QQIAMEGACH-BAIAqAYAIf8EAgCoBgAhgAUCAKgGACEDAAAATQAgAQAAsgIAMDMAALMCACADAAAATQAgAQAATwAwAgAAUAAgDw4AAOgGACD6AwAA5wYAMPsDAAC5AgAQ_AMAAOcGADD_A0AAtAYAIYAEQAC0BgAhjAQBAAAAAacEAQC9BgAhygQBALIGACHLBAEAvQYAIcwEAQC9BgAhzQQBAL0GACHOBAEAvQYAIc8EAQC9BgAh0AQgAMgGACEBAAAAtgIAIAEAAAC2AgAgDw4AAOgGACD6AwAA5wYAMPsDAAC5AgAQ_AMAAOcGADD_A0AAtAYAIYAEQAC0BgAhjAQBALIGACGnBAEAvQYAIcoEAQCyBgAhywQBAL0GACHMBAEAvQYAIc0EAQC9BgAhzgQBAL0GACHPBAEAvQYAIdAEIADIBgAhBw4AAMkJACCnBAAAuwcAIMsEAAC7BwAgzAQAALsHACDNBAAAuwcAIM4EAAC7BwAgzwQAALsHACADAAAAuQIAIAEAALoCADACAAC2AgAgAwAAALkCACABAAC6AgAwAgAAtgIAIAMAAAC5AgAgAQAAugIAMAIAALYCACAMDgAAyAkAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAHKBAEAAAABywQBAAAAAcwEAQAAAAHNBAEAAAABzgQBAAAAAc8EAQAAAAHQBCAAAAABAScAAL4CACAL_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAcoEAQAAAAHLBAEAAAABzAQBAAAAAc0EAQAAAAHOBAEAAAABzwQBAAAAAdAEIAAAAAEBJwAAwAIAMAEnAADAAgAwDA4AALsJACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIcoEAQCzBwAhywQBAL8HACHMBAEAvwcAIc0EAQC_BwAhzgQBAL8HACHPBAEAvwcAIdAEIADLBwAhAgAAALYCACAnAADDAgAgC_8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhygQBALMHACHLBAEAvwcAIcwEAQC_BwAhzQQBAL8HACHOBAEAvwcAIc8EAQC_BwAh0AQgAMsHACECAAAAuQIAICcAAMUCACACAAAAuQIAICcAAMUCACADAAAAtgIAIC4AAL4CACAvAADDAgAgAQAAALYCACABAAAAuQIAIAkKAAC4CQAgNAAAugkAIDUAALkJACCnBAAAuwcAIMsEAAC7BwAgzAQAALsHACDNBAAAuwcAIM4EAAC7BwAgzwQAALsHACAO-gMAAOYGADD7AwAAzAIAEPwDAADmBgAw_wNAAKkGACGABEAAqQYAIYwEAQCnBgAhpwQBALgGACHKBAEApwYAIcsEAQC4BgAhzAQBALgGACHNBAEAuAYAIc4EAQC4BgAhzwQBALgGACHQBCAAwgYAIQMAAAC5AgAgAQAAywIAMDMAAMwCACADAAAAuQIAIAEAALoCADACAAC2AgAgAQAAAFQAIAEAAABUACADAAAAUgAgAQAAUwAwAgAAVAAgAwAAAFIAIAEAAFMAMAIAAFQAIAMAAABSACABAABTADACAABUACAQDwAAtwkAIBoAALUJACAbAAC2CQAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAakEAgAAAAGqBAgAAAABqwQIAAAAAa0EAQAAAAGuBAEAAAABtQQBAAAAAfMEAQAAAAH3BAEAAAAB-ARAAAAAAQEnAADUAgAgDf8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGpBAIAAAABqgQIAAAAAasECAAAAAGtBAEAAAABrgQBAAAAAbUEAQAAAAHzBAEAAAAB9wQBAAAAAfgEQAAAAAEBJwAA1gIAMAEnAADWAgAwEA8AALQJACAaAACyCQAgGwAAswkAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhqQQCALQHACGqBAgAygcAIasECADKBwAhrQQBAL8HACGuBAEAswcAIbUEAQCzBwAh8wQBALMHACH3BAEAswcAIfgEQAC1BwAhAgAAAFQAICcAANkCACAN_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACGpBAIAtAcAIaoECADKBwAhqwQIAMoHACGtBAEAvwcAIa4EAQCzBwAhtQQBALMHACHzBAEAswcAIfcEAQCzBwAh-ARAALUHACECAAAAUgAgJwAA2wIAIAIAAABSACAnAADbAgAgAwAAAFQAIC4AANQCACAvAADZAgAgAQAAAFQAIAEAAABSACAHCgAArQkAIDQAALAJACA1AACvCQAgRgAArgkAIEcAALEJACCnBAAAuwcAIK0EAAC7BwAgEPoDAADlBgAw-wMAAOICABD8AwAA5QYAMP8DQACpBgAhgARAAKkGACGMBAEApwYAIacEAQC4BgAhqQQCAKgGACGqBAgAwQYAIasECADBBgAhrQQBALgGACGuBAEApwYAIbUEAQCnBgAh8wQBAKcGACH3BAEApwYAIfgEQACpBgAhAwAAAFIAIAEAAOECADAzAADiAgAgAwAAAFIAIAEAAFMAMAIAAFQAIAEAAABcACABAAAAXAAgAwAAAFoAIAEAAFsAMAIAAFwAIAMAAABaACABAABbADACAABcACADAAAAWgAgAQAAWwAwAgAAXAAgCBsAAKwJACD_A0AAAAABjAQBAAAAAakEAgAAAAHzBAEAAAAB9AQBAAAAAfUEAQAAAAH2BAEAAAABAScAAOoCACAH_wNAAAAAAYwEAQAAAAGpBAIAAAAB8wQBAAAAAfQEAQAAAAH1BAEAAAAB9gQBAAAAAQEnAADsAgAwAScAAOwCADAIGwAAqwkAIP8DQAC1BwAhjAQBALMHACGpBAIAtAcAIfMEAQCzBwAh9AQBALMHACH1BAEAvwcAIfYEAQC_BwAhAgAAAFwAICcAAO8CACAH_wNAALUHACGMBAEAswcAIakEAgC0BwAh8wQBALMHACH0BAEAswcAIfUEAQC_BwAh9gQBAL8HACECAAAAWgAgJwAA8QIAIAIAAABaACAnAADxAgAgAwAAAFwAIC4AAOoCACAvAADvAgAgAQAAAFwAIAEAAABaACAHCgAApgkAIDQAAKkJACA1AACoCQAgRgAApwkAIEcAAKoJACD1BAAAuwcAIPYEAAC7BwAgCvoDAADkBgAw-wMAAPgCABD8AwAA5AYAMP8DQACpBgAhjAQBAKcGACGpBAIAqAYAIfMEAQCnBgAh9AQBAKcGACH1BAEAuAYAIfYEAQC4BgAhAwAAAFoAIAEAAPcCADAzAAD4AgAgAwAAAFoAIAEAAFsAMAIAAFwAIAEAAABsACABAAAAbAAgAwAAAB4AIAEAAGsAMAIAAGwAIAMAAAAeACABAABrADACAABsACADAAAAHgAgAQAAawAwAgAAbAAgEgMAAKMJACAGAACkCQAgCQAApQkAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGsBAEAAAABrwRAAAAAAbAEQAAAAAGxBAgAAAABswQIAAAAAbQEAQAAAAHgBAEAAAAB7QQIAAAAAfAECAAAAAHxBAgAAAAB8gQIAAAAAQEnAACAAwAgD_8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGsBAEAAAABrwRAAAAAAbAEQAAAAAGxBAgAAAABswQIAAAAAbQEAQAAAAHgBAEAAAAB7QQIAAAAAfAECAAAAAHxBAgAAAAB8gQIAAAAAQEnAACCAwAwAScAAIIDADASAwAAiAkAIAYAAIkJACAJAACKCQAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACGsBAEAswcAIa8EQAC1BwAhsARAAOEHACGxBAgAygcAIbMECADKBwAhtAQBALMHACHgBAEAswcAIe0ECADKBwAh8AQIAMoHACHxBAgAygcAIfIECADKBwAhAgAAAGwAICcAAIUDACAP_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACGsBAEAswcAIa8EQAC1BwAhsARAAOEHACGxBAgAygcAIbMECADKBwAhtAQBALMHACHgBAEAswcAIe0ECADKBwAh8AQIAMoHACHxBAgAygcAIfIECADKBwAhAgAAAB4AICcAAIcDACACAAAAHgAgJwAAhwMAIAMAAABsACAuAACAAwAgLwAAhQMAIAEAAABsACABAAAAHgAgBwoAAIMJACA0AACGCQAgNQAAhQkAIEYAAIQJACBHAACHCQAgpwQAALsHACCwBAAAuwcAIBL6AwAA4wYAMPsDAACOAwAQ_AMAAOMGADD_A0AAqQYAIYAEQACpBgAhjAQBAKcGACGnBAEAuAYAIawEAQCnBgAhrwRAAKkGACGwBEAAzAYAIbEECADBBgAhswQIAMEGACG0BAEApwYAIeAEAQCnBgAh7QQIAMEGACHwBAgAwQYAIfEECADBBgAh8gQIAMEGACEDAAAAHgAgAQAAjQMAMDMAAI4DACADAAAAHgAgAQAAawAwAgAAbAAgAQAAABgAIAEAAAAYACADAAAAFQAgAQAAFwAwAgAAGAAgAwAAABUAIAEAABcAMAIAABgAIAMAAAAVACABAAAXADACAAAYACALBwAAgQkAIAgAAIIJACD_A0AAAAABjAQBAAAAAaIEAQAAAAG2BAEAAAAB6wQBAAAAAewECAAAAAHtBAgAAAAB7gQIAAAAAe8ECAAAAAEBJwAAlgMAIAn_A0AAAAABjAQBAAAAAaIEAQAAAAG2BAEAAAAB6wQBAAAAAewECAAAAAHtBAgAAAAB7gQIAAAAAe8ECAAAAAEBJwAAmAMAMAEnAACYAwAwCwcAAP8IACAIAACACQAg_wNAALUHACGMBAEAswcAIaIEAQCzBwAhtgQBALMHACHrBAEAswcAIewECADKBwAh7QQIAMoHACHuBAgAygcAIe8ECADKBwAhAgAAABgAICcAAJsDACAJ_wNAALUHACGMBAEAswcAIaIEAQCzBwAhtgQBALMHACHrBAEAswcAIewECADKBwAh7QQIAMoHACHuBAgAygcAIe8ECADKBwAhAgAAABUAICcAAJ0DACACAAAAFQAgJwAAnQMAIAMAAAAYACAuAACWAwAgLwAAmwMAIAEAAAAYACABAAAAFQAgBQoAAPoIACA0AAD9CAAgNQAA_AgAIEYAAPsIACBHAAD-CAAgDPoDAADiBgAw-wMAAKQDABD8AwAA4gYAMP8DQACpBgAhjAQBAKcGACGiBAEApwYAIbYEAQCnBgAh6wQBAKcGACHsBAgAwQYAIe0ECADBBgAh7gQIAMEGACHvBAgAwQYAIQMAAAAVACABAACjAwAwMwAApAMAIAMAAAAVACABAAAXADACAAAYACABAAAAHAAgAQAAABwAIAMAAAAaACABAAAbADACAAAcACADAAAAGgAgAQAAGwAwAgAAHAAgAwAAABoAIAEAABsAMAIAABwAIAsHAAD4CAAgCAAA-QgAIP8DQAAAAAGMBAEAAAABogQBAAAAAaMECAAAAAGkBAEAAAABpQRAAAAAAaYEAQAAAAGnBAEAAAABtgQBAAAAAQEnAACsAwAgCf8DQAAAAAGMBAEAAAABogQBAAAAAaMECAAAAAGkBAEAAAABpQRAAAAAAaYEAQAAAAGnBAEAAAABtgQBAAAAAQEnAACuAwAwAScAAK4DADABAAAAHgAgAQAAACAAIAsHAAD2CAAgCAAA9wgAIP8DQAC1BwAhjAQBALMHACGiBAEAvwcAIaMECADKBwAhpAQBALMHACGlBEAAtQcAIaYEAQC_BwAhpwQBAL8HACG2BAEAvwcAIQIAAAAcACAnAACzAwAgCf8DQAC1BwAhjAQBALMHACGiBAEAvwcAIaMECADKBwAhpAQBALMHACGlBEAAtQcAIaYEAQC_BwAhpwQBAL8HACG2BAEAvwcAIQIAAAAaACAnAAC1AwAgAgAAABoAICcAALUDACABAAAAHgAgAQAAACAAIAMAAAAcACAuAACsAwAgLwAAswMAIAEAAAAcACABAAAAGgAgCQoAAPEIACA0AAD0CAAgNQAA8wgAIEYAAPIIACBHAAD1CAAgogQAALsHACCmBAAAuwcAIKcEAAC7BwAgtgQAALsHACAM-gMAAOEGADD7AwAAvgMAEPwDAADhBgAw_wNAAKkGACGMBAEApwYAIaIEAQC4BgAhowQIAMEGACGkBAEApwYAIaUEQACpBgAhpgQBALgGACGnBAEAuAYAIbYEAQC4BgAhAwAAABoAIAEAAL0DADAzAAC-AwAgAwAAABoAIAEAABsAMAIAABwAIA_6AwAA4AYAMPsDAADEAwAQ_AMAAOAGADD_A0AAtAYAIYAEQAC0BgAhjAQBAAAAAc0EAQC9BgAhzgQBAL0GACHPBAEAvQYAIeUEAQCyBgAh5gQBAL0GACHnBAEAvQYAIegEAQC9BgAh6QQBAL0GACHqBAEAvQYAIQEAAADBAwAgAQAAAMEDACAP-gMAAOAGADD7AwAAxAMAEPwDAADgBgAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhzQQBAL0GACHOBAEAvQYAIc8EAQC9BgAh5QQBALIGACHmBAEAvQYAIecEAQC9BgAh6AQBAL0GACHpBAEAvQYAIeoEAQC9BgAhCM0EAAC7BwAgzgQAALsHACDPBAAAuwcAIOYEAAC7BwAg5wQAALsHACDoBAAAuwcAIOkEAAC7BwAg6gQAALsHACADAAAAxAMAIAEAAMUDADACAADBAwAgAwAAAMQDACABAADFAwAwAgAAwQMAIAMAAADEAwAgAQAAxQMAMAIAAMEDACAM_wNAAAAAAYAEQAAAAAGMBAEAAAABzQQBAAAAAc4EAQAAAAHPBAEAAAAB5QQBAAAAAeYEAQAAAAHnBAEAAAAB6AQBAAAAAekEAQAAAAHqBAEAAAABAScAAMkDACAM_wNAAAAAAYAEQAAAAAGMBAEAAAABzQQBAAAAAc4EAQAAAAHPBAEAAAAB5QQBAAAAAeYEAQAAAAHnBAEAAAAB6AQBAAAAAekEAQAAAAHqBAEAAAABAScAAMsDADABJwAAywMAMAz_A0AAtQcAIYAEQAC1BwAhjAQBALMHACHNBAEAvwcAIc4EAQC_BwAhzwQBAL8HACHlBAEAswcAIeYEAQC_BwAh5wQBAL8HACHoBAEAvwcAIekEAQC_BwAh6gQBAL8HACECAAAAwQMAICcAAM4DACAM_wNAALUHACGABEAAtQcAIYwEAQCzBwAhzQQBAL8HACHOBAEAvwcAIc8EAQC_BwAh5QQBALMHACHmBAEAvwcAIecEAQC_BwAh6AQBAL8HACHpBAEAvwcAIeoEAQC_BwAhAgAAAMQDACAnAADQAwAgAgAAAMQDACAnAADQAwAgAwAAAMEDACAuAADJAwAgLwAAzgMAIAEAAADBAwAgAQAAAMQDACALCgAA7ggAIDQAAPAIACA1AADvCAAgzQQAALsHACDOBAAAuwcAIM8EAAC7BwAg5gQAALsHACDnBAAAuwcAIOgEAAC7BwAg6QQAALsHACDqBAAAuwcAIA_6AwAA3wYAMPsDAADXAwAQ_AMAAN8GADD_A0AAqQYAIYAEQACpBgAhjAQBAKcGACHNBAEAuAYAIc4EAQC4BgAhzwQBALgGACHlBAEApwYAIeYEAQC4BgAh5wQBALgGACHoBAEAuAYAIekEAQC4BgAh6gQBALgGACEDAAAAxAMAIAEAANYDADAzAADXAwAgAwAAAMQDACABAADFAwAwAgAAwQMAIAEAAABwACABAAAAcAAgAwAAAG4AIAEAAG8AMAIAAHAAIAMAAABuACABAABvADACAABwACADAAAAbgAgAQAAbwAwAgAAcAAgDAMAAO0IACD_A0AAAAABgARAAAAAAYwEAQAAAAGnBAEAAAABtAQBAAAAAd8EAQAAAAHgBAEAAAAB4QRAAAAAAeIEQAAAAAHjBAEAAAAB5AQBAAAAAQEnAADfAwAgC_8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAG0BAEAAAAB3wQBAAAAAeAEAQAAAAHhBEAAAAAB4gRAAAAAAeMEAQAAAAHkBAEAAAABAScAAOEDADABJwAA4QMAMAwDAADsCAAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACG0BAEAswcAId8EAQCzBwAh4AQBALMHACHhBEAAtQcAIeIEQAC1BwAh4wQBALMHACHkBAEAvwcAIQIAAABwACAnAADkAwAgC_8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhtAQBALMHACHfBAEAswcAIeAEAQCzBwAh4QRAALUHACHiBEAAtQcAIeMEAQCzBwAh5AQBAL8HACECAAAAbgAgJwAA5gMAIAIAAABuACAnAADmAwAgAwAAAHAAIC4AAN8DACAvAADkAwAgAQAAAHAAIAEAAABuACAFCgAA6QgAIDQAAOsIACA1AADqCAAgpwQAALsHACDkBAAAuwcAIA76AwAA3gYAMPsDAADtAwAQ_AMAAN4GADD_A0AAqQYAIYAEQACpBgAhjAQBAKcGACGnBAEAuAYAIbQEAQCnBgAh3wQBAKcGACHgBAEApwYAIeEEQACpBgAh4gRAAKkGACHjBAEApwYAIeQEAQC4BgAhAwAAAG4AIAEAAOwDADAzAADtAwAgAwAAAG4AIAEAAG8AMAIAAHAAIA4UAADdBgAg-gMAANwGADD7AwAA8wMAEPwDAADcBgAw_wNAALQGACGABEAAtAYAIYwEAQAAAAGnBAEAvQYAIcoEAQCyBgAhywQBAL0GACHMBAEAvQYAIc0EAQC9BgAhzgQBAL0GACHQBCAAyAYAIQEAAADwAwAgAQAAAPADACAOFAAA3QYAIPoDAADcBgAw-wMAAPMDABD8AwAA3AYAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIacEAQC9BgAhygQBALIGACHLBAEAvQYAIcwEAQC9BgAhzQQBAL0GACHOBAEAvQYAIdAEIADIBgAhBhQAAOgIACCnBAAAuwcAIMsEAAC7BwAgzAQAALsHACDNBAAAuwcAIM4EAAC7BwAgAwAAAPMDACABAAD0AwAwAgAA8AMAIAMAAADzAwAgAQAA9AMAMAIAAPADACADAAAA8wMAIAEAAPQDADACAADwAwAgCxQAAOcIACD_A0AAAAABgARAAAAAAYwEAQAAAAGnBAEAAAABygQBAAAAAcsEAQAAAAHMBAEAAAABzQQBAAAAAc4EAQAAAAHQBCAAAAABAScAAPgDACAK_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAcoEAQAAAAHLBAEAAAABzAQBAAAAAc0EAQAAAAHOBAEAAAAB0AQgAAAAAQEnAAD6AwAwAScAAPoDADALFAAA2ggAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhygQBALMHACHLBAEAvwcAIcwEAQC_BwAhzQQBAL8HACHOBAEAvwcAIdAEIADLBwAhAgAAAPADACAnAAD9AwAgCv8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhygQBALMHACHLBAEAvwcAIcwEAQC_BwAhzQQBAL8HACHOBAEAvwcAIdAEIADLBwAhAgAAAPMDACAnAAD_AwAgAgAAAPMDACAnAAD_AwAgAwAAAPADACAuAAD4AwAgLwAA_QMAIAEAAADwAwAgAQAAAPMDACAICgAA1wgAIDQAANkIACA1AADYCAAgpwQAALsHACDLBAAAuwcAIMwEAAC7BwAgzQQAALsHACDOBAAAuwcAIA36AwAA2wYAMPsDAACGBAAQ_AMAANsGADD_A0AAqQYAIYAEQACpBgAhjAQBAKcGACGnBAEAuAYAIcoEAQCnBgAhywQBALgGACHMBAEAuAYAIc0EAQC4BgAhzgQBALgGACHQBCAAwgYAIQMAAADzAwAgAQAAhQQAMDMAAIYEACADAAAA8wMAIAEAAPQDADACAADwAwAgAQAAABIAIAEAAAASACADAAAAEAAgAQAAEQAwAgAAEgAgAwAAABAAIAEAABEAMAIAABIAIAMAAAAQACABAAARADACAAASACASCAAA0wgAIA0AANQIACAVAADVCAAgFwAA1ggAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAG0BAEAAAABtgQBAAAAAbcEAQAAAAHJBEAAAAAB2QQBAAAAAdoEAQAAAAHbBEAAAAAB3ARAAAAAAd0ECAAAAAHeBAEAAAABAScAAI4EACAO_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAbQEAQAAAAG2BAEAAAABtwQBAAAAAckEQAAAAAHZBAEAAAAB2gQBAAAAAdsEQAAAAAHcBEAAAAAB3QQIAAAAAd4EAQAAAAEBJwAAkAQAMAEnAACQBAAwAQAAAAwAIBIIAADDCAAgDQAAxAgAIBUAAMUIACAXAADGCAAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACG0BAEAswcAIbYEAQCzBwAhtwQBAL8HACHJBEAA4QcAIdkEAQCzBwAh2gQBALMHACHbBEAA4QcAIdwEQADhBwAh3QQIAMoHACHeBAEAvwcAIQIAAAASACAnAACUBAAgDv8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhtAQBALMHACG2BAEAswcAIbcEAQC_BwAhyQRAAOEHACHZBAEAswcAIdoEAQCzBwAh2wRAAOEHACHcBEAA4QcAId0ECADKBwAh3gQBAL8HACECAAAAEAAgJwAAlgQAIAIAAAAQACAnAACWBAAgAQAAAAwAIAMAAAASACAuAACOBAAgLwAAlAQAIAEAAAASACABAAAAEAAgCwoAAL4IACA0AADBCAAgNQAAwAgAIEYAAL8IACBHAADCCAAgpwQAALsHACC3BAAAuwcAIMkEAAC7BwAg2wQAALsHACDcBAAAuwcAIN4EAAC7BwAgEfoDAADaBgAw-wMAAJ4EABD8AwAA2gYAMP8DQACpBgAhgARAAKkGACGMBAEApwYAIacEAQC4BgAhtAQBAKcGACG2BAEApwYAIbcEAQC4BgAhyQRAAMwGACHZBAEApwYAIdoEAQCnBgAh2wRAAMwGACHcBEAAzAYAId0ECADBBgAh3gQBALgGACEDAAAAEAAgAQAAnQQAMDMAAJ4EACADAAAAEAAgAQAAEQAwAgAAEgAgAQAAAEgAIAEAAABIACADAAAARgAgAQAARwAwAgAASAAgAwAAAEYAIAEAAEcAMAIAAEgAIAMAAABGACABAABHADACAABIACAHFgAAvQgAIIwEAQAAAAHUBAEAAAAB1QQBAAAAAdYEAQAAAAHXBAEAAAAB2ARAAAAAAQEnAACmBAAgBowEAQAAAAHUBAEAAAAB1QQBAAAAAdYEAQAAAAHXBAEAAAAB2ARAAAAAAQEnAACoBAAwAScAAKgEADAHFgAAvAgAIIwEAQCzBwAh1AQBALMHACHVBAEAvwcAIdYEAQCzBwAh1wQBAL8HACHYBEAAtQcAIQIAAABIACAnAACrBAAgBowEAQCzBwAh1AQBALMHACHVBAEAvwcAIdYEAQCzBwAh1wQBAL8HACHYBEAAtQcAIQIAAABGACAnAACtBAAgAgAAAEYAICcAAK0EACADAAAASAAgLgAApgQAIC8AAKsEACABAAAASAAgAQAAAEYAIAUKAAC5CAAgNAAAuwgAIDUAALoIACDVBAAAuwcAINcEAAC7BwAgCfoDAADZBgAw-wMAALQEABD8AwAA2QYAMIwEAQCnBgAh1AQBAKcGACHVBAEAuAYAIdYEAQCnBgAh1wQBALgGACHYBEAAqQYAIQMAAABGACABAACzBAAwMwAAtAQAIAMAAABGACABAABHADACAABIACAQDgAA1wYAIBEAANgGACD6AwAA1gYAMPsDAAApABD8AwAA1gYAMP8DQAC0BgAhgARAALQGACGMBAEAAAABpwQBAL0GACHKBAEAsgYAIcsEAQC9BgAhzAQBAL0GACHNBAEAvQYAIc4EAQC9BgAhzwQBAL0GACHQBCAAyAYAIQEAAAC3BAAgAQAAALcEACAIDgAAtwgAIBEAALgIACCnBAAAuwcAIMsEAAC7BwAgzAQAALsHACDNBAAAuwcAIM4EAAC7BwAgzwQAALsHACADAAAAKQAgAQAAugQAMAIAALcEACADAAAAKQAgAQAAugQAMAIAALcEACADAAAAKQAgAQAAugQAMAIAALcEACANDgAAtQgAIBEAALYIACD_A0AAAAABgARAAAAAAYwEAQAAAAGnBAEAAAABygQBAAAAAcsEAQAAAAHMBAEAAAABzQQBAAAAAc4EAQAAAAHPBAEAAAAB0AQgAAAAAQEnAAC-BAAgC_8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAHKBAEAAAABywQBAAAAAcwEAQAAAAHNBAEAAAABzgQBAAAAAc8EAQAAAAHQBCAAAAABAScAAMAEADABJwAAwAQAMA0OAACbCAAgEQAAnAgAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhygQBALMHACHLBAEAvwcAIcwEAQC_BwAhzQQBAL8HACHOBAEAvwcAIc8EAQC_BwAh0AQgAMsHACECAAAAtwQAICcAAMMEACAL_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACHKBAEAswcAIcsEAQC_BwAhzAQBAL8HACHNBAEAvwcAIc4EAQC_BwAhzwQBAL8HACHQBCAAywcAIQIAAAApACAnAADFBAAgAgAAACkAICcAAMUEACADAAAAtwQAIC4AAL4EACAvAADDBAAgAQAAALcEACABAAAAKQAgCQoAAJgIACA0AACaCAAgNQAAmQgAIKcEAAC7BwAgywQAALsHACDMBAAAuwcAIM0EAAC7BwAgzgQAALsHACDPBAAAuwcAIA76AwAA1QYAMPsDAADMBAAQ_AMAANUGADD_A0AAqQYAIYAEQACpBgAhjAQBAKcGACGnBAEAuAYAIcoEAQCnBgAhywQBALgGACHMBAEAuAYAIc0EAQC4BgAhzgQBALgGACHPBAEAuAYAIdAEIADCBgAhAwAAACkAIAEAAMsEADAzAADMBAAgAwAAACkAIAEAALoEADACAAC3BAAgAQAAACcAIAEAAAAnACADAAAAJQAgAQAAJgAwAgAAJwAgAwAAACUAIAEAACYAMAIAACcAIAMAAAAlACABAAAmADACAAAnACAiCAAAlAgAIA0AAJUIACAPAACWCAAgEgAAlwgAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGpBAIAAAABqgQIAAAAAasECAAAAAGuBAEAAAABtAQBAAAAAbUEAQAAAAG2BAEAAAABtwQBAAAAAbgEAQAAAAG5BAEAAAABugQBAAAAAbsEAQAAAAG8BAEAAAABvQQIAAAAAb4ECAAAAAG_BAIAAAABwAQIAAAAAcEECAAAAAHCBAgAAAABwwQCAAAAAcQECAAAAAHFBAgAAAABxgQIAAAAAccEQAAAAAHIBEAAAAAByQRAAAAAAQEnAADUBAAgHv8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGpBAIAAAABqgQIAAAAAasECAAAAAGuBAEAAAABtAQBAAAAAbUEAQAAAAG2BAEAAAABtwQBAAAAAbgEAQAAAAG5BAEAAAABugQBAAAAAbsEAQAAAAG8BAEAAAABvQQIAAAAAb4ECAAAAAG_BAIAAAABwAQIAAAAAcEECAAAAAHCBAgAAAABwwQCAAAAAcQECAAAAAHFBAgAAAABxgQIAAAAAccEQAAAAAHIBEAAAAAByQRAAAAAAQEnAADWBAAwAScAANYEADABAAAAKQAgIggAAIcIACANAACICAAgDwAAiQgAIBIAAIoIACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIakEAgC0BwAhqgQIAMoHACGrBAgAygcAIa4EAQC_BwAhtAQBALMHACG1BAEAswcAIbYEAQCzBwAhtwQBALMHACG4BAEAvwcAIbkEAQC_BwAhugQBAL8HACG7BAEAvwcAIbwEAQC_BwAhvQQIAIUIACG-BAgAhQgAIb8EAgCGCAAhwAQIAIUIACHBBAgAhQgAIcIECACFCAAhwwQCAIYIACHEBAgAhQgAIcUECACFCAAhxgQIAIUIACHHBEAA4QcAIcgEQADhBwAhyQRAAOEHACECAAAAJwAgJwAA2gQAIB7_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIakEAgC0BwAhqgQIAMoHACGrBAgAygcAIa4EAQC_BwAhtAQBALMHACG1BAEAswcAIbYEAQCzBwAhtwQBALMHACG4BAEAvwcAIbkEAQC_BwAhugQBAL8HACG7BAEAvwcAIbwEAQC_BwAhvQQIAIUIACG-BAgAhQgAIb8EAgCGCAAhwAQIAIUIACHBBAgAhQgAIcIECACFCAAhwwQCAIYIACHEBAgAhQgAIcUECACFCAAhxgQIAIUIACHHBEAA4QcAIcgEQADhBwAhyQRAAOEHACECAAAAJQAgJwAA3AQAIAIAAAAlACAnAADcBAAgAQAAACkAIAMAAAAnACAuAADUBAAgLwAA2gQAIAEAAAAnACABAAAAJQAgGQoAAIAIACA0AACDCAAgNQAAgggAIEYAAIEIACBHAACECAAgpwQAALsHACCuBAAAuwcAILgEAAC7BwAguQQAALsHACC6BAAAuwcAILsEAAC7BwAgvAQAALsHACC9BAAAuwcAIL4EAAC7BwAgvwQAALsHACDABAAAuwcAIMEEAAC7BwAgwgQAALsHACDDBAAAuwcAIMQEAAC7BwAgxQQAALsHACDGBAAAuwcAIMcEAAC7BwAgyAQAALsHACDJBAAAuwcAICH6AwAAzwYAMPsDAADkBAAQ_AMAAM8GADD_A0AAqQYAIYAEQACpBgAhjAQBAKcGACGnBAEAuAYAIakEAgCoBgAhqgQIAMEGACGrBAgAwQYAIa4EAQC4BgAhtAQBAKcGACG1BAEApwYAIbYEAQCnBgAhtwQBAKcGACG4BAEAuAYAIbkEAQC4BgAhugQBALgGACG7BAEAuAYAIbwEAQC4BgAhvQQIANAGACG-BAgA0AYAIb8EAgDRBgAhwAQIANAGACHBBAgA0AYAIcIECADQBgAhwwQCANEGACHEBAgA0AYAIcUECADQBgAhxgQIANAGACHHBEAAzAYAIcgEQADMBgAhyQRAAMwGACEDAAAAJQAgAQAA4wQAMDMAAOQEACADAAAAJQAgAQAAJgAwAgAAJwAgAQAAAC4AIAEAAAAuACADAAAALAAgAQAALQAwAgAALgAgAwAAACwAIAEAAC0AMAIAAC4AIAMAAAAsACABAAAtADACAAAuACAQCQAA_wcAIA4AAP4HACAPAAD9BwAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAawEAQAAAAGtBAEAAAABrgQBAAAAAa8EQAAAAAGwBEAAAAABsQQIAAAAAbIECAAAAAGzBAgAAAABtAQBAAAAAQEnAADsBAAgDf8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGsBAEAAAABrQQBAAAAAa4EAQAAAAGvBEAAAAABsARAAAAAAbEECAAAAAGyBAgAAAABswQIAAAAAbQEAQAAAAEBJwAA7gQAMAEnAADuBAAwEAkAAOQHACAOAADjBwAgDwAA4gcAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhrAQBALMHACGtBAEAswcAIa4EAQCzBwAhrwRAALUHACGwBEAA4QcAIbEECADKBwAhsgQIAMoHACGzBAgAygcAIbQEAQCzBwAhAgAAAC4AICcAAPEEACAN_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACGsBAEAswcAIa0EAQCzBwAhrgQBALMHACGvBEAAtQcAIbAEQADhBwAhsQQIAMoHACGyBAgAygcAIbMECADKBwAhtAQBALMHACECAAAALAAgJwAA8wQAIAIAAAAsACAnAADzBAAgAwAAAC4AIC4AAOwEACAvAADxBAAgAQAAAC4AIAEAAAAsACAHCgAA3AcAIDQAAN8HACA1AADeBwAgRgAA3QcAIEcAAOAHACCnBAAAuwcAILAEAAC7BwAgEPoDAADLBgAw-wMAAPoEABD8AwAAywYAMP8DQACpBgAhgARAAKkGACGMBAEApwYAIacEAQC4BgAhrAQBAKcGACGtBAEApwYAIa4EAQCnBgAhrwRAAKkGACGwBEAAzAYAIbEECADBBgAhsgQIAMEGACGzBAgAwQYAIbQEAQCnBgAhAwAAACwAIAEAAPkEADAzAAD6BAAgAwAAACwAIAEAAC0AMAIAAC4AIAEAAAAyACABAAAAMgAgAwAAADAAIAEAADEAMAIAADIAIAMAAAAwACABAAAxADACAAAyACADAAAAMAAgAQAAMQAwAgAAMgAgCAcAANoHACAQAADbBwAgjAQBAAAAAaIEAQAAAAGoBAEAAAABqQQCAAAAAaoECAAAAAGrBAgAAAABAScAAIIFACAGjAQBAAAAAaIEAQAAAAGoBAEAAAABqQQCAAAAAaoECAAAAAGrBAgAAAABAScAAIQFADABJwAAhAUAMAgHAADYBwAgEAAA2QcAIIwEAQCzBwAhogQBALMHACGoBAEAswcAIakEAgC0BwAhqgQIAMoHACGrBAgAygcAIQIAAAAyACAnAACHBQAgBowEAQCzBwAhogQBALMHACGoBAEAswcAIakEAgC0BwAhqgQIAMoHACGrBAgAygcAIQIAAAAwACAnAACJBQAgAgAAADAAICcAAIkFACADAAAAMgAgLgAAggUAIC8AAIcFACABAAAAMgAgAQAAADAAIAUKAADTBwAgNAAA1gcAIDUAANUHACBGAADUBwAgRwAA1wcAIAn6AwAAygYAMPsDAACQBQAQ_AMAAMoGADCMBAEApwYAIaIEAQCnBgAhqAQBAKcGACGpBAIAqAYAIaoECADBBgAhqwQIAMEGACEDAAAAMAAgAQAAjwUAMDMAAJAFACADAAAAMAAgAQAAMQAwAgAAMgAgAQAAADYAIAEAAAA2ACADAAAANAAgAQAANQAwAgAANgAgAwAAADQAIAEAADUAMAIAADYAIAMAAAA0ACABAAA1ADACAAA2ACAJBwAA0gcAIP8DQAAAAAGMBAEAAAABogQBAAAAAaMECAAAAAGkBAEAAAABpQRAAAAAAaYEAQAAAAGnBAEAAAABAScAAJgFACAI_wNAAAAAAYwEAQAAAAGiBAEAAAABowQIAAAAAaQEAQAAAAGlBEAAAAABpgQBAAAAAacEAQAAAAEBJwAAmgUAMAEnAACaBQAwCQcAANEHACD_A0AAtQcAIYwEAQCzBwAhogQBALMHACGjBAgAygcAIaQEAQCzBwAhpQRAALUHACGmBAEAvwcAIacEAQC_BwAhAgAAADYAICcAAJ0FACAI_wNAALUHACGMBAEAswcAIaIEAQCzBwAhowQIAMoHACGkBAEAswcAIaUEQAC1BwAhpgQBAL8HACGnBAEAvwcAIQIAAAA0ACAnAACfBQAgAgAAADQAICcAAJ8FACADAAAANgAgLgAAmAUAIC8AAJ0FACABAAAANgAgAQAAADQAIAcKAADMBwAgNAAAzwcAIDUAAM4HACBGAADNBwAgRwAA0AcAIKYEAAC7BwAgpwQAALsHACAL-gMAAMkGADD7AwAApgUAEPwDAADJBgAw_wNAAKkGACGMBAEApwYAIaIEAQCnBgAhowQIAMEGACGkBAEApwYAIaUEQACpBgAhpgQBALgGACGnBAEAuAYAIQMAAAA0ACABAAClBQAwMwAApgUAIAMAAAA0ACABAAA1ADACAAA2ACAQ-gMAAMYGADD7AwAArAUAEPwDAADGBgAw_wNAALQGACGABEAAtAYAIYwEAQAAAAGYBAgAxwYAIZkEAQCyBgAhmgQBALIGACGbBCAAyAYAIZwEIADIBgAhnQQBALIGACGeBAEAsgYAIZ8EAQCyBgAhoAQBALIGACGhBAEAsgYAIQEAAACpBQAgAQAAAKkFACAQ-gMAAMYGADD7AwAArAUAEPwDAADGBgAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhmAQIAMcGACGZBAEAsgYAIZoEAQCyBgAhmwQgAMgGACGcBCAAyAYAIZ0EAQCyBgAhngQBALIGACGfBAEAsgYAIaAEAQCyBgAhoQQBALIGACEAAwAAAKwFACABAACtBQAwAgAAqQUAIAMAAACsBQAgAQAArQUAMAIAAKkFACADAAAArAUAIAEAAK0FADACAACpBQAgDf8DQAAAAAGABEAAAAABjAQBAAAAAZgECAAAAAGZBAEAAAABmgQBAAAAAZsEIAAAAAGcBCAAAAABnQQBAAAAAZ4EAQAAAAGfBAEAAAABoAQBAAAAAaEEAQAAAAEBJwAAsQUAIA3_A0AAAAABgARAAAAAAYwEAQAAAAGYBAgAAAABmQQBAAAAAZoEAQAAAAGbBCAAAAABnAQgAAAAAZ0EAQAAAAGeBAEAAAABnwQBAAAAAaAEAQAAAAGhBAEAAAABAScAALMFADABJwAAswUAMA3_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGYBAgAygcAIZkEAQCzBwAhmgQBALMHACGbBCAAywcAIZwEIADLBwAhnQQBALMHACGeBAEAswcAIZ8EAQCzBwAhoAQBALMHACGhBAEAswcAIQIAAACpBQAgJwAAtgUAIA3_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGYBAgAygcAIZkEAQCzBwAhmgQBALMHACGbBCAAywcAIZwEIADLBwAhnQQBALMHACGeBAEAswcAIZ8EAQCzBwAhoAQBALMHACGhBAEAswcAIQIAAACsBQAgJwAAuAUAIAIAAACsBQAgJwAAuAUAIAMAAACpBQAgLgAAsQUAIC8AALYFACABAAAAqQUAIAEAAACsBQAgBQoAAMUHACA0AADIBwAgNQAAxwcAIEYAAMYHACBHAADJBwAgEPoDAADABgAw-wMAAL8FABD8AwAAwAYAMP8DQACpBgAhgARAAKkGACGMBAEApwYAIZgECADBBgAhmQQBAKcGACGaBAEApwYAIZsEIADCBgAhnAQgAMIGACGdBAEApwYAIZ4EAQCnBgAhnwQBAKcGACGgBAEApwYAIaEEAQCnBgAhAwAAAKwFACABAAC-BQAwMwAAvwUAIAMAAACsBQAgAQAArQUAMAIAAKkFACAK-gMAAL8GADD7AwAAxQUAEPwDAAC_BgAw_wNAALQGACGABEAAtAYAIYwEAQAAAAGUBAEAsgYAIZUEAgCzBgAhlgQCALMGACGXBAEAsgYAIQEAAADCBQAgAQAAAMIFACAK-gMAAL8GADD7AwAAxQUAEPwDAAC_BgAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhlAQBALIGACGVBAIAswYAIZYEAgCzBgAhlwQBALIGACEAAwAAAMUFACABAADGBQAwAgAAwgUAIAMAAADFBQAgAQAAxgUAMAIAAMIFACADAAAAxQUAIAEAAMYFADACAADCBQAgB_8DQAAAAAGABEAAAAABjAQBAAAAAZQEAQAAAAGVBAIAAAABlgQCAAAAAZcEAQAAAAEBJwAAygUAIAf_A0AAAAABgARAAAAAAYwEAQAAAAGUBAEAAAABlQQCAAAAAZYEAgAAAAGXBAEAAAABAScAAMwFADABJwAAzAUAMAf_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGUBAEAswcAIZUEAgC0BwAhlgQCALQHACGXBAEAswcAIQIAAADCBQAgJwAAzwUAIAf_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGUBAEAswcAIZUEAgC0BwAhlgQCALQHACGXBAEAswcAIQIAAADFBQAgJwAA0QUAIAIAAADFBQAgJwAA0QUAIAMAAADCBQAgLgAAygUAIC8AAM8FACABAAAAwgUAIAEAAADFBQAgBQoAAMAHACA0AADDBwAgNQAAwgcAIEYAAMEHACBHAADEBwAgCvoDAAC-BgAw-wMAANgFABD8AwAAvgYAMP8DQACpBgAhgARAAKkGACGMBAEApwYAIZQEAQCnBgAhlQQCAKgGACGWBAIAqAYAIZcEAQCnBgAhAwAAAMUFACABAADXBQAwMwAA2AUAIAMAAADFBQAgAQAAxgUAMAIAAMIFACAK-gMAALwGADD7AwAA3gUAEPwDAAC8BgAw_wNAALQGACGABEAAtAYAIYwEAQAAAAGQBAEAAAABkQQBALIGACGSBAEAvQYAIZMEQAC0BgAhAQAAANsFACABAAAA2wUAIAr6AwAAvAYAMPsDAADeBQAQ_AMAALwGADD_A0AAtAYAIYAEQAC0BgAhjAQBALIGACGQBAEAsgYAIZEEAQCyBgAhkgQBAL0GACGTBEAAtAYAIQGSBAAAuwcAIAMAAADeBQAgAQAA3wUAMAIAANsFACADAAAA3gUAIAEAAN8FADACAADbBQAgAwAAAN4FACABAADfBQAwAgAA2wUAIAf_A0AAAAABgARAAAAAAYwEAQAAAAGQBAEAAAABkQQBAAAAAZIEAQAAAAGTBEAAAAABAScAAOMFACAH_wNAAAAAAYAEQAAAAAGMBAEAAAABkAQBAAAAAZEEAQAAAAGSBAEAAAABkwRAAAAAAQEnAADlBQAwAScAAOUFADAH_wNAALUHACGABEAAtQcAIYwEAQCzBwAhkAQBALMHACGRBAEAswcAIZIEAQC_BwAhkwRAALUHACECAAAA2wUAICcAAOgFACAH_wNAALUHACGABEAAtQcAIYwEAQCzBwAhkAQBALMHACGRBAEAswcAIZIEAQC_BwAhkwRAALUHACECAAAA3gUAICcAAOoFACACAAAA3gUAICcAAOoFACADAAAA2wUAIC4AAOMFACAvAADoBQAgAQAAANsFACABAAAA3gUAIAQKAAC8BwAgNAAAvgcAIDUAAL0HACCSBAAAuwcAIAr6AwAAtwYAMPsDAADxBQAQ_AMAALcGADD_A0AAqQYAIYAEQACpBgAhjAQBAKcGACGQBAEApwYAIZEEAQCnBgAhkgQBALgGACGTBEAAqQYAIQMAAADeBQAgAQAA8AUAMDMAAPEFACADAAAA3gUAIAEAAN8FADACAADbBQAgCfoDAAC2BgAw-wMAAPcFABD8AwAAtgYAMP8DQAC0BgAhgARAALQGACGMBAEAAAABjQQBALIGACGOBAIAswYAIY8EAgCzBgAhAQAAAPQFACABAAAA9AUAIAn6AwAAtgYAMPsDAAD3BQAQ_AMAALYGADD_A0AAtAYAIYAEQAC0BgAhjAQBALIGACGNBAEAsgYAIY4EAgCzBgAhjwQCALMGACEAAwAAAPcFACABAAD4BQAwAgAA9AUAIAMAAAD3BQAgAQAA-AUAMAIAAPQFACADAAAA9wUAIAEAAPgFADACAAD0BQAgBv8DQAAAAAGABEAAAAABjAQBAAAAAY0EAQAAAAGOBAIAAAABjwQCAAAAAQEnAAD8BQAgBv8DQAAAAAGABEAAAAABjAQBAAAAAY0EAQAAAAGOBAIAAAABjwQCAAAAAQEnAAD-BQAwAScAAP4FADAG_wNAALUHACGABEAAtQcAIYwEAQCzBwAhjQQBALMHACGOBAIAtAcAIY8EAgC0BwAhAgAAAPQFACAnAACBBgAgBv8DQAC1BwAhgARAALUHACGMBAEAswcAIY0EAQCzBwAhjgQCALQHACGPBAIAtAcAIQIAAAD3BQAgJwAAgwYAIAIAAAD3BQAgJwAAgwYAIAMAAAD0BQAgLgAA_AUAIC8AAIEGACABAAAA9AUAIAEAAAD3BQAgBQoAALYHACA0AAC5BwAgNQAAuAcAIEYAALcHACBHAAC6BwAgCfoDAAC1BgAw-wMAAIoGABD8AwAAtQYAMP8DQACpBgAhgARAAKkGACGMBAEApwYAIY0EAQCnBgAhjgQCAKgGACGPBAIAqAYAIQMAAAD3BQAgAQAAiQYAMDMAAIoGACADAAAA9wUAIAEAAPgFADACAAD0BQAgB_oDAACxBgAw-wMAAJAGABD8AwAAsQYAMP0DAQAAAAH-AwIAswYAIf8DQAC0BgAhgARAALQGACEBAAAAjQYAIAEAAACNBgAgB_oDAACxBgAw-wMAAJAGABD8AwAAsQYAMP0DAQCyBgAh_gMCALMGACH_A0AAtAYAIYAEQAC0BgAhAAMAAACQBgAgAQAAkQYAMAIAAI0GACADAAAAkAYAIAEAAJEGADACAACNBgAgAwAAAJAGACABAACRBgAwAgAAjQYAIAT9AwEAAAAB_gMCAAAAAf8DQAAAAAGABEAAAAABAScAAJUGACAE_QMBAAAAAf4DAgAAAAH_A0AAAAABgARAAAAAAQEnAACXBgAwAScAAJcGADAE_QMBALMHACH-AwIAtAcAIf8DQAC1BwAhgARAALUHACECAAAAjQYAICcAAJoGACAE_QMBALMHACH-AwIAtAcAIf8DQAC1BwAhgARAALUHACECAAAAkAYAICcAAJwGACACAAAAkAYAICcAAJwGACADAAAAjQYAIC4AAJUGACAvAACaBgAgAQAAAI0GACABAAAAkAYAIAUKAACuBwAgNAAAsQcAIDUAALAHACBGAACvBwAgRwAAsgcAIAf6AwAApgYAMPsDAACjBgAQ_AMAAKYGADD9AwEApwYAIf4DAgCoBgAh_wNAAKkGACGABEAAqQYAIQMAAACQBgAgAQAAogYAMDMAAKMGACADAAAAkAYAIAEAAJEGADACAACNBgAgB_oDAACmBgAw-wMAAKMGABD8AwAApgYAMP0DAQCnBgAh_gMCAKgGACH_A0AAqQYAIYAEQACpBgAhDgoAAKsGACA0AACwBgAgNQAAsAYAIIEEAQAAAAGCBAEAAAAEgwQBAAAABIQEAQAAAAGFBAEAAAABhgQBAAAAAYcEAQAAAAGIBAEArwYAIYkEAQAAAAGKBAEAAAABiwQBAAAAAQ0KAACrBgAgNAAAqwYAIDUAAKsGACBGAACuBgAgRwAAqwYAIIEEAgAAAAGCBAIAAAAEgwQCAAAABIQEAgAAAAGFBAIAAAABhgQCAAAAAYcEAgAAAAGIBAIArQYAIQsKAACrBgAgNAAArAYAIDUAAKwGACCBBEAAAAABggRAAAAABIMEQAAAAASEBEAAAAABhQRAAAAAAYYEQAAAAAGHBEAAAAABiARAAKoGACELCgAAqwYAIDQAAKwGACA1AACsBgAggQRAAAAAAYIEQAAAAASDBEAAAAAEhARAAAAAAYUEQAAAAAGGBEAAAAABhwRAAAAAAYgEQACqBgAhCIEEAgAAAAGCBAIAAAAEgwQCAAAABIQEAgAAAAGFBAIAAAABhgQCAAAAAYcEAgAAAAGIBAIAqwYAIQiBBEAAAAABggRAAAAABIMEQAAAAASEBEAAAAABhQRAAAAAAYYEQAAAAAGHBEAAAAABiARAAKwGACENCgAAqwYAIDQAAKsGACA1AACrBgAgRgAArgYAIEcAAKsGACCBBAIAAAABggQCAAAABIMEAgAAAASEBAIAAAABhQQCAAAAAYYEAgAAAAGHBAIAAAABiAQCAK0GACEIgQQIAAAAAYIECAAAAASDBAgAAAAEhAQIAAAAAYUECAAAAAGGBAgAAAABhwQIAAAAAYgECACuBgAhDgoAAKsGACA0AACwBgAgNQAAsAYAIIEEAQAAAAGCBAEAAAAEgwQBAAAABIQEAQAAAAGFBAEAAAABhgQBAAAAAYcEAQAAAAGIBAEArwYAIYkEAQAAAAGKBAEAAAABiwQBAAAAAQuBBAEAAAABggQBAAAABIMEAQAAAASEBAEAAAABhQQBAAAAAYYEAQAAAAGHBAEAAAABiAQBALAGACGJBAEAAAABigQBAAAAAYsEAQAAAAEH-gMAALEGADD7AwAAkAYAEPwDAACxBgAw_QMBALIGACH-AwIAswYAIf8DQAC0BgAhgARAALQGACELgQQBAAAAAYIEAQAAAASDBAEAAAAEhAQBAAAAAYUEAQAAAAGGBAEAAAABhwQBAAAAAYgEAQCwBgAhiQQBAAAAAYoEAQAAAAGLBAEAAAABCIEEAgAAAAGCBAIAAAAEgwQCAAAABIQEAgAAAAGFBAIAAAABhgQCAAAAAYcEAgAAAAGIBAIAqwYAIQiBBEAAAAABggRAAAAABIMEQAAAAASEBEAAAAABhQRAAAAAAYYEQAAAAAGHBEAAAAABiARAAKwGACEJ-gMAALUGADD7AwAAigYAEPwDAAC1BgAw_wNAAKkGACGABEAAqQYAIYwEAQCnBgAhjQQBAKcGACGOBAIAqAYAIY8EAgCoBgAhCfoDAAC2BgAw-wMAAPcFABD8AwAAtgYAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIY0EAQCyBgAhjgQCALMGACGPBAIAswYAIQr6AwAAtwYAMPsDAADxBQAQ_AMAALcGADD_A0AAqQYAIYAEQACpBgAhjAQBAKcGACGQBAEApwYAIZEEAQCnBgAhkgQBALgGACGTBEAAqQYAIQ4KAAC6BgAgNAAAuwYAIDUAALsGACCBBAEAAAABggQBAAAABYMEAQAAAAWEBAEAAAABhQQBAAAAAYYEAQAAAAGHBAEAAAABiAQBALkGACGJBAEAAAABigQBAAAAAYsEAQAAAAEOCgAAugYAIDQAALsGACA1AAC7BgAggQQBAAAAAYIEAQAAAAWDBAEAAAAFhAQBAAAAAYUEAQAAAAGGBAEAAAABhwQBAAAAAYgEAQC5BgAhiQQBAAAAAYoEAQAAAAGLBAEAAAABCIEEAgAAAAGCBAIAAAAFgwQCAAAABYQEAgAAAAGFBAIAAAABhgQCAAAAAYcEAgAAAAGIBAIAugYAIQuBBAEAAAABggQBAAAABYMEAQAAAAWEBAEAAAABhQQBAAAAAYYEAQAAAAGHBAEAAAABiAQBALsGACGJBAEAAAABigQBAAAAAYsEAQAAAAEK-gMAALwGADD7AwAA3gUAEPwDAAC8BgAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhkAQBALIGACGRBAEAsgYAIZIEAQC9BgAhkwRAALQGACELgQQBAAAAAYIEAQAAAAWDBAEAAAAFhAQBAAAAAYUEAQAAAAGGBAEAAAABhwQBAAAAAYgEAQC7BgAhiQQBAAAAAYoEAQAAAAGLBAEAAAABCvoDAAC-BgAw-wMAANgFABD8AwAAvgYAMP8DQACpBgAhgARAAKkGACGMBAEApwYAIZQEAQCnBgAhlQQCAKgGACGWBAIAqAYAIZcEAQCnBgAhCvoDAAC_BgAw-wMAAMUFABD8AwAAvwYAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIZQEAQCyBgAhlQQCALMGACGWBAIAswYAIZcEAQCyBgAhEPoDAADABgAw-wMAAL8FABD8AwAAwAYAMP8DQACpBgAhgARAAKkGACGMBAEApwYAIZgECADBBgAhmQQBAKcGACGaBAEApwYAIZsEIADCBgAhnAQgAMIGACGdBAEApwYAIZ4EAQCnBgAhnwQBAKcGACGgBAEApwYAIaEEAQCnBgAhDQoAAKsGACA0AACuBgAgNQAArgYAIEYAAK4GACBHAACuBgAggQQIAAAAAYIECAAAAASDBAgAAAAEhAQIAAAAAYUECAAAAAGGBAgAAAABhwQIAAAAAYgECADFBgAhBQoAAKsGACA0AADEBgAgNQAAxAYAIIEEIAAAAAGIBCAAwwYAIQUKAACrBgAgNAAAxAYAIDUAAMQGACCBBCAAAAABiAQgAMMGACECgQQgAAAAAYgEIADEBgAhDQoAAKsGACA0AACuBgAgNQAArgYAIEYAAK4GACBHAACuBgAggQQIAAAAAYIECAAAAASDBAgAAAAEhAQIAAAAAYUECAAAAAGGBAgAAAABhwQIAAAAAYgECADFBgAhEPoDAADGBgAw-wMAAKwFABD8AwAAxgYAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIZgECADHBgAhmQQBALIGACGaBAEAsgYAIZsEIADIBgAhnAQgAMgGACGdBAEAsgYAIZ4EAQCyBgAhnwQBALIGACGgBAEAsgYAIaEEAQCyBgAhCIEECAAAAAGCBAgAAAAEgwQIAAAABIQECAAAAAGFBAgAAAABhgQIAAAAAYcECAAAAAGIBAgArgYAIQKBBCAAAAABiAQgAMQGACEL-gMAAMkGADD7AwAApgUAEPwDAADJBgAw_wNAAKkGACGMBAEApwYAIaIEAQCnBgAhowQIAMEGACGkBAEApwYAIaUEQACpBgAhpgQBALgGACGnBAEAuAYAIQn6AwAAygYAMPsDAACQBQAQ_AMAAMoGADCMBAEApwYAIaIEAQCnBgAhqAQBAKcGACGpBAIAqAYAIaoECADBBgAhqwQIAMEGACEQ-gMAAMsGADD7AwAA-gQAEPwDAADLBgAw_wNAAKkGACGABEAAqQYAIYwEAQCnBgAhpwQBALgGACGsBAEApwYAIa0EAQCnBgAhrgQBAKcGACGvBEAAqQYAIbAEQADMBgAhsQQIAMEGACGyBAgAwQYAIbMECADBBgAhtAQBAKcGACELCgAAugYAIDQAAM4GACA1AADOBgAggQRAAAAAAYIEQAAAAAWDBEAAAAAFhARAAAAAAYUEQAAAAAGGBEAAAAABhwRAAAAAAYgEQADNBgAhCwoAALoGACA0AADOBgAgNQAAzgYAIIEEQAAAAAGCBEAAAAAFgwRAAAAABYQEQAAAAAGFBEAAAAABhgRAAAAAAYcEQAAAAAGIBEAAzQYAIQiBBEAAAAABggRAAAAABYMEQAAAAAWEBEAAAAABhQRAAAAAAYYEQAAAAAGHBEAAAAABiARAAM4GACEh-gMAAM8GADD7AwAA5AQAEPwDAADPBgAw_wNAAKkGACGABEAAqQYAIYwEAQCnBgAhpwQBALgGACGpBAIAqAYAIaoECADBBgAhqwQIAMEGACGuBAEAuAYAIbQEAQCnBgAhtQQBAKcGACG2BAEApwYAIbcEAQCnBgAhuAQBALgGACG5BAEAuAYAIboEAQC4BgAhuwQBALgGACG8BAEAuAYAIb0ECADQBgAhvgQIANAGACG_BAIA0QYAIcAECADQBgAhwQQIANAGACHCBAgA0AYAIcMEAgDRBgAhxAQIANAGACHFBAgA0AYAIcYECADQBgAhxwRAAMwGACHIBEAAzAYAIckEQADMBgAhDQoAALoGACA0AADTBgAgNQAA0wYAIEYAANMGACBHAADTBgAggQQIAAAAAYIECAAAAAWDBAgAAAAFhAQIAAAAAYUECAAAAAGGBAgAAAABhwQIAAAAAYgECADUBgAhDQoAALoGACA0AAC6BgAgNQAAugYAIEYAANMGACBHAAC6BgAggQQCAAAAAYIEAgAAAAWDBAIAAAAFhAQCAAAAAYUEAgAAAAGGBAIAAAABhwQCAAAAAYgEAgDSBgAhDQoAALoGACA0AAC6BgAgNQAAugYAIEYAANMGACBHAAC6BgAggQQCAAAAAYIEAgAAAAWDBAIAAAAFhAQCAAAAAYUEAgAAAAGGBAIAAAABhwQCAAAAAYgEAgDSBgAhCIEECAAAAAGCBAgAAAAFgwQIAAAABYQECAAAAAGFBAgAAAABhgQIAAAAAYcECAAAAAGIBAgA0wYAIQ0KAAC6BgAgNAAA0wYAIDUAANMGACBGAADTBgAgRwAA0wYAIIEECAAAAAGCBAgAAAAFgwQIAAAABYQECAAAAAGFBAgAAAABhgQIAAAAAYcECAAAAAGIBAgA1AYAIQ76AwAA1QYAMPsDAADMBAAQ_AMAANUGADD_A0AAqQYAIYAEQACpBgAhjAQBAKcGACGnBAEAuAYAIcoEAQCnBgAhywQBALgGACHMBAEAuAYAIc0EAQC4BgAhzgQBALgGACHPBAEAuAYAIdAEIADCBgAhEA4AANcGACARAADYBgAg-gMAANYGADD7AwAAKQAQ_AMAANYGADD_A0AAtAYAIYAEQAC0BgAhjAQBALIGACGnBAEAvQYAIcoEAQCyBgAhywQBAL0GACHMBAEAvQYAIc0EAQC9BgAhzgQBAL0GACHPBAEAvQYAIdAEIADIBgAhA9EEAAAlACDSBAAAJQAg0wQAACUAIAPRBAAALAAg0gQAACwAINMEAAAsACAJ-gMAANkGADD7AwAAtAQAEPwDAADZBgAwjAQBAKcGACHUBAEApwYAIdUEAQC4BgAh1gQBAKcGACHXBAEAuAYAIdgEQACpBgAhEfoDAADaBgAw-wMAAJ4EABD8AwAA2gYAMP8DQACpBgAhgARAAKkGACGMBAEApwYAIacEAQC4BgAhtAQBAKcGACG2BAEApwYAIbcEAQC4BgAhyQRAAMwGACHZBAEApwYAIdoEAQCnBgAh2wRAAMwGACHcBEAAzAYAId0ECADBBgAh3gQBALgGACEN-gMAANsGADD7AwAAhgQAEPwDAADbBgAw_wNAAKkGACGABEAAqQYAIYwEAQCnBgAhpwQBALgGACHKBAEApwYAIcsEAQC4BgAhzAQBALgGACHNBAEAuAYAIc4EAQC4BgAh0AQgAMIGACEOFAAA3QYAIPoDAADcBgAw-wMAAPMDABD8AwAA3AYAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIacEAQC9BgAhygQBALIGACHLBAEAvQYAIcwEAQC9BgAhzQQBAL0GACHOBAEAvQYAIdAEIADIBgAhA9EEAAAQACDSBAAAEAAg0wQAABAAIA76AwAA3gYAMPsDAADtAwAQ_AMAAN4GADD_A0AAqQYAIYAEQACpBgAhjAQBAKcGACGnBAEAuAYAIbQEAQCnBgAh3wQBAKcGACHgBAEApwYAIeEEQACpBgAh4gRAAKkGACHjBAEApwYAIeQEAQC4BgAhD_oDAADfBgAw-wMAANcDABD8AwAA3wYAMP8DQACpBgAhgARAAKkGACGMBAEApwYAIc0EAQC4BgAhzgQBALgGACHPBAEAuAYAIeUEAQCnBgAh5gQBALgGACHnBAEAuAYAIegEAQC4BgAh6QQBALgGACHqBAEAuAYAIQ_6AwAA4AYAMPsDAADEAwAQ_AMAAOAGADD_A0AAtAYAIYAEQAC0BgAhjAQBALIGACHNBAEAvQYAIc4EAQC9BgAhzwQBAL0GACHlBAEAsgYAIeYEAQC9BgAh5wQBAL0GACHoBAEAvQYAIekEAQC9BgAh6gQBAL0GACEM-gMAAOEGADD7AwAAvgMAEPwDAADhBgAw_wNAAKkGACGMBAEApwYAIaIEAQC4BgAhowQIAMEGACGkBAEApwYAIaUEQACpBgAhpgQBALgGACGnBAEAuAYAIbYEAQC4BgAhDPoDAADiBgAw-wMAAKQDABD8AwAA4gYAMP8DQACpBgAhjAQBAKcGACGiBAEApwYAIbYEAQCnBgAh6wQBAKcGACHsBAgAwQYAIe0ECADBBgAh7gQIAMEGACHvBAgAwQYAIRL6AwAA4wYAMPsDAACOAwAQ_AMAAOMGADD_A0AAqQYAIYAEQACpBgAhjAQBAKcGACGnBAEAuAYAIawEAQCnBgAhrwRAAKkGACGwBEAAzAYAIbEECADBBgAhswQIAMEGACG0BAEApwYAIeAEAQCnBgAh7QQIAMEGACHwBAgAwQYAIfEECADBBgAh8gQIAMEGACEK-gMAAOQGADD7AwAA-AIAEPwDAADkBgAw_wNAAKkGACGMBAEApwYAIakEAgCoBgAh8wQBAKcGACH0BAEApwYAIfUEAQC4BgAh9gQBALgGACEQ-gMAAOUGADD7AwAA4gIAEPwDAADlBgAw_wNAAKkGACGABEAAqQYAIYwEAQCnBgAhpwQBALgGACGpBAIAqAYAIaoECADBBgAhqwQIAMEGACGtBAEAuAYAIa4EAQCnBgAhtQQBAKcGACHzBAEApwYAIfcEAQCnBgAh-ARAAKkGACEO-gMAAOYGADD7AwAAzAIAEPwDAADmBgAw_wNAAKkGACGABEAAqQYAIYwEAQCnBgAhpwQBALgGACHKBAEApwYAIcsEAQC4BgAhzAQBALgGACHNBAEAuAYAIc4EAQC4BgAhzwQBALgGACHQBCAAwgYAIQ8OAADoBgAg-gMAAOcGADD7AwAAuQIAEPwDAADnBgAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhpwQBAL0GACHKBAEAsgYAIcsEAQC9BgAhzAQBAL0GACHNBAEAvQYAIc4EAQC9BgAhzwQBAL0GACHQBCAAyAYAIQPRBAAAUgAg0gQAAFIAINMEAABSACAQ-gMAAOkGADD7AwAAswIAEPwDAADpBgAw_wNAAKkGACGABEAAqQYAIYwEAQCnBgAh0AQgAMIGACH3BAEApwYAIfkEAQCnBgAh-gQBAKcGACH7BAEApwYAIfwECADBBgAh_QQIAMEGACH-BAIAqAYAIf8EAgCoBgAhgAUCAKgGACEJ-gMAAOoGADD7AwAAnQIAEPwDAADqBgAw_wNAAKkGACGABEAAqQYAIYwEAQCnBgAh0AQgAMIGACGBBQEApwYAIYIFAQCnBgAhCw4AAOgGACAZAADsBgAg-gMAAOsGADD7AwAAigIAEPwDAADrBgAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAh0AQgAMgGACGBBQEAsgYAIYIFAQCyBgAhA9EEAABNACDSBAAATQAg0wQAAE0AICT6AwAA7QYAMPsDAACEAgAQ_AMAAO0GADD_A0AAqQYAIYAEQACpBgAhjAQBAKcGACGnBAEAuAYAIakEAgCoBgAhtgQBAKcGACG4BAEAuAYAIboEAQC4BgAhuwQBALgGACG8BAEAuAYAIb0ECADQBgAhvgQIANAGACG_BAIA0QYAIcAECADQBgAhwQQIANAGACHCBAgA0AYAIcMEAgDRBgAhxAQIANAGACHFBAgA0AYAIcYECADQBgAh8wQBALgGACGDBQEAuAYAIYQFAQC4BgAhhQUBALgGACGGBQEAuAYAIYcFAQC4BgAhiAUIAMEGACGJBQgAwQYAIYoFCADBBgAhiwUIAMEGACGMBQgAwQYAIY0FCADBBgAhjgUIAMEGACER-gMAAO4GADD7AwAA6gEAEPwDAADuBgAw_wNAAKkGACGABEAAqQYAIYwEAQCnBgAhpwQBALgGACGxBAgAwQYAIbIECADBBgAhswQIAMEGACG0BAEApwYAIccEQACpBgAh4AQBAKcGACGMBQgAwQYAIY8FAQCnBgAhkAVAAMwGACGRBQgAwQYAIRj6AwAA7wYAMPsDAADUAQAQ_AMAAO8GADD_A0AAqQYAIYAEQACpBgAhjAQBAKcGACGnBAEAuAYAIb0ECADQBgAhvgQIANAGACG_BAIA0QYAIcAECADQBgAhwQQIANAGACHCBAgA0AYAIcMEAgDRBgAhxAQIANAGACHFBAgA0AYAIcYECADQBgAh4AQBAKcGACGSBQEApwYAIZMFAQC4BgAhlAUBALgGACGVBQEAuAYAIZYFQACpBgAhlwVAAMwGACEj-gMAAPAGADD7AwAAvAEAEPwDAADwBgAw_wNAAKkGACGABEAAqQYAIYwEAQCnBgAhvQQIANAGACG-BAgA0AYAIb8EAgDRBgAhwAQIANAGACHBBAgA0AYAIcIECADQBgAhwwQCANEGACHEBAgA0AYAIcUECADQBgAhxgQIANAGACHgBAEApwYAIZgFQACpBgAhmQUBALgGACGaBQEAuAYAIZsFAQC4BgAhnAUBALgGACGdBQEAuAYAIZ4FAQC4BgAhnwUBALgGACGgBQEAuAYAIaEFAQC4BgAhogUBALgGACGjBQgA0AYAIaQFCADQBgAhpQUBALgGACGmBQEAuAYAIacFAQC4BgAhqAUBALgGACGpBUAAzAYAIQn6AwAA8QYAMPsDAACmAQAQ_AMAAPEGADD9AwEApwYAIf8DQACpBgAhjAQBAKcGACHHBEAAqQYAIeAEAQCnBgAhqgUCAKgGACEN-gMAAPIGADD7AwAAkAEAEPwDAADyBgAw_wNAAKkGACGABEAAqQYAIYwEAQCnBgAhpwQBALgGACHKBAEApwYAIcwEAQCnBgAhzQQBALgGACHOBAEAuAYAIasFAQC4BgAhrAUBALgGACETBgAA9gYAIBEAAPcGACAeAAD1BgAgHwAA9AYAICAAAPgGACAhAAD5BgAg-gMAAPMGADD7AwAAfQAQ_AMAAPMGADD_A0AAtAYAIYAEQAC0BgAhjAQBALIGACGnBAEAvQYAIcoEAQCyBgAhzAQBALIGACHNBAEAvQYAIc4EAQC9BgAhqwUBAL0GACGsBQEAvQYAIQPRBAAAAwAg0gQAAAMAINMEAAADACAD0QQAAAcAINIEAAAHACDTBAAABwAgA9EEAAAgACDSBAAAIAAg0wQAACAAIAPRBAAAHgAg0gQAAB4AINMEAAAeACAD0QQAAG4AINIEAABuACDTBAAAbgAgA9EEAAByACDSBAAAcgAg0wQAAHIAIAL9AwEAAAABqgUCAAAAAQoDAAD8BgAg-gMAAPsGADD7AwAAcgAQ_AMAAPsGADD9AwEAsgYAIf8DQAC0BgAhjAQBALIGACHHBEAAtAYAIeAEAQCyBgAhqgUCALMGACEVBgAA9gYAIBEAAPcGACAeAAD1BgAgHwAA9AYAICAAAPgGACAhAAD5BgAg-gMAAPMGADD7AwAAfQAQ_AMAAPMGADD_A0AAtAYAIYAEQAC0BgAhjAQBALIGACGnBAEAvQYAIcoEAQCyBgAhzAQBALIGACHNBAEAvQYAIc4EAQC9BgAhqwUBAL0GACGsBQEAvQYAIbEFAAB9ACCyBQAAfQAgDwMAAPwGACD6AwAA_QYAMPsDAABuABD8AwAA_QYAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIacEAQC9BgAhtAQBALIGACHfBAEAsgYAIeAEAQCyBgAh4QRAALQGACHiBEAAtAYAIeMEAQCyBgAh5AQBAL0GACEVAwAA_AYAIAYAAIAHACAJAACBBwAg-gMAAP4GADD7AwAAHgAQ_AMAAP4GADD_A0AAtAYAIYAEQAC0BgAhjAQBALIGACGnBAEAvQYAIawEAQCyBgAhrwRAALQGACGwBEAA_wYAIbEECADHBgAhswQIAMcGACG0BAEAsgYAIeAEAQCyBgAh7QQIAMcGACHwBAgAxwYAIfEECADHBgAh8gQIAMcGACEIgQRAAAAAAYIEQAAAAAWDBEAAAAAFhARAAAAAAYUEQAAAAAGGBEAAAAABhwRAAAAAAYgEQADOBgAhA9EEAAAVACDSBAAAFQAg0wQAABUAIAPRBAAAGgAg0gQAABoAINMEAAAaACAXAwAA_AYAIAUAAIMHACAJAACBBwAgCwAAhAcAIAwAAN0GACATAADXBgAg-gMAAIIHADD7AwAAIAAQ_AMAAIIHADD_A0AAtAYAIYAEQAC0BgAhjAQBALIGACGnBAEAvQYAIbEECADHBgAhsgQIAMcGACGzBAgAxwYAIbQEAQCyBgAhxwRAALQGACHgBAEAsgYAIYwFCADHBgAhjwUBALIGACGQBUAA_wYAIZEFCADHBgAhA9EEAAAMACDSBAAADAAg0wQAAAwAIBAHAACjBwAgCAAAnAcAIPoDAACiBwAw-wMAABUAEPwDAACiBwAw_wNAALQGACGMBAEAsgYAIaIEAQCyBgAhtgQBALIGACHrBAEAsgYAIewECADHBgAh7QQIAMcGACHuBAgAxwYAIe8ECADHBgAhsQUAABUAILIFAAAVACALGwAAhgcAIPoDAACFBwAw-wMAAFoAEPwDAACFBwAw_wNAALQGACGMBAEAsgYAIakEAgCzBgAh8wQBALIGACH0BAEAsgYAIfUEAQC9BgAh9gQBAL0GACEWDgAA6AYAIBoAAIgHACAcAACMBwAgHQAAgwcAIPoDAACLBwAw-wMAAE0AEPwDAACLBwAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAh0AQgAMgGACH3BAEAsgYAIfkEAQCyBgAh-gQBALIGACH7BAEAsgYAIfwECADHBgAh_QQIAMcGACH-BAIAswYAIf8EAgCzBgAhgAUCALMGACGxBQAATQAgsgUAAE0AIBMPAACJBwAgGgAAiAcAIBsAAIYHACD6AwAAhwcAMPsDAABSABD8AwAAhwcAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIacEAQC9BgAhqQQCALMGACGqBAgAxwYAIasECADHBgAhrQQBAL0GACGuBAEAsgYAIbUEAQCyBgAh8wQBALIGACH3BAEAsgYAIfgEQAC0BgAhDQ4AAOgGACAZAADsBgAg-gMAAOsGADD7AwAAigIAEPwDAADrBgAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAh0AQgAMgGACGBBQEAsgYAIYIFAQCyBgAhsQUAAIoCACCyBQAAigIAIBEOAADoBgAg-gMAAOcGADD7AwAAuQIAEPwDAADnBgAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhpwQBAL0GACHKBAEAsgYAIcsEAQC9BgAhzAQBAL0GACHNBAEAvQYAIc4EAQC9BgAhzwQBAL0GACHQBCAAyAYAIbEFAAC5AgAgsgUAALkCACAE9wQBAAAAAfkEAQAAAAH6BAEAAAAB-wQBAAAAARQOAADoBgAgGgAAiAcAIBwAAIwHACAdAACDBwAg-gMAAIsHADD7AwAATQAQ_AMAAIsHADD_A0AAtAYAIYAEQAC0BgAhjAQBALIGACHQBCAAyAYAIfcEAQCyBgAh-QQBALIGACH6BAEAsgYAIfsEAQCyBgAh_AQIAMcGACH9BAgAxwYAIf4EAgCzBgAh_wQCALMGACGABQIAswYAIQPRBAAAWgAg0gQAAFoAINMEAABaACAKFgAAjgcAIPoDAACNBwAw-wMAAEYAEPwDAACNBwAwjAQBALIGACHUBAEAsgYAIdUEAQC9BgAh1gQBALIGACHXBAEAvQYAIdgEQAC0BgAhFwgAAJwHACANAAClBwAgFQAApgcAIBcAAKcHACD6AwAApAcAMPsDAAAQABD8AwAApAcAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIacEAQC9BgAhtAQBALIGACG2BAEAsgYAIbcEAQC9BgAhyQRAAP8GACHZBAEAsgYAIdoEAQCyBgAh2wRAAP8GACHcBEAA_wYAId0ECADHBgAh3gQBAL0GACGxBQAAEAAgsgUAABAAIAwHAACQBwAg-gMAAI8HADD7AwAANAAQ_AMAAI8HADD_A0AAtAYAIYwEAQCyBgAhogQBALIGACGjBAgAxwYAIaQEAQCyBgAhpQRAALQGACGmBAEAvQYAIacEAQC9BgAhFQkAAJgHACAOAACXBwAgDwAAlgcAIPoDAACVBwAw-wMAACwAEPwDAACVBwAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhpwQBAL0GACGsBAEAsgYAIa0EAQCyBgAhrgQBALIGACGvBEAAtAYAIbAEQAD_BgAhsQQIAMcGACGyBAgAxwYAIbMECADHBgAhtAQBALIGACGxBQAALAAgsgUAACwAIAKiBAEAAAABqAQBAAAAAQsHAACQBwAgEAAAkwcAIPoDAACSBwAw-wMAADAAEPwDAACSBwAwjAQBALIGACGiBAEAsgYAIagEAQCyBgAhqQQCALMGACGqBAgAxwYAIasECADHBgAhJwgAAJwHACANAACdBwAgDwAAngcAIBIAAJcHACD6AwAAmQcAMPsDAAAlABD8AwAAmQcAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIacEAQC9BgAhqQQCALMGACGqBAgAxwYAIasECADHBgAhrgQBAL0GACG0BAEAsgYAIbUEAQCyBgAhtgQBALIGACG3BAEAsgYAIbgEAQC9BgAhuQQBAL0GACG6BAEAvQYAIbsEAQC9BgAhvAQBAL0GACG9BAgAmgcAIb4ECACaBwAhvwQCAJsHACHABAgAmgcAIcEECACaBwAhwgQIAJoHACHDBAIAmwcAIcQECACaBwAhxQQIAJoHACHGBAgAmgcAIccEQAD_BgAhyARAAP8GACHJBEAA_wYAIbEFAAAlACCyBQAAJQAgAq0EAQAAAAGuBAEAAAABEwkAAJgHACAOAACXBwAgDwAAlgcAIPoDAACVBwAw-wMAACwAEPwDAACVBwAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhpwQBAL0GACGsBAEAsgYAIa0EAQCyBgAhrgQBALIGACGvBEAAtAYAIbAEQAD_BgAhsQQIAMcGACGyBAgAxwYAIbMECADHBgAhtAQBALIGACESDgAA1wYAIBEAANgGACD6AwAA1gYAMPsDAAApABD8AwAA1gYAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIacEAQC9BgAhygQBALIGACHLBAEAvQYAIcwEAQC9BgAhzQQBAL0GACHOBAEAvQYAIc8EAQC9BgAh0AQgAMgGACGxBQAAKQAgsgUAACkAIAPRBAAAMAAg0gQAADAAINMEAAAwACAD0QQAADQAINIEAAA0ACDTBAAANAAgJQgAAJwHACANAACdBwAgDwAAngcAIBIAAJcHACD6AwAAmQcAMPsDAAAlABD8AwAAmQcAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIacEAQC9BgAhqQQCALMGACGqBAgAxwYAIasECADHBgAhrgQBAL0GACG0BAEAsgYAIbUEAQCyBgAhtgQBALIGACG3BAEAsgYAIbgEAQC9BgAhuQQBAL0GACG6BAEAvQYAIbsEAQC9BgAhvAQBAL0GACG9BAgAmgcAIb4ECACaBwAhvwQCAJsHACHABAgAmgcAIcEECACaBwAhwgQIAJoHACHDBAIAmwcAIcQECACaBwAhxQQIAJoHACHGBAgAmgcAIccEQAD_BgAhyARAAP8GACHJBEAA_wYAIQiBBAgAAAABggQIAAAABYMECAAAAAWEBAgAAAABhQQIAAAAAYYECAAAAAGHBAgAAAABiAQIANMGACEIgQQCAAAAAYIEAgAAAAWDBAIAAAAFhAQCAAAAAYUEAgAAAAGGBAIAAAABhwQCAAAAAYgEAgC6BgAhGQMAAPwGACAFAACDBwAgCQAAgQcAIAsAAIQHACAMAADdBgAgEwAA1wYAIPoDAACCBwAw-wMAACAAEPwDAACCBwAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhpwQBAL0GACGxBAgAxwYAIbIECADHBgAhswQIAMcGACG0BAEAsgYAIccEQAC0BgAh4AQBALIGACGMBQgAxwYAIY8FAQCyBgAhkAVAAP8GACGRBQgAxwYAIbEFAAAgACCyBQAAIAAgKwgAAJwHACAMAADdBgAgEwAA1wYAIBgAAKkHACAbAACqBwAg-gMAAKgHADD7AwAADAAQ_AMAAKgHADD_A0AAtAYAIYAEQAC0BgAhjAQBALIGACGnBAEAvQYAIakEAgCzBgAhtgQBALIGACG4BAEAvQYAIboEAQC9BgAhuwQBAL0GACG8BAEAvQYAIb0ECACaBwAhvgQIAJoHACG_BAIAmwcAIcAECACaBwAhwQQIAJoHACHCBAgAmgcAIcMEAgCbBwAhxAQIAJoHACHFBAgAmgcAIcYECACaBwAh8wQBAL0GACGDBQEAvQYAIYQFAQC9BgAhhQUBAL0GACGGBQEAvQYAIYcFAQC9BgAhiAUIAMcGACGJBQgAxwYAIYoFCADHBgAhiwUIAMcGACGMBQgAxwYAIY0FCADHBgAhjgUIAMcGACGxBQAADAAgsgUAAAwAIBIOAADXBgAgEQAA2AYAIPoDAADWBgAw-wMAACkAEPwDAADWBgAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhpwQBAL0GACHKBAEAsgYAIcsEAQC9BgAhzAQBAL0GACHNBAEAvQYAIc4EAQC9BgAhzwQBAL0GACHQBCAAyAYAIbEFAAApACCyBQAAKQAgDgcAAKAHACAIAAChBwAg-gMAAJ8HADD7AwAAGgAQ_AMAAJ8HADD_A0AAtAYAIYwEAQCyBgAhogQBAL0GACGjBAgAxwYAIaQEAQCyBgAhpQRAALQGACGmBAEAvQYAIacEAQC9BgAhtgQBAL0GACEXAwAA_AYAIAYAAIAHACAJAACBBwAg-gMAAP4GADD7AwAAHgAQ_AMAAP4GADD_A0AAtAYAIYAEQAC0BgAhjAQBALIGACGnBAEAvQYAIawEAQCyBgAhrwRAALQGACGwBEAA_wYAIbEECADHBgAhswQIAMcGACG0BAEAsgYAIeAEAQCyBgAh7QQIAMcGACHwBAgAxwYAIfEECADHBgAh8gQIAMcGACGxBQAAHgAgsgUAAB4AIBkDAAD8BgAgBQAAgwcAIAkAAIEHACALAACEBwAgDAAA3QYAIBMAANcGACD6AwAAggcAMPsDAAAgABD8AwAAggcAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIacEAQC9BgAhsQQIAMcGACGyBAgAxwYAIbMECADHBgAhtAQBALIGACHHBEAAtAYAIeAEAQCyBgAhjAUIAMcGACGPBQEAsgYAIZAFQAD_BgAhkQUIAMcGACGxBQAAIAAgsgUAACAAIA4HAACjBwAgCAAAnAcAIPoDAACiBwAw-wMAABUAEPwDAACiBwAw_wNAALQGACGMBAEAsgYAIaIEAQCyBgAhtgQBALIGACHrBAEAsgYAIewECADHBgAh7QQIAMcGACHuBAgAxwYAIe8ECADHBgAhFwMAAPwGACAGAACABwAgCQAAgQcAIPoDAAD-BgAw-wMAAB4AEPwDAAD-BgAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhpwQBAL0GACGsBAEAsgYAIa8EQAC0BgAhsARAAP8GACGxBAgAxwYAIbMECADHBgAhtAQBALIGACHgBAEAsgYAIe0ECADHBgAh8AQIAMcGACHxBAgAxwYAIfIECADHBgAhsQUAAB4AILIFAAAeACAVCAAAnAcAIA0AAKUHACAVAACmBwAgFwAApwcAIPoDAACkBwAw-wMAABAAEPwDAACkBwAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhpwQBAL0GACG0BAEAsgYAIbYEAQCyBgAhtwQBAL0GACHJBEAA_wYAIdkEAQCyBgAh2gQBALIGACHbBEAA_wYAIdwEQAD_BgAh3QQIAMcGACHeBAEAvQYAISsIAACcBwAgDAAA3QYAIBMAANcGACAYAACpBwAgGwAAqgcAIPoDAACoBwAw-wMAAAwAEPwDAACoBwAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhpwQBAL0GACGpBAIAswYAIbYEAQCyBgAhuAQBAL0GACG6BAEAvQYAIbsEAQC9BgAhvAQBAL0GACG9BAgAmgcAIb4ECACaBwAhvwQCAJsHACHABAgAmgcAIcEECACaBwAhwgQIAJoHACHDBAIAmwcAIcQECACaBwAhxQQIAJoHACHGBAgAmgcAIfMEAQC9BgAhgwUBAL0GACGEBQEAvQYAIYUFAQC9BgAhhgUBAL0GACGHBQEAvQYAIYgFCADHBgAhiQUIAMcGACGKBQgAxwYAIYsFCADHBgAhjAUIAMcGACGNBQgAxwYAIY4FCADHBgAhsQUAAAwAILIFAAAMACAQFAAA3QYAIPoDAADcBgAw-wMAAPMDABD8AwAA3AYAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIacEAQC9BgAhygQBALIGACHLBAEAvQYAIcwEAQC9BgAhzQQBAL0GACHOBAEAvQYAIdAEIADIBgAhsQUAAPMDACCyBQAA8wMAIAPRBAAARgAg0gQAAEYAINMEAABGACApCAAAnAcAIAwAAN0GACATAADXBgAgGAAAqQcAIBsAAKoHACD6AwAAqAcAMPsDAAAMABD8AwAAqAcAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIacEAQC9BgAhqQQCALMGACG2BAEAsgYAIbgEAQC9BgAhugQBAL0GACG7BAEAvQYAIbwEAQC9BgAhvQQIAJoHACG-BAgAmgcAIb8EAgCbBwAhwAQIAJoHACHBBAgAmgcAIcIECACaBwAhwwQCAJsHACHEBAgAmgcAIcUECACaBwAhxgQIAJoHACHzBAEAvQYAIYMFAQC9BgAhhAUBAL0GACGFBQEAvQYAIYYFAQC9BgAhhwUBAL0GACGIBQgAxwYAIYkFCADHBgAhigUIAMcGACGLBQgAxwYAIYwFCADHBgAhjQUIAMcGACGOBQgAxwYAIR0DAAD8BgAgBAAArAcAIB0AAIMHACD6AwAAqwcAMPsDAAAHABD8AwAAqwcAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIacEAQC9BgAhvQQIAJoHACG-BAgAmgcAIb8EAgCbBwAhwAQIAJoHACHBBAgAmgcAIcIECACaBwAhwwQCAJsHACHEBAgAmgcAIcUECACaBwAhxgQIAJoHACHgBAEAsgYAIZIFAQCyBgAhkwUBAL0GACGUBQEAvQYAIZUFAQC9BgAhlgVAALQGACGXBUAA_wYAIbEFAAAHACCyBQAABwAgFg4AAOgGACAaAACIBwAgHAAAjAcAIB0AAIMHACD6AwAAiwcAMPsDAABNABD8AwAAiwcAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIdAEIADIBgAh9wQBALIGACH5BAEAsgYAIfoEAQCyBgAh-wQBALIGACH8BAgAxwYAIf0ECADHBgAh_gQCALMGACH_BAIAswYAIYAFAgCzBgAhsQUAAE0AILIFAABNACAbAwAA_AYAIAQAAKwHACAdAACDBwAg-gMAAKsHADD7AwAABwAQ_AMAAKsHADD_A0AAtAYAIYAEQAC0BgAhjAQBALIGACGnBAEAvQYAIb0ECACaBwAhvgQIAJoHACG_BAIAmwcAIcAECACaBwAhwQQIAJoHACHCBAgAmgcAIcMEAgCbBwAhxAQIAJoHACHFBAgAmgcAIcYECACaBwAh4AQBALIGACGSBQEAsgYAIZMFAQC9BgAhlAUBAL0GACGVBQEAvQYAIZYFQAC0BgAhlwVAAP8GACEnAwAA_AYAIB4AAPUGACD6AwAArQcAMPsDAAADABD8AwAArQcAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIb0ECACaBwAhvgQIAJoHACG_BAIAmwcAIcAECACaBwAhwQQIAJoHACHCBAgAmgcAIcMEAgCbBwAhxAQIAJoHACHFBAgAmgcAIcYECACaBwAh4AQBALIGACGYBUAAtAYAIZkFAQC9BgAhmgUBAL0GACGbBQEAvQYAIZwFAQC9BgAhnQUBAL0GACGeBQEAvQYAIZ8FAQC9BgAhoAUBAL0GACGhBQEAvQYAIaIFAQC9BgAhowUIAJoHACGkBQgAmgcAIaUFAQC9BgAhpgUBAL0GACGnBQEAvQYAIagFAQC9BgAhqQVAAP8GACGxBQAAAwAgsgUAAAMAICUDAAD8BgAgHgAA9QYAIPoDAACtBwAw-wMAAAMAEPwDAACtBwAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhvQQIAJoHACG-BAgAmgcAIb8EAgCbBwAhwAQIAJoHACHBBAgAmgcAIcIECACaBwAhwwQCAJsHACHEBAgAmgcAIcUECACaBwAhxgQIAJoHACHgBAEAsgYAIZgFQAC0BgAhmQUBAL0GACGaBQEAvQYAIZsFAQC9BgAhnAUBAL0GACGdBQEAvQYAIZ4FAQC9BgAhnwUBAL0GACGgBQEAvQYAIaEFAQC9BgAhogUBAL0GACGjBQgAmgcAIaQFCACaBwAhpQUBAL0GACGmBQEAvQYAIacFAQC9BgAhqAUBAL0GACGpBUAA_wYAIQAAAAAAAbYFAQAAAAEFtgUCAAAAAbwFAgAAAAG9BQIAAAABvgUCAAAAAb8FAgAAAAEBtgVAAAAAAQAAAAAAAAAAAAG2BQEAAAABAAAAAAAAAAAAAAW2BQgAAAABvAUIAAAAAb0FCAAAAAG-BQgAAAABvwUIAAAAAQG2BSAAAAABAAAAAAAFLgAAvg0AIC8AAMENACCzBQAAvw0AILQFAADADQAguQUAAC4AIAMuAAC-DQAgswUAAL8NACC5BQAALgAgAAAAAAAFLgAAtg0AIC8AALwNACCzBQAAtw0AILQFAAC7DQAguQUAAC4AIAUuAAC0DQAgLwAAuQ0AILMFAAC1DQAgtAUAALgNACC5BQAAJwAgAy4AALYNACCzBQAAtw0AILkFAAAuACADLgAAtA0AILMFAAC1DQAguQUAACcAIAAAAAAAAbYFQAAAAAEFLgAArQ0AIC8AALINACCzBQAArg0AILQFAACxDQAguQUAALcEACALLgAA8QcAMC8AAPYHADCzBQAA8gcAMLQFAADzBwAwtQUAAPQHACC2BQAA9QcAMLcFAAD1BwAwuAUAAPUHADC5BQAA9QcAMLoFAAD3BwAwuwUAAPgHADALLgAA5QcAMC8AAOoHADCzBQAA5gcAMLQFAADnBwAwtQUAAOgHACC2BQAA6QcAMLcFAADpBwAwuAUAAOkHADC5BQAA6QcAMLoFAADrBwAwuwUAAOwHADAH_wNAAAAAAYwEAQAAAAGjBAgAAAABpAQBAAAAAaUEQAAAAAGmBAEAAAABpwQBAAAAAQIAAAA2ACAuAADwBwAgAwAAADYAIC4AAPAHACAvAADvBwAgAScAALANADAMBwAAkAcAIPoDAACPBwAw-wMAADQAEPwDAACPBwAw_wNAALQGACGMBAEAAAABogQBALIGACGjBAgAxwYAIaQEAQCyBgAhpQRAALQGACGmBAEAvQYAIacEAQC9BgAhAgAAADYAICcAAO8HACACAAAA7QcAICcAAO4HACAL-gMAAOwHADD7AwAA7QcAEPwDAADsBwAw_wNAALQGACGMBAEAsgYAIaIEAQCyBgAhowQIAMcGACGkBAEAsgYAIaUEQAC0BgAhpgQBAL0GACGnBAEAvQYAIQv6AwAA7AcAMPsDAADtBwAQ_AMAAOwHADD_A0AAtAYAIYwEAQCyBgAhogQBALIGACGjBAgAxwYAIaQEAQCyBgAhpQRAALQGACGmBAEAvQYAIacEAQC9BgAhB_8DQAC1BwAhjAQBALMHACGjBAgAygcAIaQEAQCzBwAhpQRAALUHACGmBAEAvwcAIacEAQC_BwAhB_8DQAC1BwAhjAQBALMHACGjBAgAygcAIaQEAQCzBwAhpQRAALUHACGmBAEAvwcAIacEAQC_BwAhB_8DQAAAAAGMBAEAAAABowQIAAAAAaQEAQAAAAGlBEAAAAABpgQBAAAAAacEAQAAAAEGEAAA2wcAIIwEAQAAAAGoBAEAAAABqQQCAAAAAaoECAAAAAGrBAgAAAABAgAAADIAIC4AAPwHACADAAAAMgAgLgAA_AcAIC8AAPsHACABJwAArw0AMAwHAACQBwAgEAAAkwcAIPoDAACSBwAw-wMAADAAEPwDAACSBwAwjAQBAAAAAaIEAQCyBgAhqAQBALIGACGpBAIAswYAIaoECADHBgAhqwQIAMcGACGvBQAAkQcAIAIAAAAyACAnAAD7BwAgAgAAAPkHACAnAAD6BwAgCfoDAAD4BwAw-wMAAPkHABD8AwAA-AcAMIwEAQCyBgAhogQBALIGACGoBAEAsgYAIakEAgCzBgAhqgQIAMcGACGrBAgAxwYAIQn6AwAA-AcAMPsDAAD5BwAQ_AMAAPgHADCMBAEAsgYAIaIEAQCyBgAhqAQBALIGACGpBAIAswYAIaoECADHBgAhqwQIAMcGACEFjAQBALMHACGoBAEAswcAIakEAgC0BwAhqgQIAMoHACGrBAgAygcAIQYQAADZBwAgjAQBALMHACGoBAEAswcAIakEAgC0BwAhqgQIAMoHACGrBAgAygcAIQYQAADbBwAgjAQBAAAAAagEAQAAAAGpBAIAAAABqgQIAAAAAasECAAAAAEDLgAArQ0AILMFAACuDQAguQUAALcEACAELgAA8QcAMLMFAADyBwAwtQUAAPQHACC5BQAA9QcAMAQuAADlBwAwswUAAOYHADC1BQAA6AcAILkFAADpBwAwAAAAAAAFtgUIAAAAAbwFCAAAAAG9BQgAAAABvgUIAAAAAb8FCAAAAAEFtgUCAAAAAbwFAgAAAAG9BQIAAAABvgUCAAAAAb8FAgAAAAEFLgAAoQ0AIC8AAKsNACCzBQAAog0AILQFAACqDQAguQUAAGkAIAUuAACfDQAgLwAAqA0AILMFAACgDQAgtAUAAKcNACC5BQAADgAgBy4AAJ0NACAvAAClDQAgswUAAJ4NACC0BQAApA0AILcFAAApACC4BQAAKQAguQUAALcEACALLgAAiwgAMC8AAI8IADCzBQAAjAgAMLQFAACNCAAwtQUAAI4IACC2BQAA9QcAMLcFAAD1BwAwuAUAAPUHADC5BQAA9QcAMLoFAACQCAAwuwUAAPgHADAGBwAA2gcAIIwEAQAAAAGiBAEAAAABqQQCAAAAAaoECAAAAAGrBAgAAAABAgAAADIAIC4AAJMIACADAAAAMgAgLgAAkwgAIC8AAJIIACABJwAAow0AMAIAAAAyACAnAACSCAAgAgAAAPkHACAnAACRCAAgBYwEAQCzBwAhogQBALMHACGpBAIAtAcAIaoECADKBwAhqwQIAMoHACEGBwAA2AcAIIwEAQCzBwAhogQBALMHACGpBAIAtAcAIaoECADKBwAhqwQIAMoHACEGBwAA2gcAIIwEAQAAAAGiBAEAAAABqQQCAAAAAaoECAAAAAGrBAgAAAABAy4AAKENACCzBQAAog0AILkFAABpACADLgAAnw0AILMFAACgDQAguQUAAA4AIAMuAACdDQAgswUAAJ4NACC5BQAAtwQAIAQuAACLCAAwswUAAIwIADC1BQAAjggAILkFAAD1BwAwAAAACy4AAKkIADAvAACuCAAwswUAAKoIADC0BQAAqwgAMLUFAACsCAAgtgUAAK0IADC3BQAArQgAMLgFAACtCAAwuQUAAK0IADC6BQAArwgAMLsFAACwCAAwCy4AAJ0IADAvAACiCAAwswUAAJ4IADC0BQAAnwgAMLUFAACgCAAgtgUAAKEIADC3BQAAoQgAMLgFAAChCAAwuQUAAKEIADC6BQAAowgAMLsFAACkCAAwDgkAAP8HACAOAAD-BwAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAawEAQAAAAGtBAEAAAABrwRAAAAAAbAEQAAAAAGxBAgAAAABsgQIAAAAAbMECAAAAAG0BAEAAAABAgAAAC4AIC4AAKgIACADAAAALgAgLgAAqAgAIC8AAKcIACABJwAAnA0AMBQJAACYBwAgDgAAlwcAIA8AAJYHACD6AwAAlQcAMPsDAAAsABD8AwAAlQcAMP8DQAC0BgAhgARAALQGACGMBAEAAAABpwQBAL0GACGsBAEAAAABrQQBALIGACGuBAEAsgYAIa8EQAC0BgAhsARAAP8GACGxBAgAxwYAIbIECADHBgAhswQIAMcGACG0BAEAsgYAIbAFAACUBwAgAgAAAC4AICcAAKcIACACAAAApQgAICcAAKYIACAQ-gMAAKQIADD7AwAApQgAEPwDAACkCAAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhpwQBAL0GACGsBAEAsgYAIa0EAQCyBgAhrgQBALIGACGvBEAAtAYAIbAEQAD_BgAhsQQIAMcGACGyBAgAxwYAIbMECADHBgAhtAQBALIGACEQ-gMAAKQIADD7AwAApQgAEPwDAACkCAAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhpwQBAL0GACGsBAEAsgYAIa0EAQCyBgAhrgQBALIGACGvBEAAtAYAIbAEQAD_BgAhsQQIAMcGACGyBAgAxwYAIbMECADHBgAhtAQBALIGACEM_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACGsBAEAswcAIa0EAQCzBwAhrwRAALUHACGwBEAA4QcAIbEECADKBwAhsgQIAMoHACGzBAgAygcAIbQEAQCzBwAhDgkAAOQHACAOAADjBwAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACGsBAEAswcAIa0EAQCzBwAhrwRAALUHACGwBEAA4QcAIbEECADKBwAhsgQIAMoHACGzBAgAygcAIbQEAQCzBwAhDgkAAP8HACAOAAD-BwAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAawEAQAAAAGtBAEAAAABrwRAAAAAAbAEQAAAAAGxBAgAAAABsgQIAAAAAbMECAAAAAG0BAEAAAABIAgAAJQIACANAACVCAAgEgAAlwgAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGpBAIAAAABqgQIAAAAAasECAAAAAG0BAEAAAABtQQBAAAAAbYEAQAAAAG3BAEAAAABuAQBAAAAAbkEAQAAAAG6BAEAAAABuwQBAAAAAbwEAQAAAAG9BAgAAAABvgQIAAAAAb8EAgAAAAHABAgAAAABwQQIAAAAAcIECAAAAAHDBAIAAAABxAQIAAAAAcUECAAAAAHGBAgAAAABxwRAAAAAAcgEQAAAAAHJBEAAAAABAgAAACcAIC4AALQIACADAAAAJwAgLgAAtAgAIC8AALMIACABJwAAmw0AMCUIAACcBwAgDQAAnQcAIA8AAJ4HACASAACXBwAg-gMAAJkHADD7AwAAJQAQ_AMAAJkHADD_A0AAtAYAIYAEQAC0BgAhjAQBAAAAAacEAQC9BgAhqQQCALMGACGqBAgAxwYAIasECADHBgAhrgQBAL0GACG0BAEAsgYAIbUEAQAAAAG2BAEAsgYAIbcEAQCyBgAhuAQBAL0GACG5BAEAvQYAIboEAQC9BgAhuwQBAL0GACG8BAEAvQYAIb0ECACaBwAhvgQIAJoHACG_BAIAmwcAIcAECACaBwAhwQQIAJoHACHCBAgAmgcAIcMEAgCbBwAhxAQIAJoHACHFBAgAmgcAIcYECACaBwAhxwRAAP8GACHIBEAA_wYAIckEQAD_BgAhAgAAACcAICcAALMIACACAAAAsQgAICcAALIIACAh-gMAALAIADD7AwAAsQgAEPwDAACwCAAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhpwQBAL0GACGpBAIAswYAIaoECADHBgAhqwQIAMcGACGuBAEAvQYAIbQEAQCyBgAhtQQBALIGACG2BAEAsgYAIbcEAQCyBgAhuAQBAL0GACG5BAEAvQYAIboEAQC9BgAhuwQBAL0GACG8BAEAvQYAIb0ECACaBwAhvgQIAJoHACG_BAIAmwcAIcAECACaBwAhwQQIAJoHACHCBAgAmgcAIcMEAgCbBwAhxAQIAJoHACHFBAgAmgcAIcYECACaBwAhxwRAAP8GACHIBEAA_wYAIckEQAD_BgAhIfoDAACwCAAw-wMAALEIABD8AwAAsAgAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIacEAQC9BgAhqQQCALMGACGqBAgAxwYAIasECADHBgAhrgQBAL0GACG0BAEAsgYAIbUEAQCyBgAhtgQBALIGACG3BAEAsgYAIbgEAQC9BgAhuQQBAL0GACG6BAEAvQYAIbsEAQC9BgAhvAQBAL0GACG9BAgAmgcAIb4ECACaBwAhvwQCAJsHACHABAgAmgcAIcEECACaBwAhwgQIAJoHACHDBAIAmwcAIcQECACaBwAhxQQIAJoHACHGBAgAmgcAIccEQAD_BgAhyARAAP8GACHJBEAA_wYAIR3_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIakEAgC0BwAhqgQIAMoHACGrBAgAygcAIbQEAQCzBwAhtQQBALMHACG2BAEAswcAIbcEAQCzBwAhuAQBAL8HACG5BAEAvwcAIboEAQC_BwAhuwQBAL8HACG8BAEAvwcAIb0ECACFCAAhvgQIAIUIACG_BAIAhggAIcAECACFCAAhwQQIAIUIACHCBAgAhQgAIcMEAgCGCAAhxAQIAIUIACHFBAgAhQgAIcYECACFCAAhxwRAAOEHACHIBEAA4QcAIckEQADhBwAhIAgAAIcIACANAACICAAgEgAAiggAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhqQQCALQHACGqBAgAygcAIasECADKBwAhtAQBALMHACG1BAEAswcAIbYEAQCzBwAhtwQBALMHACG4BAEAvwcAIbkEAQC_BwAhugQBAL8HACG7BAEAvwcAIbwEAQC_BwAhvQQIAIUIACG-BAgAhQgAIb8EAgCGCAAhwAQIAIUIACHBBAgAhQgAIcIECACFCAAhwwQCAIYIACHEBAgAhQgAIcUECACFCAAhxgQIAIUIACHHBEAA4QcAIcgEQADhBwAhyQRAAOEHACEgCAAAlAgAIA0AAJUIACASAACXCAAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAakEAgAAAAGqBAgAAAABqwQIAAAAAbQEAQAAAAG1BAEAAAABtgQBAAAAAbcEAQAAAAG4BAEAAAABuQQBAAAAAboEAQAAAAG7BAEAAAABvAQBAAAAAb0ECAAAAAG-BAgAAAABvwQCAAAAAcAECAAAAAHBBAgAAAABwgQIAAAAAcMEAgAAAAHEBAgAAAABxQQIAAAAAcYECAAAAAHHBEAAAAAByARAAAAAAckEQAAAAAEELgAAqQgAMLMFAACqCAAwtQUAAKwIACC5BQAArQgAMAQuAACdCAAwswUAAJ4IADC1BQAAoAgAILkFAAChCAAwAAAAAAAFLgAAlg0AIC8AAJkNACCzBQAAlw0AILQFAACYDQAguQUAABIAIAMuAACWDQAgswUAAJcNACC5BQAAEgAgAAAAAAAFLgAAig0AIC8AAJQNACCzBQAAiw0AILQFAACTDQAguQUAAGkAIAcuAACIDQAgLwAAkQ0AILMFAACJDQAgtAUAAJANACC3BQAADAAguAUAAAwAILkFAAAOACAFLgAAhg0AIC8AAI4NACCzBQAAhw0AILQFAACNDQAguQUAAPADACALLgAAxwgAMC8AAMwIADCzBQAAyAgAMLQFAADJCAAwtQUAAMoIACC2BQAAywgAMLcFAADLCAAwuAUAAMsIADC5BQAAywgAMLoFAADNCAAwuwUAAM4IADAFjAQBAAAAAdUEAQAAAAHWBAEAAAAB1wQBAAAAAdgEQAAAAAECAAAASAAgLgAA0ggAIAMAAABIACAuAADSCAAgLwAA0QgAIAEnAACMDQAwChYAAI4HACD6AwAAjQcAMPsDAABGABD8AwAAjQcAMIwEAQAAAAHUBAEAsgYAIdUEAQC9BgAh1gQBALIGACHXBAEAvQYAIdgEQAC0BgAhAgAAAEgAICcAANEIACACAAAAzwgAICcAANAIACAJ-gMAAM4IADD7AwAAzwgAEPwDAADOCAAwjAQBALIGACHUBAEAsgYAIdUEAQC9BgAh1gQBALIGACHXBAEAvQYAIdgEQAC0BgAhCfoDAADOCAAw-wMAAM8IABD8AwAAzggAMIwEAQCyBgAh1AQBALIGACHVBAEAvQYAIdYEAQCyBgAh1wQBAL0GACHYBEAAtAYAIQWMBAEAswcAIdUEAQC_BwAh1gQBALMHACHXBAEAvwcAIdgEQAC1BwAhBYwEAQCzBwAh1QQBAL8HACHWBAEAswcAIdcEAQC_BwAh2ARAALUHACEFjAQBAAAAAdUEAQAAAAHWBAEAAAAB1wQBAAAAAdgEQAAAAAEDLgAAig0AILMFAACLDQAguQUAAGkAIAMuAACIDQAgswUAAIkNACC5BQAADgAgAy4AAIYNACCzBQAAhw0AILkFAADwAwAgBC4AAMcIADCzBQAAyAgAMLUFAADKCAAguQUAAMsIADAAAAALLgAA2wgAMC8AAOAIADCzBQAA3AgAMLQFAADdCAAwtQUAAN4IACC2BQAA3wgAMLcFAADfCAAwuAUAAN8IADC5BQAA3wgAMLoFAADhCAAwuwUAAOIIADAQCAAA0wgAIA0AANQIACAXAADWCAAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAbQEAQAAAAG2BAEAAAABtwQBAAAAAckEQAAAAAHZBAEAAAAB2wRAAAAAAdwEQAAAAAHdBAgAAAAB3gQBAAAAAQIAAAASACAuAADmCAAgAwAAABIAIC4AAOYIACAvAADlCAAgAScAAIUNADAVCAAAnAcAIA0AAKUHACAVAACmBwAgFwAApwcAIPoDAACkBwAw-wMAABAAEPwDAACkBwAw_wNAALQGACGABEAAtAYAIYwEAQAAAAGnBAEAvQYAIbQEAQCyBgAhtgQBALIGACG3BAEAvQYAIckEQAD_BgAh2QQBAAAAAdoEAQCyBgAh2wRAAP8GACHcBEAA_wYAId0ECADHBgAh3gQBAL0GACECAAAAEgAgJwAA5QgAIAIAAADjCAAgJwAA5AgAIBH6AwAA4ggAMPsDAADjCAAQ_AMAAOIIADD_A0AAtAYAIYAEQAC0BgAhjAQBALIGACGnBAEAvQYAIbQEAQCyBgAhtgQBALIGACG3BAEAvQYAIckEQAD_BgAh2QQBALIGACHaBAEAsgYAIdsEQAD_BgAh3ARAAP8GACHdBAgAxwYAId4EAQC9BgAhEfoDAADiCAAw-wMAAOMIABD8AwAA4ggAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIacEAQC9BgAhtAQBALIGACG2BAEAsgYAIbcEAQC9BgAhyQRAAP8GACHZBAEAsgYAIdoEAQCyBgAh2wRAAP8GACHcBEAA_wYAId0ECADHBgAh3gQBAL0GACEN_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACG0BAEAswcAIbYEAQCzBwAhtwQBAL8HACHJBEAA4QcAIdkEAQCzBwAh2wRAAOEHACHcBEAA4QcAId0ECADKBwAh3gQBAL8HACEQCAAAwwgAIA0AAMQIACAXAADGCAAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACG0BAEAswcAIbYEAQCzBwAhtwQBAL8HACHJBEAA4QcAIdkEAQCzBwAh2wRAAOEHACHcBEAA4QcAId0ECADKBwAh3gQBAL8HACEQCAAA0wgAIA0AANQIACAXAADWCAAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAbQEAQAAAAG2BAEAAAABtwQBAAAAAckEQAAAAAHZBAEAAAAB2wRAAAAAAdwEQAAAAAHdBAgAAAAB3gQBAAAAAQQuAADbCAAwswUAANwIADC1BQAA3ggAILkFAADfCAAwAAAAAAUuAACADQAgLwAAgw0AILMFAACBDQAgtAUAAIINACC5BQAAAQAgAy4AAIANACCzBQAAgQ0AILkFAAABACAAAAAAAAAAAAcuAAD4DAAgLwAA_gwAILMFAAD5DAAgtAUAAP0MACC3BQAAHgAguAUAAB4AILkFAABsACAHLgAA9gwAIC8AAPsMACCzBQAA9wwAILQFAAD6DAAgtwUAACAAILgFAAAgACC5BQAAaQAgAy4AAPgMACCzBQAA-QwAILkFAABsACADLgAA9gwAILMFAAD3DAAguQUAAGkAIAAAAAAABS4AAO4MACAvAAD0DAAgswUAAO8MACC0BQAA8wwAILkFAABsACAFLgAA7AwAIC8AAPEMACCzBQAA7QwAILQFAADwDAAguQUAAGkAIAMuAADuDAAgswUAAO8MACC5BQAAbAAgAy4AAOwMACCzBQAA7QwAILkFAABpACAAAAAAAAUuAADlDAAgLwAA6gwAILMFAADmDAAgtAUAAOkMACC5BQAAAQAgCy4AAJcJADAvAACcCQAwswUAAJgJADC0BQAAmQkAMLUFAACaCQAgtgUAAJsJADC3BQAAmwkAMLgFAACbCQAwuQUAAJsJADC6BQAAnQkAMLsFAACeCQAwCy4AAIsJADAvAACQCQAwswUAAIwJADC0BQAAjQkAMLUFAACOCQAgtgUAAI8JADC3BQAAjwkAMLgFAACPCQAwuQUAAI8JADC6BQAAkQkAMLsFAACSCQAwCQgAAPkIACD_A0AAAAABjAQBAAAAAaMECAAAAAGkBAEAAAABpQRAAAAAAaYEAQAAAAGnBAEAAAABtgQBAAAAAQIAAAAcACAuAACWCQAgAwAAABwAIC4AAJYJACAvAACVCQAgAScAAOgMADAOBwAAoAcAIAgAAKEHACD6AwAAnwcAMPsDAAAaABD8AwAAnwcAMP8DQAC0BgAhjAQBAAAAAaIEAQC9BgAhowQIAMcGACGkBAEAsgYAIaUEQAC0BgAhpgQBAL0GACGnBAEAvQYAIbYEAQC9BgAhAgAAABwAICcAAJUJACACAAAAkwkAICcAAJQJACAM-gMAAJIJADD7AwAAkwkAEPwDAACSCQAw_wNAALQGACGMBAEAsgYAIaIEAQC9BgAhowQIAMcGACGkBAEAsgYAIaUEQAC0BgAhpgQBAL0GACGnBAEAvQYAIbYEAQC9BgAhDPoDAACSCQAw-wMAAJMJABD8AwAAkgkAMP8DQAC0BgAhjAQBALIGACGiBAEAvQYAIaMECADHBgAhpAQBALIGACGlBEAAtAYAIaYEAQC9BgAhpwQBAL0GACG2BAEAvQYAIQj_A0AAtQcAIYwEAQCzBwAhowQIAMoHACGkBAEAswcAIaUEQAC1BwAhpgQBAL8HACGnBAEAvwcAIbYEAQC_BwAhCQgAAPcIACD_A0AAtQcAIYwEAQCzBwAhowQIAMoHACGkBAEAswcAIaUEQAC1BwAhpgQBAL8HACGnBAEAvwcAIbYEAQC_BwAhCQgAAPkIACD_A0AAAAABjAQBAAAAAaMECAAAAAGkBAEAAAABpQRAAAAAAaYEAQAAAAGnBAEAAAABtgQBAAAAAQkIAACCCQAg_wNAAAAAAYwEAQAAAAG2BAEAAAAB6wQBAAAAAewECAAAAAHtBAgAAAAB7gQIAAAAAe8ECAAAAAECAAAAGAAgLgAAogkAIAMAAAAYACAuAACiCQAgLwAAoQkAIAEnAADnDAAwDgcAAKMHACAIAACcBwAg-gMAAKIHADD7AwAAFQAQ_AMAAKIHADD_A0AAtAYAIYwEAQAAAAGiBAEAsgYAIbYEAQAAAAHrBAEAsgYAIewECADHBgAh7QQIAMcGACHuBAgAxwYAIe8ECADHBgAhAgAAABgAICcAAKEJACACAAAAnwkAICcAAKAJACAM-gMAAJ4JADD7AwAAnwkAEPwDAACeCQAw_wNAALQGACGMBAEAsgYAIaIEAQCyBgAhtgQBALIGACHrBAEAsgYAIewECADHBgAh7QQIAMcGACHuBAgAxwYAIe8ECADHBgAhDPoDAACeCQAw-wMAAJ8JABD8AwAAngkAMP8DQAC0BgAhjAQBALIGACGiBAEAsgYAIbYEAQCyBgAh6wQBALIGACHsBAgAxwYAIe0ECADHBgAh7gQIAMcGACHvBAgAxwYAIQj_A0AAtQcAIYwEAQCzBwAhtgQBALMHACHrBAEAswcAIewECADKBwAh7QQIAMoHACHuBAgAygcAIe8ECADKBwAhCQgAAIAJACD_A0AAtQcAIYwEAQCzBwAhtgQBALMHACHrBAEAswcAIewECADKBwAh7QQIAMoHACHuBAgAygcAIe8ECADKBwAhCQgAAIIJACD_A0AAAAABjAQBAAAAAbYEAQAAAAHrBAEAAAAB7AQIAAAAAe0ECAAAAAHuBAgAAAAB7wQIAAAAAQMuAADlDAAgswUAAOYMACC5BQAAAQAgBC4AAJcJADCzBQAAmAkAMLUFAACaCQAguQUAAJsJADAELgAAiwkAMLMFAACMCQAwtQUAAI4JACC5BQAAjwkAMAAAAAAABS4AAOAMACAvAADjDAAgswUAAOEMACC0BQAA4gwAILkFAABQACADLgAA4AwAILMFAADhDAAguQUAAFAAIAAAAAAABS4AANUMACAvAADeDAAgswUAANYMACC0BQAA3QwAILkFAACHAgAgBS4AANMMACAvAADbDAAgswUAANQMACC0BQAA2gwAILkFAABQACAFLgAA0QwAIC8AANgMACCzBQAA0gwAILQFAADXDAAguQUAALYCACADLgAA1QwAILMFAADWDAAguQUAAIcCACADLgAA0wwAILMFAADUDAAguQUAAFAAIAMuAADRDAAgswUAANIMACC5BQAAtgIAIAAAAAsuAAC8CQAwLwAAwQkAMLMFAAC9CQAwtAUAAL4JADC1BQAAvwkAILYFAADACQAwtwUAAMAJADC4BQAAwAkAMLkFAADACQAwugUAAMIJADC7BQAAwwkAMA4aAAC1CQAgGwAAtgkAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGpBAIAAAABqgQIAAAAAasECAAAAAGtBAEAAAABtQQBAAAAAfMEAQAAAAH3BAEAAAAB-ARAAAAAAQIAAABUACAuAADHCQAgAwAAAFQAIC4AAMcJACAvAADGCQAgAScAANAMADATDwAAiQcAIBoAAIgHACAbAACGBwAg-gMAAIcHADD7AwAAUgAQ_AMAAIcHADD_A0AAtAYAIYAEQAC0BgAhjAQBAAAAAacEAQC9BgAhqQQCALMGACGqBAgAxwYAIasECADHBgAhrQQBAL0GACGuBAEAsgYAIbUEAQAAAAHzBAEAsgYAIfcEAQCyBgAh-ARAALQGACECAAAAVAAgJwAAxgkAIAIAAADECQAgJwAAxQkAIBD6AwAAwwkAMPsDAADECQAQ_AMAAMMJADD_A0AAtAYAIYAEQAC0BgAhjAQBALIGACGnBAEAvQYAIakEAgCzBgAhqgQIAMcGACGrBAgAxwYAIa0EAQC9BgAhrgQBALIGACG1BAEAsgYAIfMEAQCyBgAh9wQBALIGACH4BEAAtAYAIRD6AwAAwwkAMPsDAADECQAQ_AMAAMMJADD_A0AAtAYAIYAEQAC0BgAhjAQBALIGACGnBAEAvQYAIakEAgCzBgAhqgQIAMcGACGrBAgAxwYAIa0EAQC9BgAhrgQBALIGACG1BAEAsgYAIfMEAQCyBgAh9wQBALIGACH4BEAAtAYAIQz_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIakEAgC0BwAhqgQIAMoHACGrBAgAygcAIa0EAQC_BwAhtQQBALMHACHzBAEAswcAIfcEAQCzBwAh-ARAALUHACEOGgAAsgkAIBsAALMJACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIakEAgC0BwAhqgQIAMoHACGrBAgAygcAIa0EAQC_BwAhtQQBALMHACHzBAEAswcAIfcEAQCzBwAh-ARAALUHACEOGgAAtQkAIBsAALYJACD_A0AAAAABgARAAAAAAYwEAQAAAAGnBAEAAAABqQQCAAAAAaoECAAAAAGrBAgAAAABrQQBAAAAAbUEAQAAAAHzBAEAAAAB9wQBAAAAAfgEQAAAAAEELgAAvAkAMLMFAAC9CQAwtQUAAL8JACC5BQAAwAkAMAAAAAAAAAUuAAC8DAAgLwAAzgwAILMFAAC9DAAgtAUAAM0MACC5BQAAhwIAIAsuAACCCgAwLwAAhwoAMLMFAACDCgAwtAUAAIQKADC1BQAAhQoAILYFAACGCgAwtwUAAIYKADC4BQAAhgoAMLkFAACGCgAwugUAAIgKADC7BQAAiQoAMAsuAADcCQAwLwAA4QkAMLMFAADdCQAwtAUAAN4JADC1BQAA3wkAILYFAADgCQAwtwUAAOAJADC4BQAA4AkAMLkFAADgCQAwugUAAOIJADC7BQAA4wkAMAsuAADTCQAwLwAA1wkAMLMFAADUCQAwtAUAANUJADC1BQAA1gkAILYFAADACQAwtwUAAMAJADC4BQAAwAkAMLkFAADACQAwugUAANgJADC7BQAAwwkAMA4PAAC3CQAgGgAAtQkAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGpBAIAAAABqgQIAAAAAasECAAAAAGtBAEAAAABrgQBAAAAAbUEAQAAAAH3BAEAAAAB-ARAAAAAAQIAAABUACAuAADbCQAgAwAAAFQAIC4AANsJACAvAADaCQAgAScAAMwMADACAAAAVAAgJwAA2gkAIAIAAADECQAgJwAA2QkAIAz_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIakEAgC0BwAhqgQIAMoHACGrBAgAygcAIa0EAQC_BwAhrgQBALMHACG1BAEAswcAIfcEAQCzBwAh-ARAALUHACEODwAAtAkAIBoAALIJACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIakEAgC0BwAhqgQIAMoHACGrBAgAygcAIa0EAQC_BwAhrgQBALMHACG1BAEAswcAIfcEAQCzBwAh-ARAALUHACEODwAAtwkAIBoAALUJACD_A0AAAAABgARAAAAAAYwEAQAAAAGnBAEAAAABqQQCAAAAAaoECAAAAAGrBAgAAAABrQQBAAAAAa4EAQAAAAG1BAEAAAAB9wQBAAAAAfgEQAAAAAEkCAAAgAoAIAwAAP4JACATAAD_CQAgGAAAgQoAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGpBAIAAAABtgQBAAAAAbgEAQAAAAG6BAEAAAABuwQBAAAAAbwEAQAAAAG9BAgAAAABvgQIAAAAAb8EAgAAAAHABAgAAAABwQQIAAAAAcIECAAAAAHDBAIAAAABxAQIAAAAAcUECAAAAAHGBAgAAAABgwUBAAAAAYQFAQAAAAGFBQEAAAABhgUBAAAAAYcFAQAAAAGIBQgAAAABiQUIAAAAAYoFCAAAAAGLBQgAAAABjAUIAAAAAY0FCAAAAAGOBQgAAAABAgAAAA4AIC4AAP0JACADAAAADgAgLgAA_QkAIC8AAOYJACABJwAAywwAMCkIAACcBwAgDAAA3QYAIBMAANcGACAYAACpBwAgGwAAqgcAIPoDAACoBwAw-wMAAAwAEPwDAACoBwAw_wNAALQGACGABEAAtAYAIYwEAQAAAAGnBAEAvQYAIakEAgCzBgAhtgQBALIGACG4BAEAvQYAIboEAQC9BgAhuwQBAL0GACG8BAEAvQYAIb0ECACaBwAhvgQIAJoHACG_BAIAmwcAIcAECACaBwAhwQQIAJoHACHCBAgAmgcAIcMEAgCbBwAhxAQIAJoHACHFBAgAmgcAIcYECACaBwAh8wQBAL0GACGDBQEAvQYAIYQFAQC9BgAhhQUBAL0GACGGBQEAvQYAIYcFAQC9BgAhiAUIAMcGACGJBQgAxwYAIYoFCADHBgAhiwUIAMcGACGMBQgAxwYAIY0FCADHBgAhjgUIAMcGACECAAAADgAgJwAA5gkAIAIAAADkCQAgJwAA5QkAICT6AwAA4wkAMPsDAADkCQAQ_AMAAOMJADD_A0AAtAYAIYAEQAC0BgAhjAQBALIGACGnBAEAvQYAIakEAgCzBgAhtgQBALIGACG4BAEAvQYAIboEAQC9BgAhuwQBAL0GACG8BAEAvQYAIb0ECACaBwAhvgQIAJoHACG_BAIAmwcAIcAECACaBwAhwQQIAJoHACHCBAgAmgcAIcMEAgCbBwAhxAQIAJoHACHFBAgAmgcAIcYECACaBwAh8wQBAL0GACGDBQEAvQYAIYQFAQC9BgAhhQUBAL0GACGGBQEAvQYAIYcFAQC9BgAhiAUIAMcGACGJBQgAxwYAIYoFCADHBgAhiwUIAMcGACGMBQgAxwYAIY0FCADHBgAhjgUIAMcGACEk-gMAAOMJADD7AwAA5AkAEPwDAADjCQAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhpwQBAL0GACGpBAIAswYAIbYEAQCyBgAhuAQBAL0GACG6BAEAvQYAIbsEAQC9BgAhvAQBAL0GACG9BAgAmgcAIb4ECACaBwAhvwQCAJsHACHABAgAmgcAIcEECACaBwAhwgQIAJoHACHDBAIAmwcAIcQECACaBwAhxQQIAJoHACHGBAgAmgcAIfMEAQC9BgAhgwUBAL0GACGEBQEAvQYAIYUFAQC9BgAhhgUBAL0GACGHBQEAvQYAIYgFCADHBgAhiQUIAMcGACGKBQgAxwYAIYsFCADHBgAhjAUIAMcGACGNBQgAxwYAIY4FCADHBgAhIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhqQQCALQHACG2BAEAswcAIbgEAQC_BwAhugQBAL8HACG7BAEAvwcAIbwEAQC_BwAhvQQIAIUIACG-BAgAhQgAIb8EAgCGCAAhwAQIAIUIACHBBAgAhQgAIcIECACFCAAhwwQCAIYIACHEBAgAhQgAIcUECACFCAAhxgQIAIUIACGDBQEAvwcAIYQFAQC_BwAhhQUBAL8HACGGBQEAvwcAIYcFAQC_BwAhiAUIAMoHACGJBQgAygcAIYoFCADKBwAhiwUIAMoHACGMBQgAygcAIY0FCADKBwAhjgUIAMoHACEkCAAA6QkAIAwAAOcJACATAADoCQAgGAAA6gkAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhqQQCALQHACG2BAEAswcAIbgEAQC_BwAhugQBAL8HACG7BAEAvwcAIbwEAQC_BwAhvQQIAIUIACG-BAgAhQgAIb8EAgCGCAAhwAQIAIUIACHBBAgAhQgAIcIECACFCAAhwwQCAIYIACHEBAgAhQgAIcUECACFCAAhxgQIAIUIACGDBQEAvwcAIYQFAQC_BwAhhQUBAL8HACGGBQEAvwcAIYcFAQC_BwAhiAUIAMoHACGJBQgAygcAIYoFCADKBwAhiwUIAMoHACGMBQgAygcAIY0FCADKBwAhjgUIAMoHACELLgAA9AkAMC8AAPgJADCzBQAA9QkAMLQFAAD2CQAwtQUAAPcJACC2BQAA3wgAMLcFAADfCAAwuAUAAN8IADC5BQAA3wgAMLoFAAD5CQAwuwUAAOIIADALLgAA6wkAMC8AAO8JADCzBQAA7AkAMLQFAADtCQAwtQUAAO4JACC2BQAArQgAMLcFAACtCAAwuAUAAK0IADC5BQAArQgAMLoFAADwCQAwuwUAALAIADAFLgAAwQwAIC8AAMkMACCzBQAAwgwAILQFAADIDAAguQUAAGkAIAcuAAC_DAAgLwAAxgwAILMFAADADAAgtAUAAMUMACC3BQAABwAguAUAAAcAILkFAAAJACAgCAAAlAgAIA8AAJYIACASAACXCAAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAakEAgAAAAGqBAgAAAABqwQIAAAAAa4EAQAAAAG0BAEAAAABtQQBAAAAAbYEAQAAAAG4BAEAAAABuQQBAAAAAboEAQAAAAG7BAEAAAABvAQBAAAAAb0ECAAAAAG-BAgAAAABvwQCAAAAAcAECAAAAAHBBAgAAAABwgQIAAAAAcMEAgAAAAHEBAgAAAABxQQIAAAAAcYECAAAAAHHBEAAAAAByARAAAAAAckEQAAAAAECAAAAJwAgLgAA8wkAIAMAAAAnACAuAADzCQAgLwAA8gkAIAEnAADEDAAwAgAAACcAICcAAPIJACACAAAAsQgAICcAAPEJACAd_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACGpBAIAtAcAIaoECADKBwAhqwQIAMoHACGuBAEAvwcAIbQEAQCzBwAhtQQBALMHACG2BAEAswcAIbgEAQC_BwAhuQQBAL8HACG6BAEAvwcAIbsEAQC_BwAhvAQBAL8HACG9BAgAhQgAIb4ECACFCAAhvwQCAIYIACHABAgAhQgAIcEECACFCAAhwgQIAIUIACHDBAIAhggAIcQECACFCAAhxQQIAIUIACHGBAgAhQgAIccEQADhBwAhyARAAOEHACHJBEAA4QcAISAIAACHCAAgDwAAiQgAIBIAAIoIACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIakEAgC0BwAhqgQIAMoHACGrBAgAygcAIa4EAQC_BwAhtAQBALMHACG1BAEAswcAIbYEAQCzBwAhuAQBAL8HACG5BAEAvwcAIboEAQC_BwAhuwQBAL8HACG8BAEAvwcAIb0ECACFCAAhvgQIAIUIACG_BAIAhggAIcAECACFCAAhwQQIAIUIACHCBAgAhQgAIcMEAgCGCAAhxAQIAIUIACHFBAgAhQgAIcYECACFCAAhxwRAAOEHACHIBEAA4QcAIckEQADhBwAhIAgAAJQIACAPAACWCAAgEgAAlwgAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGpBAIAAAABqgQIAAAAAasECAAAAAGuBAEAAAABtAQBAAAAAbUEAQAAAAG2BAEAAAABuAQBAAAAAbkEAQAAAAG6BAEAAAABuwQBAAAAAbwEAQAAAAG9BAgAAAABvgQIAAAAAb8EAgAAAAHABAgAAAABwQQIAAAAAcIECAAAAAHDBAIAAAABxAQIAAAAAcUECAAAAAHGBAgAAAABxwRAAAAAAcgEQAAAAAHJBEAAAAABEAgAANMIACAVAADVCAAgFwAA1ggAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAG0BAEAAAABtgQBAAAAAckEQAAAAAHZBAEAAAAB2gQBAAAAAdsEQAAAAAHcBEAAAAAB3QQIAAAAAd4EAQAAAAECAAAAEgAgLgAA_AkAIAMAAAASACAuAAD8CQAgLwAA-wkAIAEnAADDDAAwAgAAABIAICcAAPsJACACAAAA4wgAICcAAPoJACAN_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACG0BAEAswcAIbYEAQCzBwAhyQRAAOEHACHZBAEAswcAIdoEAQCzBwAh2wRAAOEHACHcBEAA4QcAId0ECADKBwAh3gQBAL8HACEQCAAAwwgAIBUAAMUIACAXAADGCAAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACG0BAEAswcAIbYEAQCzBwAhyQRAAOEHACHZBAEAswcAIdoEAQCzBwAh2wRAAOEHACHcBEAA4QcAId0ECADKBwAh3gQBAL8HACEQCAAA0wgAIBUAANUIACAXAADWCAAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAbQEAQAAAAG2BAEAAAAByQRAAAAAAdkEAQAAAAHaBAEAAAAB2wRAAAAAAdwEQAAAAAHdBAgAAAAB3gQBAAAAASQIAACACgAgDAAA_gkAIBMAAP8JACAYAACBCgAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAakEAgAAAAG2BAEAAAABuAQBAAAAAboEAQAAAAG7BAEAAAABvAQBAAAAAb0ECAAAAAG-BAgAAAABvwQCAAAAAcAECAAAAAHBBAgAAAABwgQIAAAAAcMEAgAAAAHEBAgAAAABxQQIAAAAAcYECAAAAAGDBQEAAAABhAUBAAAAAYUFAQAAAAGGBQEAAAABhwUBAAAAAYgFCAAAAAGJBQgAAAABigUIAAAAAYsFCAAAAAGMBQgAAAABjQUIAAAAAY4FCAAAAAEELgAA9AkAMLMFAAD1CQAwtQUAAPcJACC5BQAA3wgAMAQuAADrCQAwswUAAOwJADC1BQAA7gkAILkFAACtCAAwAy4AAMEMACCzBQAAwgwAILkFAABpACADLgAAvwwAILMFAADADAAguQUAAAkAIAb_A0AAAAABjAQBAAAAAakEAgAAAAH0BAEAAAAB9QQBAAAAAfYEAQAAAAECAAAAXAAgLgAAjQoAIAMAAABcACAuAACNCgAgLwAAjAoAIAEnAAC-DAAwCxsAAIYHACD6AwAAhQcAMPsDAABaABD8AwAAhQcAMP8DQAC0BgAhjAQBAAAAAakEAgCzBgAh8wQBALIGACH0BAEAsgYAIfUEAQC9BgAh9gQBAL0GACECAAAAXAAgJwAAjAoAIAIAAACKCgAgJwAAiwoAIAr6AwAAiQoAMPsDAACKCgAQ_AMAAIkKADD_A0AAtAYAIYwEAQCyBgAhqQQCALMGACHzBAEAsgYAIfQEAQCyBgAh9QQBAL0GACH2BAEAvQYAIQr6AwAAiQoAMPsDAACKCgAQ_AMAAIkKADD_A0AAtAYAIYwEAQCyBgAhqQQCALMGACHzBAEAsgYAIfQEAQCyBgAh9QQBAL0GACH2BAEAvQYAIQb_A0AAtQcAIYwEAQCzBwAhqQQCALQHACH0BAEAswcAIfUEAQC_BwAh9gQBAL8HACEG_wNAALUHACGMBAEAswcAIakEAgC0BwAh9AQBALMHACH1BAEAvwcAIfYEAQC_BwAhBv8DQAAAAAGMBAEAAAABqQQCAAAAAfQEAQAAAAH1BAEAAAAB9gQBAAAAAQMuAAC8DAAgswUAAL0MACC5BQAAhwIAIAQuAACCCgAwswUAAIMKADC1BQAAhQoAILkFAACGCgAwBC4AANwJADCzBQAA3QkAMLUFAADfCQAguQUAAOAJADAELgAA0wkAMLMFAADUCQAwtQUAANYJACC5BQAAwAkAMAAAAAsuAACgCgAwLwAApQoAMLMFAAChCgAwtAUAAKIKADC1BQAAowoAILYFAACkCgAwtwUAAKQKADC4BQAApAoAMLkFAACkCgAwugUAAKYKADC7BQAApwoAMAsuAACXCgAwLwAAmwoAMLMFAACYCgAwtAUAAJkKADC1BQAAmgoAILYFAADACQAwtwUAAMAJADC4BQAAwAkAMLkFAADACQAwugUAAJwKADC7BQAAwwkAMA4PAAC3CQAgGwAAtgkAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGpBAIAAAABqgQIAAAAAasECAAAAAGtBAEAAAABrgQBAAAAAbUEAQAAAAHzBAEAAAAB-ARAAAAAAQIAAABUACAuAACfCgAgAwAAAFQAIC4AAJ8KACAvAACeCgAgAScAALsMADACAAAAVAAgJwAAngoAIAIAAADECQAgJwAAnQoAIAz_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIakEAgC0BwAhqgQIAMoHACGrBAgAygcAIa0EAQC_BwAhrgQBALMHACG1BAEAswcAIfMEAQCzBwAh-ARAALUHACEODwAAtAkAIBsAALMJACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIakEAgC0BwAhqgQIAMoHACGrBAgAygcAIa0EAQC_BwAhrgQBALMHACG1BAEAswcAIfMEAQCzBwAh-ARAALUHACEODwAAtwkAIBsAALYJACD_A0AAAAABgARAAAAAAYwEAQAAAAGnBAEAAAABqQQCAAAAAaoECAAAAAGrBAgAAAABrQQBAAAAAa4EAQAAAAG1BAEAAAAB8wQBAAAAAfgEQAAAAAEPDgAAkQoAIBwAAI8KACAdAACQCgAg_wNAAAAAAYAEQAAAAAGMBAEAAAAB0AQgAAAAAfkEAQAAAAH6BAEAAAAB-wQBAAAAAfwECAAAAAH9BAgAAAAB_gQCAAAAAf8EAgAAAAGABQIAAAABAgAAAFAAIC4AAKsKACADAAAAUAAgLgAAqwoAIC8AAKoKACABJwAAugwAMBUOAADoBgAgGgAAiAcAIBwAAIwHACAdAACDBwAg-gMAAIsHADD7AwAATQAQ_AMAAIsHADD_A0AAtAYAIYAEQAC0BgAhjAQBAAAAAdAEIADIBgAh9wQBALIGACH5BAEAsgYAIfoEAQCyBgAh-wQBALIGACH8BAgAxwYAIf0ECADHBgAh_gQCALMGACH_BAIAswYAIYAFAgCzBgAhrgUAAIoHACACAAAAUAAgJwAAqgoAIAIAAACoCgAgJwAAqQoAIBD6AwAApwoAMPsDAACoCgAQ_AMAAKcKADD_A0AAtAYAIYAEQAC0BgAhjAQBALIGACHQBCAAyAYAIfcEAQCyBgAh-QQBALIGACH6BAEAsgYAIfsEAQCyBgAh_AQIAMcGACH9BAgAxwYAIf4EAgCzBgAh_wQCALMGACGABQIAswYAIRD6AwAApwoAMPsDAACoCgAQ_AMAAKcKADD_A0AAtAYAIYAEQAC0BgAhjAQBALIGACHQBCAAyAYAIfcEAQCyBgAh-QQBALIGACH6BAEAsgYAIfsEAQCyBgAh_AQIAMcGACH9BAgAxwYAIf4EAgCzBgAh_wQCALMGACGABQIAswYAIQz_A0AAtQcAIYAEQAC1BwAhjAQBALMHACHQBCAAywcAIfkEAQCzBwAh-gQBALMHACH7BAEAswcAIfwECADKBwAh_QQIAMoHACH-BAIAtAcAIf8EAgC0BwAhgAUCALQHACEPDgAA0gkAIBwAANAJACAdAADRCQAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAh0AQgAMsHACH5BAEAswcAIfoEAQCzBwAh-wQBALMHACH8BAgAygcAIf0ECADKBwAh_gQCALQHACH_BAIAtAcAIYAFAgC0BwAhDw4AAJEKACAcAACPCgAgHQAAkAoAIP8DQAAAAAGABEAAAAABjAQBAAAAAdAEIAAAAAH5BAEAAAAB-gQBAAAAAfsEAQAAAAH8BAgAAAAB_QQIAAAAAf4EAgAAAAH_BAIAAAABgAUCAAAAAQQuAACgCgAwswUAAKEKADC1BQAAowoAILkFAACkCgAwBC4AAJcKADCzBQAAmAoAMLUFAACaCgAguQUAAMAJADAAAAAAAAAHLgAAtQwAIC8AALgMACCzBQAAtgwAILQFAAC3DAAgtwUAAE0AILgFAABNACC5BQAAUAAgAy4AALUMACCzBQAAtgwAILkFAABQACAAAAAAAAUuAACsDAAgLwAAswwAILMFAACtDAAgtAUAALIMACC5BQAAAQAgCy4AAOEKADAvAADlCgAwswUAAOIKADC0BQAA4woAMLUFAADkCgAgtgUAAOAJADC3BQAA4AkAMLgFAADgCQAwuQUAAOAJADC6BQAA5goAMLsFAADjCQAwBy4AANwKACAvAADfCgAgswUAAN0KACC0BQAA3goAILcFAAAVACC4BQAAFQAguQUAABgAIAsuAADTCgAwLwAA1woAMLMFAADUCgAwtAUAANUKADC1BQAA1goAILYFAADfCAAwtwUAAN8IADC4BQAA3wgAMLkFAADfCAAwugUAANgKADC7BQAA4ggAMAsuAADKCgAwLwAAzgoAMLMFAADLCgAwtAUAAMwKADC1BQAAzQoAILYFAACtCAAwtwUAAK0IADC4BQAArQgAMLkFAACtCAAwugUAAM8KADC7BQAAsAgAMAsuAADBCgAwLwAAxQoAMLMFAADCCgAwtAUAAMMKADC1BQAAxAoAILYFAACPCQAwtwUAAI8JADC4BQAAjwkAMLkFAACPCQAwugUAAMYKADC7BQAAkgkAMAkHAAD4CAAg_wNAAAAAAYwEAQAAAAGiBAEAAAABowQIAAAAAaQEAQAAAAGlBEAAAAABpgQBAAAAAacEAQAAAAECAAAAHAAgLgAAyQoAIAMAAAAcACAuAADJCgAgLwAAyAoAIAEnAACxDAAwAgAAABwAICcAAMgKACACAAAAkwkAICcAAMcKACAI_wNAALUHACGMBAEAswcAIaIEAQC_BwAhowQIAMoHACGkBAEAswcAIaUEQAC1BwAhpgQBAL8HACGnBAEAvwcAIQkHAAD2CAAg_wNAALUHACGMBAEAswcAIaIEAQC_BwAhowQIAMoHACGkBAEAswcAIaUEQAC1BwAhpgQBAL8HACGnBAEAvwcAIQkHAAD4CAAg_wNAAAAAAYwEAQAAAAGiBAEAAAABowQIAAAAAaQEAQAAAAGlBEAAAAABpgQBAAAAAacEAQAAAAEgDQAAlQgAIA8AAJYIACASAACXCAAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAakEAgAAAAGqBAgAAAABqwQIAAAAAa4EAQAAAAG0BAEAAAABtQQBAAAAAbcEAQAAAAG4BAEAAAABuQQBAAAAAboEAQAAAAG7BAEAAAABvAQBAAAAAb0ECAAAAAG-BAgAAAABvwQCAAAAAcAECAAAAAHBBAgAAAABwgQIAAAAAcMEAgAAAAHEBAgAAAABxQQIAAAAAcYECAAAAAHHBEAAAAAByARAAAAAAckEQAAAAAECAAAAJwAgLgAA0goAIAMAAAAnACAuAADSCgAgLwAA0QoAIAEnAACwDAAwAgAAACcAICcAANEKACACAAAAsQgAICcAANAKACAd_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACGpBAIAtAcAIaoECADKBwAhqwQIAMoHACGuBAEAvwcAIbQEAQCzBwAhtQQBALMHACG3BAEAswcAIbgEAQC_BwAhuQQBAL8HACG6BAEAvwcAIbsEAQC_BwAhvAQBAL8HACG9BAgAhQgAIb4ECACFCAAhvwQCAIYIACHABAgAhQgAIcEECACFCAAhwgQIAIUIACHDBAIAhggAIcQECACFCAAhxQQIAIUIACHGBAgAhQgAIccEQADhBwAhyARAAOEHACHJBEAA4QcAISANAACICAAgDwAAiQgAIBIAAIoIACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIakEAgC0BwAhqgQIAMoHACGrBAgAygcAIa4EAQC_BwAhtAQBALMHACG1BAEAswcAIbcEAQCzBwAhuAQBAL8HACG5BAEAvwcAIboEAQC_BwAhuwQBAL8HACG8BAEAvwcAIb0ECACFCAAhvgQIAIUIACG_BAIAhggAIcAECACFCAAhwQQIAIUIACHCBAgAhQgAIcMEAgCGCAAhxAQIAIUIACHFBAgAhQgAIcYECACFCAAhxwRAAOEHACHIBEAA4QcAIckEQADhBwAhIA0AAJUIACAPAACWCAAgEgAAlwgAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGpBAIAAAABqgQIAAAAAasECAAAAAGuBAEAAAABtAQBAAAAAbUEAQAAAAG3BAEAAAABuAQBAAAAAbkEAQAAAAG6BAEAAAABuwQBAAAAAbwEAQAAAAG9BAgAAAABvgQIAAAAAb8EAgAAAAHABAgAAAABwQQIAAAAAcIECAAAAAHDBAIAAAABxAQIAAAAAcUECAAAAAHGBAgAAAABxwRAAAAAAcgEQAAAAAHJBEAAAAABEA0AANQIACAVAADVCAAgFwAA1ggAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAG0BAEAAAABtwQBAAAAAckEQAAAAAHZBAEAAAAB2gQBAAAAAdsEQAAAAAHcBEAAAAAB3QQIAAAAAd4EAQAAAAECAAAAEgAgLgAA2woAIAMAAAASACAuAADbCgAgLwAA2goAIAEnAACvDAAwAgAAABIAICcAANoKACACAAAA4wgAICcAANkKACAN_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACG0BAEAswcAIbcEAQC_BwAhyQRAAOEHACHZBAEAswcAIdoEAQCzBwAh2wRAAOEHACHcBEAA4QcAId0ECADKBwAh3gQBAL8HACEQDQAAxAgAIBUAAMUIACAXAADGCAAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACG0BAEAswcAIbcEAQC_BwAhyQRAAOEHACHZBAEAswcAIdoEAQCzBwAh2wRAAOEHACHcBEAA4QcAId0ECADKBwAh3gQBAL8HACEQDQAA1AgAIBUAANUIACAXAADWCAAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAbQEAQAAAAG3BAEAAAAByQRAAAAAAdkEAQAAAAHaBAEAAAAB2wRAAAAAAdwEQAAAAAHdBAgAAAAB3gQBAAAAAQkHAACBCQAg_wNAAAAAAYwEAQAAAAGiBAEAAAAB6wQBAAAAAewECAAAAAHtBAgAAAAB7gQIAAAAAe8ECAAAAAECAAAAGAAgLgAA3AoAIAMAAAAVACAuAADcCgAgLwAA4AoAIAsAAAAVACAHAAD_CAAgJwAA4AoAIP8DQAC1BwAhjAQBALMHACGiBAEAswcAIesEAQCzBwAh7AQIAMoHACHtBAgAygcAIe4ECADKBwAh7wQIAMoHACEJBwAA_wgAIP8DQAC1BwAhjAQBALMHACGiBAEAswcAIesEAQCzBwAh7AQIAMoHACHtBAgAygcAIe4ECADKBwAh7wQIAMoHACEkDAAA_gkAIBMAAP8JACAYAACBCgAgGwAAtQoAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGpBAIAAAABuAQBAAAAAboEAQAAAAG7BAEAAAABvAQBAAAAAb0ECAAAAAG-BAgAAAABvwQCAAAAAcAECAAAAAHBBAgAAAABwgQIAAAAAcMEAgAAAAHEBAgAAAABxQQIAAAAAcYECAAAAAHzBAEAAAABgwUBAAAAAYQFAQAAAAGFBQEAAAABhgUBAAAAAYcFAQAAAAGIBQgAAAABiQUIAAAAAYoFCAAAAAGLBQgAAAABjAUIAAAAAY0FCAAAAAGOBQgAAAABAgAAAA4AIC4AAOkKACADAAAADgAgLgAA6QoAIC8AAOgKACABJwAArgwAMAIAAAAOACAnAADoCgAgAgAAAOQJACAnAADnCgAgIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhqQQCALQHACG4BAEAvwcAIboEAQC_BwAhuwQBAL8HACG8BAEAvwcAIb0ECACFCAAhvgQIAIUIACG_BAIAhggAIcAECACFCAAhwQQIAIUIACHCBAgAhQgAIcMEAgCGCAAhxAQIAIUIACHFBAgAhQgAIcYECACFCAAh8wQBAL8HACGDBQEAvwcAIYQFAQC_BwAhhQUBAL8HACGGBQEAvwcAIYcFAQC_BwAhiAUIAMoHACGJBQgAygcAIYoFCADKBwAhiwUIAMoHACGMBQgAygcAIY0FCADKBwAhjgUIAMoHACEkDAAA5wkAIBMAAOgJACAYAADqCQAgGwAAtAoAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhqQQCALQHACG4BAEAvwcAIboEAQC_BwAhuwQBAL8HACG8BAEAvwcAIb0ECACFCAAhvgQIAIUIACG_BAIAhggAIcAECACFCAAhwQQIAIUIACHCBAgAhQgAIcMEAgCGCAAhxAQIAIUIACHFBAgAhQgAIcYECACFCAAh8wQBAL8HACGDBQEAvwcAIYQFAQC_BwAhhQUBAL8HACGGBQEAvwcAIYcFAQC_BwAhiAUIAMoHACGJBQgAygcAIYoFCADKBwAhiwUIAMoHACGMBQgAygcAIY0FCADKBwAhjgUIAMoHACEkDAAA_gkAIBMAAP8JACAYAACBCgAgGwAAtQoAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGpBAIAAAABuAQBAAAAAboEAQAAAAG7BAEAAAABvAQBAAAAAb0ECAAAAAG-BAgAAAABvwQCAAAAAcAECAAAAAHBBAgAAAABwgQIAAAAAcMEAgAAAAHEBAgAAAABxQQIAAAAAcYECAAAAAHzBAEAAAABgwUBAAAAAYQFAQAAAAGFBQEAAAABhgUBAAAAAYcFAQAAAAGIBQgAAAABiQUIAAAAAYoFCAAAAAGLBQgAAAABjAUIAAAAAY0FCAAAAAGOBQgAAAABAy4AAKwMACCzBQAArQwAILkFAAABACAELgAA4QoAMLMFAADiCgAwtQUAAOQKACC5BQAA4AkAMAMuAADcCgAgswUAAN0KACC5BQAAGAAgBC4AANMKADCzBQAA1AoAMLUFAADWCgAguQUAAN8IADAELgAAygoAMLMFAADLCgAwtQUAAM0KACC5BQAArQgAMAQuAADBCgAwswUAAMIKADC1BQAAxAoAILkFAACPCQAwAAAAAAAFLgAAowwAIC8AAKoMACCzBQAApAwAILQFAACpDAAguQUAAAEAIAcuAAChDAAgLwAApwwAILMFAACiDAAgtAUAAKYMACC3BQAAAwAguAUAAAMAILkFAAAFACALLgAA-AoAMC8AAPwKADCzBQAA-QoAMLQFAAD6CgAwtQUAAPsKACC2BQAA4AkAMLcFAADgCQAwuAUAAOAJADC5BQAA4AkAMLoFAAD9CgAwuwUAAOMJADAkCAAAgAoAIAwAAP4JACATAAD_CQAgGwAAtQoAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGpBAIAAAABtgQBAAAAAbgEAQAAAAG6BAEAAAABuwQBAAAAAbwEAQAAAAG9BAgAAAABvgQIAAAAAb8EAgAAAAHABAgAAAABwQQIAAAAAcIECAAAAAHDBAIAAAABxAQIAAAAAcUECAAAAAHGBAgAAAAB8wQBAAAAAYQFAQAAAAGFBQEAAAABhgUBAAAAAYcFAQAAAAGIBQgAAAABiQUIAAAAAYoFCAAAAAGLBQgAAAABjAUIAAAAAY0FCAAAAAGOBQgAAAABAgAAAA4AIC4AAIALACADAAAADgAgLgAAgAsAIC8AAP8KACABJwAApQwAMAIAAAAOACAnAAD_CgAgAgAAAOQJACAnAAD-CgAgIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhqQQCALQHACG2BAEAswcAIbgEAQC_BwAhugQBAL8HACG7BAEAvwcAIbwEAQC_BwAhvQQIAIUIACG-BAgAhQgAIb8EAgCGCAAhwAQIAIUIACHBBAgAhQgAIcIECACFCAAhwwQCAIYIACHEBAgAhQgAIcUECACFCAAhxgQIAIUIACHzBAEAvwcAIYQFAQC_BwAhhQUBAL8HACGGBQEAvwcAIYcFAQC_BwAhiAUIAMoHACGJBQgAygcAIYoFCADKBwAhiwUIAMoHACGMBQgAygcAIY0FCADKBwAhjgUIAMoHACEkCAAA6QkAIAwAAOcJACATAADoCQAgGwAAtAoAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhqQQCALQHACG2BAEAswcAIbgEAQC_BwAhugQBAL8HACG7BAEAvwcAIbwEAQC_BwAhvQQIAIUIACG-BAgAhQgAIb8EAgCGCAAhwAQIAIUIACHBBAgAhQgAIcIECACFCAAhwwQCAIYIACHEBAgAhQgAIcUECACFCAAhxgQIAIUIACHzBAEAvwcAIYQFAQC_BwAhhQUBAL8HACGGBQEAvwcAIYcFAQC_BwAhiAUIAMoHACGJBQgAygcAIYoFCADKBwAhiwUIAMoHACGMBQgAygcAIY0FCADKBwAhjgUIAMoHACEkCAAAgAoAIAwAAP4JACATAAD_CQAgGwAAtQoAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGpBAIAAAABtgQBAAAAAbgEAQAAAAG6BAEAAAABuwQBAAAAAbwEAQAAAAG9BAgAAAABvgQIAAAAAb8EAgAAAAHABAgAAAABwQQIAAAAAcIECAAAAAHDBAIAAAABxAQIAAAAAcUECAAAAAHGBAgAAAAB8wQBAAAAAYQFAQAAAAGFBQEAAAABhgUBAAAAAYcFAQAAAAGIBQgAAAABiQUIAAAAAYoFCAAAAAGLBQgAAAABjAUIAAAAAY0FCAAAAAGOBQgAAAABAy4AAKMMACCzBQAApAwAILkFAAABACADLgAAoQwAILMFAACiDAAguQUAAAUAIAQuAAD4CgAwswUAAPkKADC1BQAA-woAILkFAADgCQAwAAAAAAAFLgAAmwwAIC8AAJ8MACCzBQAAnAwAILQFAACeDAAguQUAAAEAIAsuAACLCwAwLwAAkAsAMLMFAACMCwAwtAUAAI0LADC1BQAAjgsAILYFAACPCwAwtwUAAI8LADC4BQAAjwsAMLkFAACPCwAwugUAAJELADC7BQAAkgsAMBYDAACBCwAgHQAAgwsAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAG9BAgAAAABvgQIAAAAAb8EAgAAAAHABAgAAAABwQQIAAAAAcIECAAAAAHDBAIAAAABxAQIAAAAAcUECAAAAAHGBAgAAAAB4AQBAAAAAZIFAQAAAAGUBQEAAAABlQUBAAAAAZYFQAAAAAGXBUAAAAABAgAAAAkAIC4AAJYLACADAAAACQAgLgAAlgsAIC8AAJULACABJwAAnQwAMBsDAAD8BgAgBAAArAcAIB0AAIMHACD6AwAAqwcAMPsDAAAHABD8AwAAqwcAMP8DQAC0BgAhgARAALQGACGMBAEAAAABpwQBAL0GACG9BAgAmgcAIb4ECACaBwAhvwQCAJsHACHABAgAmgcAIcEECACaBwAhwgQIAJoHACHDBAIAmwcAIcQECACaBwAhxQQIAJoHACHGBAgAmgcAIeAEAQCyBgAhkgUBALIGACGTBQEAvQYAIZQFAQC9BgAhlQUBAL0GACGWBUAAtAYAIZcFQAD_BgAhAgAAAAkAICcAAJULACACAAAAkwsAICcAAJQLACAY-gMAAJILADD7AwAAkwsAEPwDAACSCwAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhpwQBAL0GACG9BAgAmgcAIb4ECACaBwAhvwQCAJsHACHABAgAmgcAIcEECACaBwAhwgQIAJoHACHDBAIAmwcAIcQECACaBwAhxQQIAJoHACHGBAgAmgcAIeAEAQCyBgAhkgUBALIGACGTBQEAvQYAIZQFAQC9BgAhlQUBAL0GACGWBUAAtAYAIZcFQAD_BgAhGPoDAACSCwAw-wMAAJMLABD8AwAAkgsAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIacEAQC9BgAhvQQIAJoHACG-BAgAmgcAIb8EAgCbBwAhwAQIAJoHACHBBAgAmgcAIcIECACaBwAhwwQCAJsHACHEBAgAmgcAIcUECACaBwAhxgQIAJoHACHgBAEAsgYAIZIFAQCyBgAhkwUBAL0GACGUBQEAvQYAIZUFAQC9BgAhlgVAALQGACGXBUAA_wYAIRT_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIb0ECACFCAAhvgQIAIUIACG_BAIAhggAIcAECACFCAAhwQQIAIUIACHCBAgAhQgAIcMEAgCGCAAhxAQIAIUIACHFBAgAhQgAIcYECACFCAAh4AQBALMHACGSBQEAswcAIZQFAQC_BwAhlQUBAL8HACGWBUAAtQcAIZcFQADhBwAhFgMAAPUKACAdAAD3CgAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACG9BAgAhQgAIb4ECACFCAAhvwQCAIYIACHABAgAhQgAIcEECACFCAAhwgQIAIUIACHDBAIAhggAIcQECACFCAAhxQQIAIUIACHGBAgAhQgAIeAEAQCzBwAhkgUBALMHACGUBQEAvwcAIZUFAQC_BwAhlgVAALUHACGXBUAA4QcAIRYDAACBCwAgHQAAgwsAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAG9BAgAAAABvgQIAAAAAb8EAgAAAAHABAgAAAABwQQIAAAAAcIECAAAAAHDBAIAAAABxAQIAAAAAcUECAAAAAHGBAgAAAAB4AQBAAAAAZIFAQAAAAGUBQEAAAABlQUBAAAAAZYFQAAAAAGXBUAAAAABAy4AAJsMACCzBQAAnAwAILkFAAABACAELgAAiwsAMLMFAACMCwAwtQUAAI4LACC5BQAAjwsAMAAAAAAABS4AAJYMACAvAACZDAAgswUAAJcMACC0BQAAmAwAILkFAAABACADLgAAlgwAILMFAACXDAAguQUAAAEAIAAAAAsuAADiCwAwLwAA5wsAMLMFAADjCwAwtAUAAOQLADC1BQAA5QsAILYFAADmCwAwtwUAAOYLADC4BQAA5gsAMLkFAADmCwAwugUAAOgLADC7BQAA6QsAMAsuAADZCwAwLwAA3QsAMLMFAADaCwAwtAUAANsLADC1BQAA3AsAILYFAACPCwAwtwUAAI8LADC4BQAAjwsAMLkFAACPCwAwugUAAN4LADC7BQAAkgsAMAsuAADNCwAwLwAA0gsAMLMFAADOCwAwtAUAAM8LADC1BQAA0AsAILYFAADRCwAwtwUAANELADC4BQAA0QsAMLkFAADRCwAwugUAANMLADC7BQAA1AsAMAsuAADBCwAwLwAAxgsAMLMFAADCCwAwtAUAAMMLADC1BQAAxAsAILYFAADFCwAwtwUAAMULADC4BQAAxQsAMLkFAADFCwAwugUAAMcLADC7BQAAyAsAMAsuAAC1CwAwLwAAugsAMLMFAAC2CwAwtAUAALcLADC1BQAAuAsAILYFAAC5CwAwtwUAALkLADC4BQAAuQsAMLkFAAC5CwAwugUAALsLADC7BQAAvAsAMAsuAACpCwAwLwAArgsAMLMFAACqCwAwtAUAAKsLADC1BQAArAsAILYFAACtCwAwtwUAAK0LADC4BQAArQsAMLkFAACtCwAwugUAAK8LADC7BQAAsAsAMAX9AwEAAAAB_wNAAAAAAYwEAQAAAAHHBEAAAAABqgUCAAAAAQIAAAB0ACAuAAC0CwAgAwAAAHQAIC4AALQLACAvAACzCwAgAScAAJUMADALAwAA_AYAIPoDAAD7BgAw-wMAAHIAEPwDAAD7BgAw_QMBALIGACH_A0AAtAYAIYwEAQAAAAHHBEAAtAYAIeAEAQCyBgAhqgUCALMGACGtBQAA-gYAIAIAAAB0ACAnAACzCwAgAgAAALELACAnAACyCwAgCfoDAACwCwAw-wMAALELABD8AwAAsAsAMP0DAQCyBgAh_wNAALQGACGMBAEAsgYAIccEQAC0BgAh4AQBALIGACGqBQIAswYAIQn6AwAAsAsAMPsDAACxCwAQ_AMAALALADD9AwEAsgYAIf8DQAC0BgAhjAQBALIGACHHBEAAtAYAIeAEAQCyBgAhqgUCALMGACEF_QMBALMHACH_A0AAtQcAIYwEAQCzBwAhxwRAALUHACGqBQIAtAcAIQX9AwEAswcAIf8DQAC1BwAhjAQBALMHACHHBEAAtQcAIaoFAgC0BwAhBf0DAQAAAAH_A0AAAAABjAQBAAAAAccEQAAAAAGqBQIAAAABCv8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAG0BAEAAAAB3wQBAAAAAeEEQAAAAAHiBEAAAAAB4wQBAAAAAeQEAQAAAAECAAAAcAAgLgAAwAsAIAMAAABwACAuAADACwAgLwAAvwsAIAEnAACUDAAwDwMAAPwGACD6AwAA_QYAMPsDAABuABD8AwAA_QYAMP8DQAC0BgAhgARAALQGACGMBAEAAAABpwQBAL0GACG0BAEAsgYAId8EAQAAAAHgBAEAsgYAIeEEQAC0BgAh4gRAALQGACHjBAEAsgYAIeQEAQC9BgAhAgAAAHAAICcAAL8LACACAAAAvQsAICcAAL4LACAO-gMAALwLADD7AwAAvQsAEPwDAAC8CwAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhpwQBAL0GACG0BAEAsgYAId8EAQCyBgAh4AQBALIGACHhBEAAtAYAIeIEQAC0BgAh4wQBALIGACHkBAEAvQYAIQ76AwAAvAsAMPsDAAC9CwAQ_AMAALwLADD_A0AAtAYAIYAEQAC0BgAhjAQBALIGACGnBAEAvQYAIbQEAQCyBgAh3wQBALIGACHgBAEAsgYAIeEEQAC0BgAh4gRAALQGACHjBAEAsgYAIeQEAQC9BgAhCv8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhtAQBALMHACHfBAEAswcAIeEEQAC1BwAh4gRAALUHACHjBAEAswcAIeQEAQC_BwAhCv8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhtAQBALMHACHfBAEAswcAIeEEQAC1BwAh4gRAALUHACHjBAEAswcAIeQEAQC_BwAhCv8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAG0BAEAAAAB3wQBAAAAAeEEQAAAAAHiBEAAAAAB4wQBAAAAAeQEAQAAAAEQBgAApAkAIAkAAKUJACD_A0AAAAABgARAAAAAAYwEAQAAAAGnBAEAAAABrAQBAAAAAa8EQAAAAAGwBEAAAAABsQQIAAAAAbMECAAAAAG0BAEAAAAB7QQIAAAAAfAECAAAAAHxBAgAAAAB8gQIAAAAAQIAAABsACAuAADMCwAgAwAAAGwAIC4AAMwLACAvAADLCwAgAScAAJMMADAVAwAA_AYAIAYAAIAHACAJAACBBwAg-gMAAP4GADD7AwAAHgAQ_AMAAP4GADD_A0AAtAYAIYAEQAC0BgAhjAQBAAAAAacEAQC9BgAhrAQBAAAAAa8EQAC0BgAhsARAAP8GACGxBAgAxwYAIbMECADHBgAhtAQBALIGACHgBAEAsgYAIe0ECADHBgAh8AQIAMcGACHxBAgAxwYAIfIECADHBgAhAgAAAGwAICcAAMsLACACAAAAyQsAICcAAMoLACAS-gMAAMgLADD7AwAAyQsAEPwDAADICwAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhpwQBAL0GACGsBAEAsgYAIa8EQAC0BgAhsARAAP8GACGxBAgAxwYAIbMECADHBgAhtAQBALIGACHgBAEAsgYAIe0ECADHBgAh8AQIAMcGACHxBAgAxwYAIfIECADHBgAhEvoDAADICwAw-wMAAMkLABD8AwAAyAsAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIacEAQC9BgAhrAQBALIGACGvBEAAtAYAIbAEQAD_BgAhsQQIAMcGACGzBAgAxwYAIbQEAQCyBgAh4AQBALIGACHtBAgAxwYAIfAECADHBgAh8QQIAMcGACHyBAgAxwYAIQ7_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIawEAQCzBwAhrwRAALUHACGwBEAA4QcAIbEECADKBwAhswQIAMoHACG0BAEAswcAIe0ECADKBwAh8AQIAMoHACHxBAgAygcAIfIECADKBwAhEAYAAIkJACAJAACKCQAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACGsBAEAswcAIa8EQAC1BwAhsARAAOEHACGxBAgAygcAIbMECADKBwAhtAQBALMHACHtBAgAygcAIfAECADKBwAh8QQIAMoHACHyBAgAygcAIRAGAACkCQAgCQAApQkAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGsBAEAAAABrwRAAAAAAbAEQAAAAAGxBAgAAAABswQIAAAAAbQEAQAAAAHtBAgAAAAB8AQIAAAAAfEECAAAAAHyBAgAAAABEgUAAOsKACAJAADvCgAgCwAA7AoAIAwAAO0KACATAADuCgAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAbEECAAAAAGyBAgAAAABswQIAAAAAbQEAQAAAAHHBEAAAAABjAUIAAAAAY8FAQAAAAGQBUAAAAABkQUIAAAAAQIAAABpACAuAADYCwAgAwAAAGkAIC4AANgLACAvAADXCwAgAScAAJIMADAXAwAA_AYAIAUAAIMHACAJAACBBwAgCwAAhAcAIAwAAN0GACATAADXBgAg-gMAAIIHADD7AwAAIAAQ_AMAAIIHADD_A0AAtAYAIYAEQAC0BgAhjAQBAAAAAacEAQC9BgAhsQQIAMcGACGyBAgAxwYAIbMECADHBgAhtAQBALIGACHHBEAAtAYAIeAEAQCyBgAhjAUIAMcGACGPBQEAAAABkAVAAP8GACGRBQgAxwYAIQIAAABpACAnAADXCwAgAgAAANULACAnAADWCwAgEfoDAADUCwAw-wMAANULABD8AwAA1AsAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIacEAQC9BgAhsQQIAMcGACGyBAgAxwYAIbMECADHBgAhtAQBALIGACHHBEAAtAYAIeAEAQCyBgAhjAUIAMcGACGPBQEAsgYAIZAFQAD_BgAhkQUIAMcGACER-gMAANQLADD7AwAA1QsAEPwDAADUCwAw_wNAALQGACGABEAAtAYAIYwEAQCyBgAhpwQBAL0GACGxBAgAxwYAIbIECADHBgAhswQIAMcGACG0BAEAsgYAIccEQAC0BgAh4AQBALIGACGMBQgAxwYAIY8FAQCyBgAhkAVAAP8GACGRBQgAxwYAIQ3_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIbEECADKBwAhsgQIAMoHACGzBAgAygcAIbQEAQCzBwAhxwRAALUHACGMBQgAygcAIY8FAQCzBwAhkAVAAOEHACGRBQgAygcAIRIFAAC8CgAgCQAAwAoAIAsAAL0KACAMAAC-CgAgEwAAvwoAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhsQQIAMoHACGyBAgAygcAIbMECADKBwAhtAQBALMHACHHBEAAtQcAIYwFCADKBwAhjwUBALMHACGQBUAA4QcAIZEFCADKBwAhEgUAAOsKACAJAADvCgAgCwAA7AoAIAwAAO0KACATAADuCgAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAbEECAAAAAGyBAgAAAABswQIAAAAAbQEAQAAAAHHBEAAAAABjAUIAAAAAY8FAQAAAAGQBUAAAAABkQUIAAAAARYEAACCCwAgHQAAgwsAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAG9BAgAAAABvgQIAAAAAb8EAgAAAAHABAgAAAABwQQIAAAAAcIECAAAAAHDBAIAAAABxAQIAAAAAcUECAAAAAHGBAgAAAABkgUBAAAAAZMFAQAAAAGUBQEAAAABlQUBAAAAAZYFQAAAAAGXBUAAAAABAgAAAAkAIC4AAOELACADAAAACQAgLgAA4QsAIC8AAOALACABJwAAkQwAMAIAAAAJACAnAADgCwAgAgAAAJMLACAnAADfCwAgFP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhvQQIAIUIACG-BAgAhQgAIb8EAgCGCAAhwAQIAIUIACHBBAgAhQgAIcIECACFCAAhwwQCAIYIACHEBAgAhQgAIcUECACFCAAhxgQIAIUIACGSBQEAswcAIZMFAQC_BwAhlAUBAL8HACGVBQEAvwcAIZYFQAC1BwAhlwVAAOEHACEWBAAA9goAIB0AAPcKACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIb0ECACFCAAhvgQIAIUIACG_BAIAhggAIcAECACFCAAhwQQIAIUIACHCBAgAhQgAIcMEAgCGCAAhxAQIAIUIACHFBAgAhQgAIcYECACFCAAhkgUBALMHACGTBQEAvwcAIZQFAQC_BwAhlQUBAL8HACGWBUAAtQcAIZcFQADhBwAhFgQAAIILACAdAACDCwAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAb0ECAAAAAG-BAgAAAABvwQCAAAAAcAECAAAAAHBBAgAAAABwgQIAAAAAcMEAgAAAAHEBAgAAAABxQQIAAAAAcYECAAAAAGSBQEAAAABkwUBAAAAAZQFAQAAAAGVBQEAAAABlgVAAAAAAZcFQAAAAAEgHgAAmAsAIP8DQAAAAAGABEAAAAABjAQBAAAAAb0ECAAAAAG-BAgAAAABvwQCAAAAAcAECAAAAAHBBAgAAAABwgQIAAAAAcMEAgAAAAHEBAgAAAABxQQIAAAAAcYECAAAAAGYBUAAAAABmQUBAAAAAZoFAQAAAAGbBQEAAAABnAUBAAAAAZ0FAQAAAAGeBQEAAAABnwUBAAAAAaAFAQAAAAGhBQEAAAABogUBAAAAAaMFCAAAAAGkBQgAAAABpQUBAAAAAaYFAQAAAAGnBQEAAAABqAUBAAAAAakFQAAAAAECAAAABQAgLgAA7QsAIAMAAAAFACAuAADtCwAgLwAA7AsAIAEnAACQDAAwJQMAAPwGACAeAAD1BgAg-gMAAK0HADD7AwAAAwAQ_AMAAK0HADD_A0AAtAYAIYAEQAC0BgAhjAQBAAAAAb0ECACaBwAhvgQIAJoHACG_BAIAmwcAIcAECACaBwAhwQQIAJoHACHCBAgAmgcAIcMEAgCbBwAhxAQIAJoHACHFBAgAmgcAIcYECACaBwAh4AQBALIGACGYBUAAtAYAIZkFAQC9BgAhmgUBAL0GACGbBQEAvQYAIZwFAQC9BgAhnQUBAL0GACGeBQEAvQYAIZ8FAQC9BgAhoAUBAL0GACGhBQEAvQYAIaIFAQC9BgAhowUIAJoHACGkBQgAmgcAIaUFAQC9BgAhpgUBAL0GACGnBQEAvQYAIagFAQC9BgAhqQVAAP8GACECAAAABQAgJwAA7AsAIAIAAADqCwAgJwAA6wsAICP6AwAA6QsAMPsDAADqCwAQ_AMAAOkLADD_A0AAtAYAIYAEQAC0BgAhjAQBALIGACG9BAgAmgcAIb4ECACaBwAhvwQCAJsHACHABAgAmgcAIcEECACaBwAhwgQIAJoHACHDBAIAmwcAIcQECACaBwAhxQQIAJoHACHGBAgAmgcAIeAEAQCyBgAhmAVAALQGACGZBQEAvQYAIZoFAQC9BgAhmwUBAL0GACGcBQEAvQYAIZ0FAQC9BgAhngUBAL0GACGfBQEAvQYAIaAFAQC9BgAhoQUBAL0GACGiBQEAvQYAIaMFCACaBwAhpAUIAJoHACGlBQEAvQYAIaYFAQC9BgAhpwUBAL0GACGoBQEAvQYAIakFQAD_BgAhI_oDAADpCwAw-wMAAOoLABD8AwAA6QsAMP8DQAC0BgAhgARAALQGACGMBAEAsgYAIb0ECACaBwAhvgQIAJoHACG_BAIAmwcAIcAECACaBwAhwQQIAJoHACHCBAgAmgcAIcMEAgCbBwAhxAQIAJoHACHFBAgAmgcAIcYECACaBwAh4AQBALIGACGYBUAAtAYAIZkFAQC9BgAhmgUBAL0GACGbBQEAvQYAIZwFAQC9BgAhnQUBAL0GACGeBQEAvQYAIZ8FAQC9BgAhoAUBAL0GACGhBQEAvQYAIaIFAQC9BgAhowUIAJoHACGkBQgAmgcAIaUFAQC9BgAhpgUBAL0GACGnBQEAvQYAIagFAQC9BgAhqQVAAP8GACEf_wNAALUHACGABEAAtQcAIYwEAQCzBwAhvQQIAIUIACG-BAgAhQgAIb8EAgCGCAAhwAQIAIUIACHBBAgAhQgAIcIECACFCAAhwwQCAIYIACHEBAgAhQgAIcUECACFCAAhxgQIAIUIACGYBUAAtQcAIZkFAQC_BwAhmgUBAL8HACGbBQEAvwcAIZwFAQC_BwAhnQUBAL8HACGeBQEAvwcAIZ8FAQC_BwAhoAUBAL8HACGhBQEAvwcAIaIFAQC_BwAhowUIAIUIACGkBQgAhQgAIaUFAQC_BwAhpgUBAL8HACGnBQEAvwcAIagFAQC_BwAhqQVAAOEHACEgHgAAigsAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIb0ECACFCAAhvgQIAIUIACG_BAIAhggAIcAECACFCAAhwQQIAIUIACHCBAgAhQgAIcMEAgCGCAAhxAQIAIUIACHFBAgAhQgAIcYECACFCAAhmAVAALUHACGZBQEAvwcAIZoFAQC_BwAhmwUBAL8HACGcBQEAvwcAIZ0FAQC_BwAhngUBAL8HACGfBQEAvwcAIaAFAQC_BwAhoQUBAL8HACGiBQEAvwcAIaMFCACFCAAhpAUIAIUIACGlBQEAvwcAIaYFAQC_BwAhpwUBAL8HACGoBQEAvwcAIakFQADhBwAhIB4AAJgLACD_A0AAAAABgARAAAAAAYwEAQAAAAG9BAgAAAABvgQIAAAAAb8EAgAAAAHABAgAAAABwQQIAAAAAcIECAAAAAHDBAIAAAABxAQIAAAAAcUECAAAAAHGBAgAAAABmAVAAAAAAZkFAQAAAAGaBQEAAAABmwUBAAAAAZwFAQAAAAGdBQEAAAABngUBAAAAAZ8FAQAAAAGgBQEAAAABoQUBAAAAAaIFAQAAAAGjBQgAAAABpAUIAAAAAaUFAQAAAAGmBQEAAAABpwUBAAAAAagFAQAAAAGpBUAAAAABBC4AAOILADCzBQAA4wsAMLUFAADlCwAguQUAAOYLADAELgAA2QsAMLMFAADaCwAwtQUAANwLACC5BQAAjwsAMAQuAADNCwAwswUAAM4LADC1BQAA0AsAILkFAADRCwAwBC4AAMELADCzBQAAwgsAMLUFAADECwAguQUAAMULADAELgAAtQsAMLMFAAC2CwAwtQUAALgLACC5BQAAuQsAMAQuAACpCwAwswUAAKoLADC1BQAArAsAILkFAACtCwAwAAAAAAAACwYAAPYLACARAAD3CwAgHgAA9QsAIB8AAPQLACAgAAD4CwAgIQAA-QsAIKcEAAC7BwAgzQQAALsHACDOBAAAuwcAIKsFAAC7BwAgrAUAALsHACAAAAACBwAAiwwAIAgAAIkMACAEDgAAyQkAIBoAAIAMACAcAACCDAAgHQAA_QsAIAIOAADJCQAgGQAArgoAIAcOAADJCQAgpwQAALsHACDLBAAAuwcAIMwEAAC7BwAgzQQAALsHACDOBAAAuwcAIM8EAAC7BwAgAAoIAACJDAAgDQAAigwAIBUAAIwMACAXAACNDAAgpwQAALsHACC3BAAAuwcAIMkEAAC7BwAg2wQAALsHACDcBAAAuwcAIN4EAAC7BwAgBQkAAIgMACAOAACHDAAgDwAAhgwAIKcEAAC7BwAgsAQAALsHACAYCAAAiQwAIA0AAIoMACAPAACGDAAgEgAAhwwAIKcEAAC7BwAgrgQAALsHACC4BAAAuwcAILkEAAC7BwAgugQAALsHACC7BAAAuwcAILwEAAC7BwAgvQQAALsHACC-BAAAuwcAIL8EAAC7BwAgwAQAALsHACDBBAAAuwcAIMIEAAC7BwAgwwQAALsHACDEBAAAuwcAIMUEAAC7BwAgxgQAALsHACDHBAAAuwcAIMgEAAC7BwAgyQQAALsHACAIDgAAtwgAIBEAALgIACCnBAAAuwcAIMsEAAC7BwAgzAQAALsHACDNBAAAuwcAIM4EAAC7BwAgzwQAALsHACAAAAgDAAD6CwAgBQAA_QsAIAkAAPwLACALAAD-CwAgDAAA6AgAIBMAALcIACCnBAAAuwcAIJAFAAC7BwAgGggAAIkMACAMAADoCAAgEwAAtwgAIBgAAI4MACAbAAD_CwAgpwQAALsHACC4BAAAuwcAILoEAAC7BwAguwQAALsHACC8BAAAuwcAIL0EAAC7BwAgvgQAALsHACC_BAAAuwcAIMAEAAC7BwAgwQQAALsHACDCBAAAuwcAIMMEAAC7BwAgxAQAALsHACDFBAAAuwcAIMYEAAC7BwAg8wQAALsHACCDBQAAuwcAIIQFAAC7BwAghQUAALsHACCGBQAAuwcAIIcFAAC7BwAgBQMAAPoLACAGAAD7CwAgCQAA_AsAIKcEAAC7BwAgsAQAALsHACAGFAAA6AgAIKcEAAC7BwAgywQAALsHACDMBAAAuwcAIM0EAAC7BwAgzgQAALsHACAAEgMAAPoLACAEAACPDAAgHQAA_QsAIKcEAAC7BwAgvQQAALsHACC-BAAAuwcAIL8EAAC7BwAgwAQAALsHACDBBAAAuwcAIMIEAAC7BwAgwwQAALsHACDEBAAAuwcAIMUEAAC7BwAgxgQAALsHACCTBQAAuwcAIJQFAAC7BwAglQUAALsHACCXBQAAuwcAIB0DAAD6CwAgHgAA9QsAIL0EAAC7BwAgvgQAALsHACC_BAAAuwcAIMAEAAC7BwAgwQQAALsHACDCBAAAuwcAIMMEAAC7BwAgxAQAALsHACDFBAAAuwcAIMYEAAC7BwAgmQUAALsHACCaBQAAuwcAIJsFAAC7BwAgnAUAALsHACCdBQAAuwcAIJ4FAAC7BwAgnwUAALsHACCgBQAAuwcAIKEFAAC7BwAgogUAALsHACCjBQAAuwcAIKQFAAC7BwAgpQUAALsHACCmBQAAuwcAIKcFAAC7BwAgqAUAALsHACCpBQAAuwcAIB__A0AAAAABgARAAAAAAYwEAQAAAAG9BAgAAAABvgQIAAAAAb8EAgAAAAHABAgAAAABwQQIAAAAAcIECAAAAAHDBAIAAAABxAQIAAAAAcUECAAAAAHGBAgAAAABmAVAAAAAAZkFAQAAAAGaBQEAAAABmwUBAAAAAZwFAQAAAAGdBQEAAAABngUBAAAAAZ8FAQAAAAGgBQEAAAABoQUBAAAAAaIFAQAAAAGjBQgAAAABpAUIAAAAAaUFAQAAAAGmBQEAAAABpwUBAAAAAagFAQAAAAGpBUAAAAABFP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAG9BAgAAAABvgQIAAAAAb8EAgAAAAHABAgAAAABwQQIAAAAAcIECAAAAAHDBAIAAAABxAQIAAAAAcUECAAAAAHGBAgAAAABkgUBAAAAAZMFAQAAAAGUBQEAAAABlQUBAAAAAZYFQAAAAAGXBUAAAAABDf8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGxBAgAAAABsgQIAAAAAbMECAAAAAG0BAEAAAABxwRAAAAAAYwFCAAAAAGPBQEAAAABkAVAAAAAAZEFCAAAAAEO_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAawEAQAAAAGvBEAAAAABsARAAAAAAbEECAAAAAGzBAgAAAABtAQBAAAAAe0ECAAAAAHwBAgAAAAB8QQIAAAAAfIECAAAAAEK_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAbQEAQAAAAHfBAEAAAAB4QRAAAAAAeIEQAAAAAHjBAEAAAAB5AQBAAAAAQX9AwEAAAAB_wNAAAAAAYwEAQAAAAHHBEAAAAABqgUCAAAAAQ8GAADwCwAgEQAA8QsAIB4AAO8LACAfAADuCwAgIAAA8gsAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAHKBAEAAAABzAQBAAAAAc0EAQAAAAHOBAEAAAABqwUBAAAAAawFAQAAAAECAAAAAQAgLgAAlgwAIAMAAAB9ACAuAACWDAAgLwAAmgwAIBEAAAB9ACAGAAClCwAgEQAApgsAIB4AAKQLACAfAACjCwAgIAAApwsAICcAAJoMACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIcoEAQCzBwAhzAQBALMHACHNBAEAvwcAIc4EAQC_BwAhqwUBAL8HACGsBQEAvwcAIQ8GAAClCwAgEQAApgsAIB4AAKQLACAfAACjCwAgIAAApwsAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhygQBALMHACHMBAEAswcAIc0EAQC_BwAhzgQBAL8HACGrBQEAvwcAIawFAQC_BwAhDwYAAPALACARAADxCwAgHgAA7wsAICAAAPILACAhAADzCwAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAcoEAQAAAAHMBAEAAAABzQQBAAAAAc4EAQAAAAGrBQEAAAABrAUBAAAAAQIAAAABACAuAACbDAAgFP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAG9BAgAAAABvgQIAAAAAb8EAgAAAAHABAgAAAABwQQIAAAAAcIECAAAAAHDBAIAAAABxAQIAAAAAcUECAAAAAHGBAgAAAAB4AQBAAAAAZIFAQAAAAGUBQEAAAABlQUBAAAAAZYFQAAAAAGXBUAAAAABAwAAAH0AIC4AAJsMACAvAACgDAAgEQAAAH0AIAYAAKULACARAACmCwAgHgAApAsAICAAAKcLACAhAACoCwAgJwAAoAwAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhygQBALMHACHMBAEAswcAIc0EAQC_BwAhzgQBAL8HACGrBQEAvwcAIawFAQC_BwAhDwYAAKULACARAACmCwAgHgAApAsAICAAAKcLACAhAACoCwAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACHKBAEAswcAIcwEAQCzBwAhzQQBAL8HACHOBAEAvwcAIasFAQC_BwAhrAUBAL8HACEhAwAAlwsAIP8DQAAAAAGABEAAAAABjAQBAAAAAb0ECAAAAAG-BAgAAAABvwQCAAAAAcAECAAAAAHBBAgAAAABwgQIAAAAAcMEAgAAAAHEBAgAAAABxQQIAAAAAcYECAAAAAHgBAEAAAABmAVAAAAAAZkFAQAAAAGaBQEAAAABmwUBAAAAAZwFAQAAAAGdBQEAAAABngUBAAAAAZ8FAQAAAAGgBQEAAAABoQUBAAAAAaIFAQAAAAGjBQgAAAABpAUIAAAAAaUFAQAAAAGmBQEAAAABpwUBAAAAAagFAQAAAAGpBUAAAAABAgAAAAUAIC4AAKEMACAPBgAA8AsAIBEAAPELACAfAADuCwAgIAAA8gsAICEAAPMLACD_A0AAAAABgARAAAAAAYwEAQAAAAGnBAEAAAABygQBAAAAAcwEAQAAAAHNBAEAAAABzgQBAAAAAasFAQAAAAGsBQEAAAABAgAAAAEAIC4AAKMMACAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAakEAgAAAAG2BAEAAAABuAQBAAAAAboEAQAAAAG7BAEAAAABvAQBAAAAAb0ECAAAAAG-BAgAAAABvwQCAAAAAcAECAAAAAHBBAgAAAABwgQIAAAAAcMEAgAAAAHEBAgAAAABxQQIAAAAAcYECAAAAAHzBAEAAAABhAUBAAAAAYUFAQAAAAGGBQEAAAABhwUBAAAAAYgFCAAAAAGJBQgAAAABigUIAAAAAYsFCAAAAAGMBQgAAAABjQUIAAAAAY4FCAAAAAEDAAAAAwAgLgAAoQwAIC8AAKgMACAjAAAAAwAgAwAAiQsAICcAAKgMACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACG9BAgAhQgAIb4ECACFCAAhvwQCAIYIACHABAgAhQgAIcEECACFCAAhwgQIAIUIACHDBAIAhggAIcQECACFCAAhxQQIAIUIACHGBAgAhQgAIeAEAQCzBwAhmAVAALUHACGZBQEAvwcAIZoFAQC_BwAhmwUBAL8HACGcBQEAvwcAIZ0FAQC_BwAhngUBAL8HACGfBQEAvwcAIaAFAQC_BwAhoQUBAL8HACGiBQEAvwcAIaMFCACFCAAhpAUIAIUIACGlBQEAvwcAIaYFAQC_BwAhpwUBAL8HACGoBQEAvwcAIakFQADhBwAhIQMAAIkLACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACG9BAgAhQgAIb4ECACFCAAhvwQCAIYIACHABAgAhQgAIcEECACFCAAhwgQIAIUIACHDBAIAhggAIcQECACFCAAhxQQIAIUIACHGBAgAhQgAIeAEAQCzBwAhmAVAALUHACGZBQEAvwcAIZoFAQC_BwAhmwUBAL8HACGcBQEAvwcAIZ0FAQC_BwAhngUBAL8HACGfBQEAvwcAIaAFAQC_BwAhoQUBAL8HACGiBQEAvwcAIaMFCACFCAAhpAUIAIUIACGlBQEAvwcAIaYFAQC_BwAhpwUBAL8HACGoBQEAvwcAIakFQADhBwAhAwAAAH0AIC4AAKMMACAvAACrDAAgEQAAAH0AIAYAAKULACARAACmCwAgHwAAowsAICAAAKcLACAhAACoCwAgJwAAqwwAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhygQBALMHACHMBAEAswcAIc0EAQC_BwAhzgQBAL8HACGrBQEAvwcAIawFAQC_BwAhDwYAAKULACARAACmCwAgHwAAowsAICAAAKcLACAhAACoCwAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACHKBAEAswcAIcwEAQCzBwAhzQQBAL8HACHOBAEAvwcAIasFAQC_BwAhrAUBAL8HACEPEQAA8QsAIB4AAO8LACAfAADuCwAgIAAA8gsAICEAAPMLACD_A0AAAAABgARAAAAAAYwEAQAAAAGnBAEAAAABygQBAAAAAcwEAQAAAAHNBAEAAAABzgQBAAAAAasFAQAAAAGsBQEAAAABAgAAAAEAIC4AAKwMACAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAakEAgAAAAG4BAEAAAABugQBAAAAAbsEAQAAAAG8BAEAAAABvQQIAAAAAb4ECAAAAAG_BAIAAAABwAQIAAAAAcEECAAAAAHCBAgAAAABwwQCAAAAAcQECAAAAAHFBAgAAAABxgQIAAAAAfMEAQAAAAGDBQEAAAABhAUBAAAAAYUFAQAAAAGGBQEAAAABhwUBAAAAAYgFCAAAAAGJBQgAAAABigUIAAAAAYsFCAAAAAGMBQgAAAABjQUIAAAAAY4FCAAAAAEN_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAbQEAQAAAAG3BAEAAAAByQRAAAAAAdkEAQAAAAHaBAEAAAAB2wRAAAAAAdwEQAAAAAHdBAgAAAAB3gQBAAAAAR3_A0AAAAABgARAAAAAAYwEAQAAAAGnBAEAAAABqQQCAAAAAaoECAAAAAGrBAgAAAABrgQBAAAAAbQEAQAAAAG1BAEAAAABtwQBAAAAAbgEAQAAAAG5BAEAAAABugQBAAAAAbsEAQAAAAG8BAEAAAABvQQIAAAAAb4ECAAAAAG_BAIAAAABwAQIAAAAAcEECAAAAAHCBAgAAAABwwQCAAAAAcQECAAAAAHFBAgAAAABxgQIAAAAAccEQAAAAAHIBEAAAAAByQRAAAAAAQj_A0AAAAABjAQBAAAAAaIEAQAAAAGjBAgAAAABpAQBAAAAAaUEQAAAAAGmBAEAAAABpwQBAAAAAQMAAAB9ACAuAACsDAAgLwAAtAwAIBEAAAB9ACARAACmCwAgHgAApAsAIB8AAKMLACAgAACnCwAgIQAAqAsAICcAALQMACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIcoEAQCzBwAhzAQBALMHACHNBAEAvwcAIc4EAQC_BwAhqwUBAL8HACGsBQEAvwcAIQ8RAACmCwAgHgAApAsAIB8AAKMLACAgAACnCwAgIQAAqAsAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhygQBALMHACHMBAEAswcAIc0EAQC_BwAhzgQBAL8HACGrBQEAvwcAIawFAQC_BwAhEA4AAJEKACAaAACOCgAgHAAAjwoAIP8DQAAAAAGABEAAAAABjAQBAAAAAdAEIAAAAAH3BAEAAAAB-QQBAAAAAfoEAQAAAAH7BAEAAAAB_AQIAAAAAf0ECAAAAAH-BAIAAAAB_wQCAAAAAYAFAgAAAAECAAAAUAAgLgAAtQwAIAMAAABNACAuAAC1DAAgLwAAuQwAIBIAAABNACAOAADSCQAgGgAAzwkAIBwAANAJACAnAAC5DAAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAh0AQgAMsHACH3BAEAswcAIfkEAQCzBwAh-gQBALMHACH7BAEAswcAIfwECADKBwAh_QQIAMoHACH-BAIAtAcAIf8EAgC0BwAhgAUCALQHACEQDgAA0gkAIBoAAM8JACAcAADQCQAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAh0AQgAMsHACH3BAEAswcAIfkEAQCzBwAh-gQBALMHACH7BAEAswcAIfwECADKBwAh_QQIAMoHACH-BAIAtAcAIf8EAgC0BwAhgAUCALQHACEM_wNAAAAAAYAEQAAAAAGMBAEAAAAB0AQgAAAAAfkEAQAAAAH6BAEAAAAB-wQBAAAAAfwECAAAAAH9BAgAAAAB_gQCAAAAAf8EAgAAAAGABQIAAAABDP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGpBAIAAAABqgQIAAAAAasECAAAAAGtBAEAAAABrgQBAAAAAbUEAQAAAAHzBAEAAAAB-ARAAAAAAQcOAACtCgAg_wNAAAAAAYAEQAAAAAGMBAEAAAAB0AQgAAAAAYEFAQAAAAGCBQEAAAABAgAAAIcCACAuAAC8DAAgBv8DQAAAAAGMBAEAAAABqQQCAAAAAfQEAQAAAAH1BAEAAAAB9gQBAAAAARcDAACBCwAgBAAAggsAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAG9BAgAAAABvgQIAAAAAb8EAgAAAAHABAgAAAABwQQIAAAAAcIECAAAAAHDBAIAAAABxAQIAAAAAcUECAAAAAHGBAgAAAAB4AQBAAAAAZIFAQAAAAGTBQEAAAABlAUBAAAAAZUFAQAAAAGWBUAAAAABlwVAAAAAAQIAAAAJACAuAAC_DAAgEwMAAOoKACAJAADvCgAgCwAA7AoAIAwAAO0KACATAADuCgAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAbEECAAAAAGyBAgAAAABswQIAAAAAbQEAQAAAAHHBEAAAAAB4AQBAAAAAYwFCAAAAAGPBQEAAAABkAVAAAAAAZEFCAAAAAECAAAAaQAgLgAAwQwAIA3_A0AAAAABgARAAAAAAYwEAQAAAAGnBAEAAAABtAQBAAAAAbYEAQAAAAHJBEAAAAAB2QQBAAAAAdoEAQAAAAHbBEAAAAAB3ARAAAAAAd0ECAAAAAHeBAEAAAABHf8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGpBAIAAAABqgQIAAAAAasECAAAAAGuBAEAAAABtAQBAAAAAbUEAQAAAAG2BAEAAAABuAQBAAAAAbkEAQAAAAG6BAEAAAABuwQBAAAAAbwEAQAAAAG9BAgAAAABvgQIAAAAAb8EAgAAAAHABAgAAAABwQQIAAAAAcIECAAAAAHDBAIAAAABxAQIAAAAAcUECAAAAAHGBAgAAAABxwRAAAAAAcgEQAAAAAHJBEAAAAABAwAAAAcAIC4AAL8MACAvAADHDAAgGQAAAAcAIAMAAPUKACAEAAD2CgAgJwAAxwwAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhvQQIAIUIACG-BAgAhQgAIb8EAgCGCAAhwAQIAIUIACHBBAgAhQgAIcIECACFCAAhwwQCAIYIACHEBAgAhQgAIcUECACFCAAhxgQIAIUIACHgBAEAswcAIZIFAQCzBwAhkwUBAL8HACGUBQEAvwcAIZUFAQC_BwAhlgVAALUHACGXBUAA4QcAIRcDAAD1CgAgBAAA9goAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhvQQIAIUIACG-BAgAhQgAIb8EAgCGCAAhwAQIAIUIACHBBAgAhQgAIcIECACFCAAhwwQCAIYIACHEBAgAhQgAIcUECACFCAAhxgQIAIUIACHgBAEAswcAIZIFAQCzBwAhkwUBAL8HACGUBQEAvwcAIZUFAQC_BwAhlgVAALUHACGXBUAA4QcAIQMAAAAgACAuAADBDAAgLwAAygwAIBUAAAAgACADAAC7CgAgCQAAwAoAIAsAAL0KACAMAAC-CgAgEwAAvwoAICcAAMoMACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIbEECADKBwAhsgQIAMoHACGzBAgAygcAIbQEAQCzBwAhxwRAALUHACHgBAEAswcAIYwFCADKBwAhjwUBALMHACGQBUAA4QcAIZEFCADKBwAhEwMAALsKACAJAADACgAgCwAAvQoAIAwAAL4KACATAAC_CgAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACGxBAgAygcAIbIECADKBwAhswQIAMoHACG0BAEAswcAIccEQAC1BwAh4AQBALMHACGMBQgAygcAIY8FAQCzBwAhkAVAAOEHACGRBQgAygcAISD_A0AAAAABgARAAAAAAYwEAQAAAAGnBAEAAAABqQQCAAAAAbYEAQAAAAG4BAEAAAABugQBAAAAAbsEAQAAAAG8BAEAAAABvQQIAAAAAb4ECAAAAAG_BAIAAAABwAQIAAAAAcEECAAAAAHCBAgAAAABwwQCAAAAAcQECAAAAAHFBAgAAAABxgQIAAAAAYMFAQAAAAGEBQEAAAABhQUBAAAAAYYFAQAAAAGHBQEAAAABiAUIAAAAAYkFCAAAAAGKBQgAAAABiwUIAAAAAYwFCAAAAAGNBQgAAAABjgUIAAAAAQz_A0AAAAABgARAAAAAAYwEAQAAAAGnBAEAAAABqQQCAAAAAaoECAAAAAGrBAgAAAABrQQBAAAAAa4EAQAAAAG1BAEAAAAB9wQBAAAAAfgEQAAAAAEDAAAAigIAIC4AALwMACAvAADPDAAgCQAAAIoCACAOAACWCgAgJwAAzwwAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIdAEIADLBwAhgQUBALMHACGCBQEAswcAIQcOAACWCgAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAh0AQgAMsHACGBBQEAswcAIYIFAQCzBwAhDP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGpBAIAAAABqgQIAAAAAasECAAAAAGtBAEAAAABtQQBAAAAAfMEAQAAAAH3BAEAAAAB-ARAAAAAAQv_A0AAAAABgARAAAAAAYwEAQAAAAGnBAEAAAABygQBAAAAAcsEAQAAAAHMBAEAAAABzQQBAAAAAc4EAQAAAAHPBAEAAAAB0AQgAAAAAQIAAAC2AgAgLgAA0QwAIBAaAACOCgAgHAAAjwoAIB0AAJAKACD_A0AAAAABgARAAAAAAYwEAQAAAAHQBCAAAAAB9wQBAAAAAfkEAQAAAAH6BAEAAAAB-wQBAAAAAfwECAAAAAH9BAgAAAAB_gQCAAAAAf8EAgAAAAGABQIAAAABAgAAAFAAIC4AANMMACAHGQAArAoAIP8DQAAAAAGABEAAAAABjAQBAAAAAdAEIAAAAAGBBQEAAAABggUBAAAAAQIAAACHAgAgLgAA1QwAIAMAAAC5AgAgLgAA0QwAIC8AANkMACANAAAAuQIAICcAANkMACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIcoEAQCzBwAhywQBAL8HACHMBAEAvwcAIc0EAQC_BwAhzgQBAL8HACHPBAEAvwcAIdAEIADLBwAhC_8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhygQBALMHACHLBAEAvwcAIcwEAQC_BwAhzQQBAL8HACHOBAEAvwcAIc8EAQC_BwAh0AQgAMsHACEDAAAATQAgLgAA0wwAIC8AANwMACASAAAATQAgGgAAzwkAIBwAANAJACAdAADRCQAgJwAA3AwAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIdAEIADLBwAh9wQBALMHACH5BAEAswcAIfoEAQCzBwAh-wQBALMHACH8BAgAygcAIf0ECADKBwAh_gQCALQHACH_BAIAtAcAIYAFAgC0BwAhEBoAAM8JACAcAADQCQAgHQAA0QkAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIdAEIADLBwAh9wQBALMHACH5BAEAswcAIfoEAQCzBwAh-wQBALMHACH8BAgAygcAIf0ECADKBwAh_gQCALQHACH_BAIAtAcAIYAFAgC0BwAhAwAAAIoCACAuAADVDAAgLwAA3wwAIAkAAACKAgAgGQAAlQoAICcAAN8MACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACHQBCAAywcAIYEFAQCzBwAhggUBALMHACEHGQAAlQoAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIdAEIADLBwAhgQUBALMHACGCBQEAswcAIRAOAACRCgAgGgAAjgoAIB0AAJAKACD_A0AAAAABgARAAAAAAYwEAQAAAAHQBCAAAAAB9wQBAAAAAfkEAQAAAAH6BAEAAAAB-wQBAAAAAfwECAAAAAH9BAgAAAAB_gQCAAAAAf8EAgAAAAGABQIAAAABAgAAAFAAIC4AAOAMACADAAAATQAgLgAA4AwAIC8AAOQMACASAAAATQAgDgAA0gkAIBoAAM8JACAdAADRCQAgJwAA5AwAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIdAEIADLBwAh9wQBALMHACH5BAEAswcAIfoEAQCzBwAh-wQBALMHACH8BAgAygcAIf0ECADKBwAh_gQCALQHACH_BAIAtAcAIYAFAgC0BwAhEA4AANIJACAaAADPCQAgHQAA0QkAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIdAEIADLBwAh9wQBALMHACH5BAEAswcAIfoEAQCzBwAh-wQBALMHACH8BAgAygcAIf0ECADKBwAh_gQCALQHACH_BAIAtAcAIYAFAgC0BwAhDwYAAPALACAeAADvCwAgHwAA7gsAICAAAPILACAhAADzCwAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAcoEAQAAAAHMBAEAAAABzQQBAAAAAc4EAQAAAAGrBQEAAAABrAUBAAAAAQIAAAABACAuAADlDAAgCP8DQAAAAAGMBAEAAAABtgQBAAAAAesEAQAAAAHsBAgAAAAB7QQIAAAAAe4ECAAAAAHvBAgAAAABCP8DQAAAAAGMBAEAAAABowQIAAAAAaQEAQAAAAGlBEAAAAABpgQBAAAAAacEAQAAAAG2BAEAAAABAwAAAH0AIC4AAOUMACAvAADrDAAgEQAAAH0AIAYAAKULACAeAACkCwAgHwAAowsAICAAAKcLACAhAACoCwAgJwAA6wwAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhygQBALMHACHMBAEAswcAIc0EAQC_BwAhzgQBAL8HACGrBQEAvwcAIawFAQC_BwAhDwYAAKULACAeAACkCwAgHwAAowsAICAAAKcLACAhAACoCwAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACHKBAEAswcAIcwEAQCzBwAhzQQBAL8HACHOBAEAvwcAIasFAQC_BwAhrAUBAL8HACETAwAA6goAIAUAAOsKACAJAADvCgAgDAAA7QoAIBMAAO4KACD_A0AAAAABgARAAAAAAYwEAQAAAAGnBAEAAAABsQQIAAAAAbIECAAAAAGzBAgAAAABtAQBAAAAAccEQAAAAAHgBAEAAAABjAUIAAAAAY8FAQAAAAGQBUAAAAABkQUIAAAAAQIAAABpACAuAADsDAAgEQMAAKMJACAJAAClCQAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAawEAQAAAAGvBEAAAAABsARAAAAAAbEECAAAAAGzBAgAAAABtAQBAAAAAeAEAQAAAAHtBAgAAAAB8AQIAAAAAfEECAAAAAHyBAgAAAABAgAAAGwAIC4AAO4MACADAAAAIAAgLgAA7AwAIC8AAPIMACAVAAAAIAAgAwAAuwoAIAUAALwKACAJAADACgAgDAAAvgoAIBMAAL8KACAnAADyDAAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACGxBAgAygcAIbIECADKBwAhswQIAMoHACG0BAEAswcAIccEQAC1BwAh4AQBALMHACGMBQgAygcAIY8FAQCzBwAhkAVAAOEHACGRBQgAygcAIRMDAAC7CgAgBQAAvAoAIAkAAMAKACAMAAC-CgAgEwAAvwoAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhsQQIAMoHACGyBAgAygcAIbMECADKBwAhtAQBALMHACHHBEAAtQcAIeAEAQCzBwAhjAUIAMoHACGPBQEAswcAIZAFQADhBwAhkQUIAMoHACEDAAAAHgAgLgAA7gwAIC8AAPUMACATAAAAHgAgAwAAiAkAIAkAAIoJACAnAAD1DAAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACGsBAEAswcAIa8EQAC1BwAhsARAAOEHACGxBAgAygcAIbMECADKBwAhtAQBALMHACHgBAEAswcAIe0ECADKBwAh8AQIAMoHACHxBAgAygcAIfIECADKBwAhEQMAAIgJACAJAACKCQAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACGsBAEAswcAIa8EQAC1BwAhsARAAOEHACGxBAgAygcAIbMECADKBwAhtAQBALMHACHgBAEAswcAIe0ECADKBwAh8AQIAMoHACHxBAgAygcAIfIECADKBwAhEwMAAOoKACAFAADrCgAgCwAA7AoAIAwAAO0KACATAADuCgAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAbEECAAAAAGyBAgAAAABswQIAAAAAbQEAQAAAAHHBEAAAAAB4AQBAAAAAYwFCAAAAAGPBQEAAAABkAVAAAAAAZEFCAAAAAECAAAAaQAgLgAA9gwAIBEDAACjCQAgBgAApAkAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGsBAEAAAABrwRAAAAAAbAEQAAAAAGxBAgAAAABswQIAAAAAbQEAQAAAAHgBAEAAAAB7QQIAAAAAfAECAAAAAHxBAgAAAAB8gQIAAAAAQIAAABsACAuAAD4DAAgAwAAACAAIC4AAPYMACAvAAD8DAAgFQAAACAAIAMAALsKACAFAAC8CgAgCwAAvQoAIAwAAL4KACATAAC_CgAgJwAA_AwAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhsQQIAMoHACGyBAgAygcAIbMECADKBwAhtAQBALMHACHHBEAAtQcAIeAEAQCzBwAhjAUIAMoHACGPBQEAswcAIZAFQADhBwAhkQUIAMoHACETAwAAuwoAIAUAALwKACALAAC9CgAgDAAAvgoAIBMAAL8KACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIbEECADKBwAhsgQIAMoHACGzBAgAygcAIbQEAQCzBwAhxwRAALUHACHgBAEAswcAIYwFCADKBwAhjwUBALMHACGQBUAA4QcAIZEFCADKBwAhAwAAAB4AIC4AAPgMACAvAAD_DAAgEwAAAB4AIAMAAIgJACAGAACJCQAgJwAA_wwAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhrAQBALMHACGvBEAAtQcAIbAEQADhBwAhsQQIAMoHACGzBAgAygcAIbQEAQCzBwAh4AQBALMHACHtBAgAygcAIfAECADKBwAh8QQIAMoHACHyBAgAygcAIREDAACICQAgBgAAiQkAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhrAQBALMHACGvBEAAtQcAIbAEQADhBwAhsQQIAMoHACGzBAgAygcAIbQEAQCzBwAh4AQBALMHACHtBAgAygcAIfAECADKBwAh8QQIAMoHACHyBAgAygcAIQ8GAADwCwAgEQAA8QsAIB4AAO8LACAfAADuCwAgIQAA8wsAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAHKBAEAAAABzAQBAAAAAc0EAQAAAAHOBAEAAAABqwUBAAAAAawFAQAAAAECAAAAAQAgLgAAgA0AIAMAAAB9ACAuAACADQAgLwAAhA0AIBEAAAB9ACAGAAClCwAgEQAApgsAIB4AAKQLACAfAACjCwAgIQAAqAsAICcAAIQNACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIcoEAQCzBwAhzAQBALMHACHNBAEAvwcAIc4EAQC_BwAhqwUBAL8HACGsBQEAvwcAIQ8GAAClCwAgEQAApgsAIB4AAKQLACAfAACjCwAgIQAAqAsAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhygQBALMHACHMBAEAswcAIc0EAQC_BwAhzgQBAL8HACGrBQEAvwcAIawFAQC_BwAhDf8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAG0BAEAAAABtgQBAAAAAbcEAQAAAAHJBEAAAAAB2QQBAAAAAdsEQAAAAAHcBEAAAAAB3QQIAAAAAd4EAQAAAAEK_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAcoEAQAAAAHLBAEAAAABzAQBAAAAAc0EAQAAAAHOBAEAAAAB0AQgAAAAAQIAAADwAwAgLgAAhg0AICUIAACACgAgEwAA_wkAIBgAAIEKACAbAAC1CgAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAakEAgAAAAG2BAEAAAABuAQBAAAAAboEAQAAAAG7BAEAAAABvAQBAAAAAb0ECAAAAAG-BAgAAAABvwQCAAAAAcAECAAAAAHBBAgAAAABwgQIAAAAAcMEAgAAAAHEBAgAAAABxQQIAAAAAcYECAAAAAHzBAEAAAABgwUBAAAAAYQFAQAAAAGFBQEAAAABhgUBAAAAAYcFAQAAAAGIBQgAAAABiQUIAAAAAYoFCAAAAAGLBQgAAAABjAUIAAAAAY0FCAAAAAGOBQgAAAABAgAAAA4AIC4AAIgNACATAwAA6goAIAUAAOsKACAJAADvCgAgCwAA7AoAIBMAAO4KACD_A0AAAAABgARAAAAAAYwEAQAAAAGnBAEAAAABsQQIAAAAAbIECAAAAAGzBAgAAAABtAQBAAAAAccEQAAAAAHgBAEAAAABjAUIAAAAAY8FAQAAAAGQBUAAAAABkQUIAAAAAQIAAABpACAuAACKDQAgBYwEAQAAAAHVBAEAAAAB1gQBAAAAAdcEAQAAAAHYBEAAAAABAwAAAPMDACAuAACGDQAgLwAAjw0AIAwAAADzAwAgJwAAjw0AIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhygQBALMHACHLBAEAvwcAIcwEAQC_BwAhzQQBAL8HACHOBAEAvwcAIdAEIADLBwAhCv8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhygQBALMHACHLBAEAvwcAIcwEAQC_BwAhzQQBAL8HACHOBAEAvwcAIdAEIADLBwAhAwAAAAwAIC4AAIgNACAvAACSDQAgJwAAAAwAIAgAAOkJACATAADoCQAgGAAA6gkAIBsAALQKACAnAACSDQAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACGpBAIAtAcAIbYEAQCzBwAhuAQBAL8HACG6BAEAvwcAIbsEAQC_BwAhvAQBAL8HACG9BAgAhQgAIb4ECACFCAAhvwQCAIYIACHABAgAhQgAIcEECACFCAAhwgQIAIUIACHDBAIAhggAIcQECACFCAAhxQQIAIUIACHGBAgAhQgAIfMEAQC_BwAhgwUBAL8HACGEBQEAvwcAIYUFAQC_BwAhhgUBAL8HACGHBQEAvwcAIYgFCADKBwAhiQUIAMoHACGKBQgAygcAIYsFCADKBwAhjAUIAMoHACGNBQgAygcAIY4FCADKBwAhJQgAAOkJACATAADoCQAgGAAA6gkAIBsAALQKACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIakEAgC0BwAhtgQBALMHACG4BAEAvwcAIboEAQC_BwAhuwQBAL8HACG8BAEAvwcAIb0ECACFCAAhvgQIAIUIACG_BAIAhggAIcAECACFCAAhwQQIAIUIACHCBAgAhQgAIcMEAgCGCAAhxAQIAIUIACHFBAgAhQgAIcYECACFCAAh8wQBAL8HACGDBQEAvwcAIYQFAQC_BwAhhQUBAL8HACGGBQEAvwcAIYcFAQC_BwAhiAUIAMoHACGJBQgAygcAIYoFCADKBwAhiwUIAMoHACGMBQgAygcAIY0FCADKBwAhjgUIAMoHACEDAAAAIAAgLgAAig0AIC8AAJUNACAVAAAAIAAgAwAAuwoAIAUAALwKACAJAADACgAgCwAAvQoAIBMAAL8KACAnAACVDQAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACGxBAgAygcAIbIECADKBwAhswQIAMoHACG0BAEAswcAIccEQAC1BwAh4AQBALMHACGMBQgAygcAIY8FAQCzBwAhkAVAAOEHACGRBQgAygcAIRMDAAC7CgAgBQAAvAoAIAkAAMAKACALAAC9CgAgEwAAvwoAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhsQQIAMoHACGyBAgAygcAIbMECADKBwAhtAQBALMHACHHBEAAtQcAIeAEAQCzBwAhjAUIAMoHACGPBQEAswcAIZAFQADhBwAhkQUIAMoHACERCAAA0wgAIA0AANQIACAVAADVCAAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAbQEAQAAAAG2BAEAAAABtwQBAAAAAckEQAAAAAHZBAEAAAAB2gQBAAAAAdsEQAAAAAHcBEAAAAAB3QQIAAAAAd4EAQAAAAECAAAAEgAgLgAAlg0AIAMAAAAQACAuAACWDQAgLwAAmg0AIBMAAAAQACAIAADDCAAgDQAAxAgAIBUAAMUIACAnAACaDQAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACG0BAEAswcAIbYEAQCzBwAhtwQBAL8HACHJBEAA4QcAIdkEAQCzBwAh2gQBALMHACHbBEAA4QcAIdwEQADhBwAh3QQIAMoHACHeBAEAvwcAIREIAADDCAAgDQAAxAgAIBUAAMUIACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIbQEAQCzBwAhtgQBALMHACG3BAEAvwcAIckEQADhBwAh2QQBALMHACHaBAEAswcAIdsEQADhBwAh3ARAAOEHACHdBAgAygcAId4EAQC_BwAhHf8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGpBAIAAAABqgQIAAAAAasECAAAAAG0BAEAAAABtQQBAAAAAbYEAQAAAAG3BAEAAAABuAQBAAAAAbkEAQAAAAG6BAEAAAABuwQBAAAAAbwEAQAAAAG9BAgAAAABvgQIAAAAAb8EAgAAAAHABAgAAAABwQQIAAAAAcIECAAAAAHDBAIAAAABxAQIAAAAAcUECAAAAAHGBAgAAAABxwRAAAAAAcgEQAAAAAHJBEAAAAABDP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGsBAEAAAABrQQBAAAAAa8EQAAAAAGwBEAAAAABsQQIAAAAAbIECAAAAAGzBAgAAAABtAQBAAAAAQwRAAC2CAAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAcoEAQAAAAHLBAEAAAABzAQBAAAAAc0EAQAAAAHOBAEAAAABzwQBAAAAAdAEIAAAAAECAAAAtwQAIC4AAJ0NACAlCAAAgAoAIAwAAP4JACAYAACBCgAgGwAAtQoAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGpBAIAAAABtgQBAAAAAbgEAQAAAAG6BAEAAAABuwQBAAAAAbwEAQAAAAG9BAgAAAABvgQIAAAAAb8EAgAAAAHABAgAAAABwQQIAAAAAcIECAAAAAHDBAIAAAABxAQIAAAAAcUECAAAAAHGBAgAAAAB8wQBAAAAAYMFAQAAAAGEBQEAAAABhQUBAAAAAYYFAQAAAAGHBQEAAAABiAUIAAAAAYkFCAAAAAGKBQgAAAABiwUIAAAAAYwFCAAAAAGNBQgAAAABjgUIAAAAAQIAAAAOACAuAACfDQAgEwMAAOoKACAFAADrCgAgCQAA7woAIAsAAOwKACAMAADtCgAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAbEECAAAAAGyBAgAAAABswQIAAAAAbQEAQAAAAHHBEAAAAAB4AQBAAAAAYwFCAAAAAGPBQEAAAABkAVAAAAAAZEFCAAAAAECAAAAaQAgLgAAoQ0AIAWMBAEAAAABogQBAAAAAakEAgAAAAGqBAgAAAABqwQIAAAAAQMAAAApACAuAACdDQAgLwAApg0AIA4AAAApACARAACcCAAgJwAApg0AIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhygQBALMHACHLBAEAvwcAIcwEAQC_BwAhzQQBAL8HACHOBAEAvwcAIc8EAQC_BwAh0AQgAMsHACEMEQAAnAgAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhygQBALMHACHLBAEAvwcAIcwEAQC_BwAhzQQBAL8HACHOBAEAvwcAIc8EAQC_BwAh0AQgAMsHACEDAAAADAAgLgAAnw0AIC8AAKkNACAnAAAADAAgCAAA6QkAIAwAAOcJACAYAADqCQAgGwAAtAoAICcAAKkNACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIakEAgC0BwAhtgQBALMHACG4BAEAvwcAIboEAQC_BwAhuwQBAL8HACG8BAEAvwcAIb0ECACFCAAhvgQIAIUIACG_BAIAhggAIcAECACFCAAhwQQIAIUIACHCBAgAhQgAIcMEAgCGCAAhxAQIAIUIACHFBAgAhQgAIcYECACFCAAh8wQBAL8HACGDBQEAvwcAIYQFAQC_BwAhhQUBAL8HACGGBQEAvwcAIYcFAQC_BwAhiAUIAMoHACGJBQgAygcAIYoFCADKBwAhiwUIAMoHACGMBQgAygcAIY0FCADKBwAhjgUIAMoHACElCAAA6QkAIAwAAOcJACAYAADqCQAgGwAAtAoAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhqQQCALQHACG2BAEAswcAIbgEAQC_BwAhugQBAL8HACG7BAEAvwcAIbwEAQC_BwAhvQQIAIUIACG-BAgAhQgAIb8EAgCGCAAhwAQIAIUIACHBBAgAhQgAIcIECACFCAAhwwQCAIYIACHEBAgAhQgAIcUECACFCAAhxgQIAIUIACHzBAEAvwcAIYMFAQC_BwAhhAUBAL8HACGFBQEAvwcAIYYFAQC_BwAhhwUBAL8HACGIBQgAygcAIYkFCADKBwAhigUIAMoHACGLBQgAygcAIYwFCADKBwAhjQUIAMoHACGOBQgAygcAIQMAAAAgACAuAAChDQAgLwAArA0AIBUAAAAgACADAAC7CgAgBQAAvAoAIAkAAMAKACALAAC9CgAgDAAAvgoAICcAAKwNACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIbEECADKBwAhsgQIAMoHACGzBAgAygcAIbQEAQCzBwAhxwRAALUHACHgBAEAswcAIYwFCADKBwAhjwUBALMHACGQBUAA4QcAIZEFCADKBwAhEwMAALsKACAFAAC8CgAgCQAAwAoAIAsAAL0KACAMAAC-CgAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACGxBAgAygcAIbIECADKBwAhswQIAMoHACG0BAEAswcAIccEQAC1BwAh4AQBALMHACGMBQgAygcAIY8FAQCzBwAhkAVAAOEHACGRBQgAygcAIQwOAAC1CAAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAcoEAQAAAAHLBAEAAAABzAQBAAAAAc0EAQAAAAHOBAEAAAABzwQBAAAAAdAEIAAAAAECAAAAtwQAIC4AAK0NACAFjAQBAAAAAagEAQAAAAGpBAIAAAABqgQIAAAAAasECAAAAAEH_wNAAAAAAYwEAQAAAAGjBAgAAAABpAQBAAAAAaUEQAAAAAGmBAEAAAABpwQBAAAAAQMAAAApACAuAACtDQAgLwAAsw0AIA4AAAApACAOAACbCAAgJwAAsw0AIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhygQBALMHACHLBAEAvwcAIcwEAQC_BwAhzQQBAL8HACHOBAEAvwcAIc8EAQC_BwAh0AQgAMsHACEMDgAAmwgAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhygQBALMHACHLBAEAvwcAIcwEAQC_BwAhzQQBAL8HACHOBAEAvwcAIc8EAQC_BwAh0AQgAMsHACEhCAAAlAgAIA0AAJUIACAPAACWCAAg_wNAAAAAAYAEQAAAAAGMBAEAAAABpwQBAAAAAakEAgAAAAGqBAgAAAABqwQIAAAAAa4EAQAAAAG0BAEAAAABtQQBAAAAAbYEAQAAAAG3BAEAAAABuAQBAAAAAbkEAQAAAAG6BAEAAAABuwQBAAAAAbwEAQAAAAG9BAgAAAABvgQIAAAAAb8EAgAAAAHABAgAAAABwQQIAAAAAcIECAAAAAHDBAIAAAABxAQIAAAAAcUECAAAAAHGBAgAAAABxwRAAAAAAcgEQAAAAAHJBEAAAAABAgAAACcAIC4AALQNACAPCQAA_wcAIA8AAP0HACD_A0AAAAABgARAAAAAAYwEAQAAAAGnBAEAAAABrAQBAAAAAa0EAQAAAAGuBAEAAAABrwRAAAAAAbAEQAAAAAGxBAgAAAABsgQIAAAAAbMECAAAAAG0BAEAAAABAgAAAC4AIC4AALYNACADAAAAJQAgLgAAtA0AIC8AALoNACAjAAAAJQAgCAAAhwgAIA0AAIgIACAPAACJCAAgJwAAug0AIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhqQQCALQHACGqBAgAygcAIasECADKBwAhrgQBAL8HACG0BAEAswcAIbUEAQCzBwAhtgQBALMHACG3BAEAswcAIbgEAQC_BwAhuQQBAL8HACG6BAEAvwcAIbsEAQC_BwAhvAQBAL8HACG9BAgAhQgAIb4ECACFCAAhvwQCAIYIACHABAgAhQgAIcEECACFCAAhwgQIAIUIACHDBAIAhggAIcQECACFCAAhxQQIAIUIACHGBAgAhQgAIccEQADhBwAhyARAAOEHACHJBEAA4QcAISEIAACHCAAgDQAAiAgAIA8AAIkIACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIakEAgC0BwAhqgQIAMoHACGrBAgAygcAIa4EAQC_BwAhtAQBALMHACG1BAEAswcAIbYEAQCzBwAhtwQBALMHACG4BAEAvwcAIbkEAQC_BwAhugQBAL8HACG7BAEAvwcAIbwEAQC_BwAhvQQIAIUIACG-BAgAhQgAIb8EAgCGCAAhwAQIAIUIACHBBAgAhQgAIcIECACFCAAhwwQCAIYIACHEBAgAhQgAIcUECACFCAAhxgQIAIUIACHHBEAA4QcAIcgEQADhBwAhyQRAAOEHACEDAAAALAAgLgAAtg0AIC8AAL0NACARAAAALAAgCQAA5AcAIA8AAOIHACAnAAC9DQAg_wNAALUHACGABEAAtQcAIYwEAQCzBwAhpwQBAL8HACGsBAEAswcAIa0EAQCzBwAhrgQBALMHACGvBEAAtQcAIbAEQADhBwAhsQQIAMoHACGyBAgAygcAIbMECADKBwAhtAQBALMHACEPCQAA5AcAIA8AAOIHACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIawEAQCzBwAhrQQBALMHACGuBAEAswcAIa8EQAC1BwAhsARAAOEHACGxBAgAygcAIbIECADKBwAhswQIAMoHACG0BAEAswcAIQ8OAAD-BwAgDwAA_QcAIP8DQAAAAAGABEAAAAABjAQBAAAAAacEAQAAAAGsBAEAAAABrQQBAAAAAa4EAQAAAAGvBEAAAAABsARAAAAAAbEECAAAAAGyBAgAAAABswQIAAAAAbQEAQAAAAECAAAALgAgLgAAvg0AIAMAAAAsACAuAAC-DQAgLwAAwg0AIBEAAAAsACAOAADjBwAgDwAA4gcAICcAAMINACD_A0AAtQcAIYAEQAC1BwAhjAQBALMHACGnBAEAvwcAIawEAQCzBwAhrQQBALMHACGuBAEAswcAIa8EQAC1BwAhsARAAOEHACGxBAgAygcAIbIECADKBwAhswQIAMoHACG0BAEAswcAIQ8OAADjBwAgDwAA4gcAIP8DQAC1BwAhgARAALUHACGMBAEAswcAIacEAQC_BwAhrAQBALMHACGtBAEAswcAIa4EAQCzBwAhrwRAALUHACGwBEAA4QcAIbEECADKBwAhsgQIAMoHACGzBAgAygcAIbQEAQCzBwAhBwZqBgoAJRFtCB5nAx8GAiBxIyF1JAMDAAEKACIeCgMEAwABBAsCCgAhHQ8EBggABgoAIAwTBRNLCxhMAxtOGAUIAAYKABcNQwQVABQXSRYHAwABBRQECT4JCgATCxYHDCQFEygLAgcACAgABgQDAAEGGQcJHQkKAAoCBx8ICCEGAgYiAAkjAAUIAAYKABINAAQPKgwSPA4DCgARDisLES8NBAk3DwoAEA4zDg8ADAIHAA0QAAsBBwANAgk5AA44AAIOOgAROwABEj0ABAU_AAlCAAxAABNBAAIKABUURAUBFEUAARYABQEXSgAFCgAfDl8aGgAZHF0eHV4EAwoAHQ5VGhlRGAMPABsaABkbABgCCgAcDlYaAQ5XAAIOWQAZWAABGwAYAw5iABxgAB1hAAIMYwATZAABHWUAAR5mAAEDAAEBAwABBgZ4ABF5AB53AB92ACB6ACF7AAAAAAMKACo0ACs1ACwAAAADCgAqNAArNQAsAQMAAQEDAAEFCgAxNAA0NQA1RgAyRwAzAAAAAAAFCgAxNAA0NQA1RgAyRwAzAQMAAQEDAAEFCgA6NAA9NQA-RgA7RwA8AAAAAAAFCgA6NAA9NQA-RgA7RwA8AgMAAQTJAQICAwABBM8BAgUKAEM0AEY1AEdGAERHAEUAAAAAAAUKAEM0AEY1AEdGAERHAEUBAwABAQMAAQUKAEw0AE81AFBGAE1HAE4AAAAAAAUKAEw0AE81AFBGAE1HAE4DCAAGGPcBAxv4ARgDCAAGGP4BAxv_ARgFCgBVNABYNQBZRgBWRwBXAAAAAAAFCgBVNABYNQBZRgBWRwBXAAADCgBeNABfNQBgAAAAAwoAXjQAXzUAYAEaABkBGgAZBQoAZTQAaDUAaUYAZkcAZwAAAAAABQoAZTQAaDUAaUYAZkcAZwAAAwoAbjQAbzUAcAAAAAMKAG40AG81AHADDwAbGgAZGwAYAw8AGxoAGRsAGAUKAHU0AHg1AHlGAHZHAHcAAAAAAAUKAHU0AHg1AHlGAHZHAHcBGwAYARsAGAUKAH40AIEBNQCCAUYAf0cAgAEAAAAAAAUKAH40AIEBNQCCAUYAf0cAgAEBAwABAQMAAQUKAIcBNACKATUAiwFGAIgBRwCJAQAAAAAABQoAhwE0AIoBNQCLAUYAiAFHAIkBAgcACAgABgIHAAgIAAYFCgCQATQAkwE1AJQBRgCRAUcAkgEAAAAAAAUKAJABNACTATUAlAFGAJEBRwCSAQIHsQMICLIDBgIHuAMICLkDBgUKAJkBNACcATUAnQFGAJoBRwCbAQAAAAAABQoAmQE0AJwBNQCdAUYAmgFHAJsBAAAAAwoAowE0AKQBNQClAQAAAAMKAKMBNACkATUApQEBAwABAQMAAQMKAKoBNACrATUArAEAAAADCgCqATQAqwE1AKwBAAADCgCxATQAsgE1ALMBAAAAAwoAsQE0ALIBNQCzAQMIAAYNkwQEFQAUAwgABg2ZBAQVABQFCgC4ATQAuwE1ALwBRgC5AUcAugEAAAAAAAUKALgBNAC7ATUAvAFGALkBRwC6AQEWAAUBFgAFAwoAwQE0AMIBNQDDAQAAAAMKAMEBNADCATUAwwEAAAMKAMgBNADJATUAygEAAAADCgDIATQAyQE1AMoBAwgABg0ABA_ZBAwDCAAGDQAED98EDAUKAM8BNADSATUA0wFGANABRwDRAQAAAAAABQoAzwE0ANIBNQDTAUYA0AFHANEBAQ8ADAEPAAwFCgDYATQA2wE1ANwBRgDZAUcA2gEAAAAAAAUKANgBNADbATUA3AFGANkBRwDaAQIHAA0QAAsCBwANEAALBQoA4QE0AOQBNQDlAUYA4gFHAOMBAAAAAAAFCgDhATQA5AE1AOUBRgDiAUcA4wEBBwANAQcADQUKAOoBNADtATUA7gFGAOsBRwDsAQAAAAAABQoA6gE0AO0BNQDuAUYA6wFHAOwBAAAABQoA9AE0APcBNQD4AUYA9QFHAPYBAAAAAAAFCgD0ATQA9wE1APgBRgD1AUcA9gEAAAAFCgD-ATQAgQI1AIICRgD_AUcAgAIAAAAAAAUKAP4BNACBAjUAggJGAP8BRwCAAgAAAAMKAIgCNACJAjUAigIAAAADCgCIAjQAiQI1AIoCAAAABQoAkAI0AJMCNQCUAkYAkQJHAJICAAAAAAAFCgCQAjQAkwI1AJQCRgCRAkcAkgIAAAAFCgCaAjQAnQI1AJ4CRgCbAkcAnAIAAAAAAAUKAJoCNACdAjUAngJGAJsCRwCcAiICASN8ASR_ASWAAQEmgQEBKIMBASmFASYqhgEnK4gBASyKASYtiwEoMIwBATGNAQEyjgEmNpEBKTeSAS04kwEkOZQBJDqVASQ7lgEkPJcBJD2ZASQ-mwEmP5wBLkCeASRBoAEmQqEBL0OiASREowEkRaQBJkinATBJqAE2SqkBAkuqAQJMqwECTawBAk6tAQJPrwECULEBJlGyATdStAECU7YBJlS3AThVuAECVrkBAle6ASZYvQE5Wb4BP1q_AQNbwAEDXMEBA13CAQNewwEDX8UBA2DHASZhyAFAYssBA2PNASZkzgFBZdABA2bRAQNn0gEmaNUBQmnWAUhq1wEGa9gBBmzZAQZt2gEGbtsBBm_dAQZw3wEmceABSXLiAQZz5AEmdOUBSnXmAQZ25wEGd-gBJnjrAUt57AFReu0BBHvuAQR87wEEffABBH7xAQR_8wEEgAH1ASaBAfYBUoIB-gEEgwH8ASaEAf0BU4UBgAIEhgGBAgSHAYICJogBhQJUiQGGAlqKAYgCGYsBiQIZjAGMAhmNAY0CGY4BjgIZjwGQAhmQAZICJpEBkwJbkgGVAhmTAZcCJpQBmAJclQGZAhmWAZoCGZcBmwImmAGeAl2ZAZ8CYZoBoAIYmwGhAhicAaICGJ0BowIYngGkAhifAaYCGKABqAImoQGpAmKiAasCGKMBrQImpAGuAmOlAa8CGKYBsAIYpwGxAiaoAbQCZKkBtQJqqgG3AhurAbgCG6wBuwIbrQG8AhuuAb0CG68BvwIbsAHBAiaxAcICa7IBxAIbswHGAia0AccCbLUByAIbtgHJAhu3AcoCJrgBzQJtuQHOAnG6Ac8CGrsB0AIavAHRAhq9AdICGr4B0wIavwHVAhrAAdcCJsEB2AJywgHaAhrDAdwCJsQB3QJzxQHeAhrGAd8CGscB4AImyAHjAnTJAeQCesoB5QIeywHmAh7MAecCHs0B6AIezgHpAh7PAesCHtAB7QIm0QHuAnvSAfACHtMB8gIm1AHzAnzVAfQCHtYB9QIe1wH2AibYAfkCfdkB-gKDAdoB-wII2wH8AgjcAf0CCN0B_gII3gH_AgjfAYEDCOABgwMm4QGEA4QB4gGGAwjjAYgDJuQBiQOFAeUBigMI5gGLAwjnAYwDJugBjwOGAekBkAOMAeoBkQMH6wGSAwfsAZMDB-0BlAMH7gGVAwfvAZcDB_ABmQMm8QGaA40B8gGcAwfzAZ4DJvQBnwOOAfUBoAMH9gGhAwf3AaIDJvgBpQOPAfkBpgOVAfoBpwMJ-wGoAwn8AakDCf0BqgMJ_gGrAwn_Aa0DCYACrwMmgQKwA5YBggK0AwmDArYDJoQCtwOXAYUCugMJhgK7AwmHArwDJogCvwOYAYkCwAOeAYoCwgOfAYsCwwOfAYwCxgOfAY0CxwOfAY4CyAOfAY8CygOfAZACzAMmkQLNA6ABkgLPA58BkwLRAyaUAtIDoQGVAtMDnwGWAtQDnwGXAtUDJpgC2AOiAZkC2QOmAZoC2gMjmwLbAyOcAtwDI50C3QMjngLeAyOfAuADI6AC4gMmoQLjA6cBogLlAyOjAucDJqQC6AOoAaUC6QMjpgLqAyOnAusDJqgC7gOpAakC7wOtAaoC8QMUqwLyAxSsAvUDFK0C9gMUrgL3AxSvAvkDFLAC-wMmsQL8A64BsgL-AxSzAoAEJrQCgQSvAbUCggQUtgKDBBS3AoQEJrgChwSwAbkCiAS0AboCiQQFuwKKBAW8AosEBb0CjAQFvgKNBAW_Ao8EBcACkQQmwQKSBLUBwgKVBAXDApcEJsQCmAS2AcUCmgQFxgKbBAXHApwEJsgCnwS3AckCoAS9AcoCoQQWywKiBBbMAqMEFs0CpAQWzgKlBBbPAqcEFtACqQQm0QKqBL4B0gKsBBbTAq4EJtQCrwS_AdUCsAQW1gKxBBbXArIEJtgCtQTAAdkCtgTEAdoCuAQM2wK5BAzcArsEDN0CvAQM3gK9BAzfAr8EDOACwQQm4QLCBMUB4gLEBAzjAsYEJuQCxwTGAeUCyAQM5gLJBAznAsoEJugCzQTHAekCzgTLAeoCzwQL6wLQBAvsAtEEC-0C0gQL7gLTBAvvAtUEC_AC1wQm8QLYBMwB8gLbBAvzAt0EJvQC3gTNAfUC4AQL9gLhBAv3AuIEJvgC5QTOAfkC5gTUAfoC5wQN-wLoBA38AukEDf0C6gQN_gLrBA3_Au0EDYAD7wQmgQPwBNUBggPyBA2DA_QEJoQD9QTWAYUD9gQNhgP3BA2HA_gEJogD-wTXAYkD_ATdAYoD_QQOiwP-BA6MA_8EDo0DgAUOjgOBBQ6PA4MFDpADhQUmkQOGBd4BkgOIBQ6TA4oFJpQDiwXfAZUDjAUOlgONBQ6XA44FJpgDkQXgAZkDkgXmAZoDkwUPmwOUBQ-cA5UFD50DlgUPngOXBQ-fA5kFD6ADmwUmoQOcBecBogOeBQ-jA6AFJqQDoQXoAaUDogUPpgOjBQ-nA6QFJqgDpwXpAakDqAXvAaoDqgXwAasDqwXwAawDrgXwAa0DrwXwAa4DsAXwAa8DsgXwAbADtAUmsQO1BfEBsgO3BfABswO5BSa0A7oF8gG1A7sF8AG2A7wF8AG3A70FJrgDwAXzAbkDwQX5AboDwwX6AbsDxAX6AbwDxwX6Ab0DyAX6Ab4DyQX6Ab8DywX6AcADzQUmwQPOBfsBwgPQBfoBwwPSBSbEA9MF_AHFA9QF-gHGA9UF-gHHA9YFJsgD2QX9AckD2gWDAsoD3AWEAssD3QWEAswD4AWEAs0D4QWEAs4D4gWEAs8D5AWEAtAD5gUm0QPnBYUC0gPpBYQC0wPrBSbUA-wFhgLVA-0FhALWA-4FhALXA-8FJtgD8gWHAtkD8wWLAtoD9QWMAtsD9gWMAtwD-QWMAt0D-gWMAt4D-wWMAt8D_QWMAuAD_wUm4QOABo0C4gOCBowC4wOEBibkA4UGjgLlA4YGjALmA4cGjALnA4gGJugDiwaPAukDjAaVAuoDjgaWAusDjwaWAuwDkgaWAu0DkwaWAu4DlAaWAu8DlgaWAvADmAYm8QOZBpcC8gObBpYC8wOdBib0A54GmAL1A58GlgL2A6AGlgL3A6EGJvgDpAaZAvkDpQafAg"
};
async function ce(e) {
	let { Buffer: t } = await import("node:buffer"), n = t.from(e, "base64");
	return new WebAssembly.Module(n);
}
se.compilerWasm = {
	getRuntime: async () => await import("./query_compiler_fast_bg.sqlite-B9G-35UH.js"),
	getQueryCompilerWasmModule: async () => {
		let { wasm: e } = await import("./query_compiler_fast_bg.sqlite.wasm-base64-HZm-X-rw.js");
		return await ce(e);
	},
	importName: "./query_compiler_fast_bg.js"
};
function le() {
	return oe.getPrismaClient(se);
}
// generated/prisma/client.ts
oe.Extensions.getExtensionContext, oe.NullTypes.DbNull, oe.NullTypes.JsonNull, oe.NullTypes.AnyNull, oe.makeStrictEnum({ Serializable: "Serializable" }), oe.Extensions.defineExtension, globalThis.__dirname = y.dirname(ee(import.meta.url));
var ue = le();
// electron/database/examination.handlers.ts
function de(e) {
	if (e !== void 0) return e === null || e === "" ? null : e instanceof Date ? e : new Date(e);
}
function M(e, t) {
	e.handle("examinations:getByCustomer", async (e, n) => t.eyeExamination.findMany({
		where: { customerId: n },
		orderBy: [{ examinationDate: "desc" }, { createdAt: "desc" }]
	})), e.handle("examinations:getById", async (e, n) => t.eyeExamination.findUnique({ where: { id: n } })), e.handle("examinations:create", async (e, n) => {
		let { examinationDate: r, followUpDate: i, ...a } = n;
		return t.eyeExamination.create({ data: {
			...a,
			examinationDate: de(r) ?? /* @__PURE__ */ new Date(),
			followUpDate: de(i) ?? null
		} });
	}), e.handle("examinations:update", async (e, n) => {
		let { id: r, examinationDate: i, followUpDate: a, ...o } = n;
		return t.eyeExamination.update({
			where: { id: r },
			data: {
				...o,
				...i !== void 0 && { examinationDate: de(i) ?? /* @__PURE__ */ new Date() },
				...a !== void 0 && { followUpDate: de(a) }
			}
		});
	});
}
// electron/database/prescription.handlers.ts
function fe(e) {
	if (e !== void 0) return e === null || e === "" ? null : e instanceof Date ? e : new Date(e);
}
function pe(e, t) {
	e.handle("prescriptions:getByCustomer", async (e, n) => t.prescription.findMany({
		where: { customerId: n },
		orderBy: [{ prescriptionDate: "desc" }, { createdAt: "desc" }],
		include: { examination: !0 }
	})), e.handle("prescriptions:getById", async (e, n) => t.prescription.findUnique({
		where: { id: n },
		include: {
			examination: !0,
			customer: !0
		}
	})), e.handle("prescriptions:create", async (e, n) => {
		let { prescriptionDate: r, expiryDate: i, ...a } = n;
		return t.prescription.create({ data: {
			...a,
			prescriptionDate: fe(r) ?? /* @__PURE__ */ new Date(),
			expiryDate: fe(i) ?? null
		} });
	}), e.handle("prescriptions:update", async (e, n) => {
		let { id: r, prescriptionDate: i, expiryDate: a, ...o } = n;
		return t.prescription.update({
			where: { id: r },
			data: {
				...o,
				...i !== void 0 && { prescriptionDate: fe(i) ?? /* @__PURE__ */ new Date() },
				...a !== void 0 && { expiryDate: fe(a) }
			}
		});
	}), e.handle("prescriptions:delete", async (e, n) => t.prescription.delete({ where: { id: n } }));
}
// electron/database/order.handlers.ts
var me = [
	"Pending",
	"In Progress",
	"Ready",
	"Delivered",
	"Cancelled"
], he = [
	"Cash",
	"UPI",
	"Card",
	"Bank Transfer",
	"Other",
	"Not specified"
];
function N(e) {
	return Math.round((e + 2 ** -52) * 100) / 100;
}
function P(e) {
	if (e === void 0) return;
	if (e === null || e === "") return null;
	let t = e instanceof Date ? e : new Date(e);
	if (Number.isNaN(t.getTime())) throw Error("Invalid date provided.");
	return t;
}
function F(e) {
	if (!me.includes(e)) throw Error("Invalid order status.");
}
function ge(e) {
	if (!he.includes(e)) throw Error("Select a valid payment method.");
}
function _e(e, t) {
	if (!Number.isFinite(e) || e < 0) throw Error(`${t} must be a valid non-negative amount.`);
}
function ve(e) {
	if (!Array.isArray(e) || e.length === 0) throw Error("An order must contain at least one item.");
	return e.map((e) => {
		if (!e.id) throw Error("Every order item must have an ID.");
		if (!Number.isInteger(e.quantity) || e.quantity < 1) throw Error("Item quantity must be at least 1.");
		_e(e.frameUnitPrice, "Frame unit price"), _e(e.lensUnitPrice, "Lens unit price");
		let t = N(e.discount ?? 0);
		_e(t, "Item discount");
		let n = N(e.quantity * e.frameUnitPrice), r = N(e.quantity * e.lensUnitPrice), i = N(n + r);
		if (t > i) throw Error("Item discount cannot exceed its gross price.");
		return {
			...e,
			prescriptionId: e.prescriptionId || null,
			frameUnitPrice: N(e.frameUnitPrice),
			lensUnitPrice: N(e.lensUnitPrice),
			frameTotal: n,
			lensTotal: r,
			discount: t,
			totalPrice: N(i - t)
		};
	});
}
function ye(e, t, n) {
	_e(t, "Order discount"), _e(n, "Tax amount");
	let r = N(e.reduce((e, t) => e + t.totalPrice, 0));
	if (t = N(t), n = N(n), t > r) throw Error("Order discount cannot exceed subtotal.");
	return {
		subtotal: r,
		discount: t,
		taxAmount: n,
		totalAmount: N(r - t + n)
	};
}
function I() {
	return {
		items: { include: { prescription: !0 } },
		payments: { orderBy: { paymentDate: "asc" } }
	};
}
function L(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) n.frameVariantId && t.set(n.frameVariantId, (t.get(n.frameVariantId) ?? 0) + n.quantity);
	return t;
}
async function be(e, t) {
	let n = await e.frameStockMovement.findMany({
		where: {
			referenceId: t,
			movementType: { in: ["ORDER_RESERVED", "ORDER_RESERVATION_RELEASED"] }
		},
		select: {
			frameVariantId: !0,
			movementType: !0,
			quantity: !0
		}
	}), r = /* @__PURE__ */ new Map();
	for (let e of n) {
		let t = r.get(e.frameVariantId) ?? 0, n = e.movementType === "ORDER_RESERVED" ? e.quantity : -e.quantity;
		r.set(e.frameVariantId, t + n);
	}
	for (let [e, t] of r) {
		if (t < 0) throw Error(`Invalid reservation history for frame variant ${e}.`);
		t === 0 && r.delete(e);
	}
	return r;
}
async function xe(e, t, n) {
	let r = L(n);
	for (let [n, i] of r) {
		let r = await e.frameVariant.findUnique({
			where: { id: n },
			include: { frame: !0 }
		});
		if (!r) throw Error("A selected frame variant no longer exists.");
		if (!r.isActive || !r.frame.isActive) throw Error(`${r.frame.brand} ${r.model} is inactive and cannot be ordered.`);
		let a = r.physicalQuantity - r.reservedQuantity;
		if (a < i) throw Error(`Insufficient stock for ${r.frame.brand} ${r.model} ${r.color} ${r.size}. Available: ${a}, requested: ${i}.`);
		await e.frameVariant.update({
			where: { id: n },
			data: { reservedQuantity: { increment: i } }
		}), await e.frameStockMovement.create({ data: {
			id: m(),
			frameVariantId: n,
			movementType: "ORDER_RESERVED",
			quantity: i,
			note: `Reserved for order ${t}`,
			referenceId: t
		} });
	}
}
async function Se(e, t, n = !1) {
	let r = await be(e, t);
	for (let [i, a] of r) {
		let r = await e.frameVariant.findUnique({
			where: { id: i },
			include: { frame: !0 }
		});
		if (!r) throw Error(`Reserved frame variant ${i} could not be found.`);
		if (r.reservedQuantity < a) throw Error(`Reserved stock is inconsistent for ${r.frame.brand} ${r.model}.`);
		if (n && r.physicalQuantity < a) throw Error(`Insufficient physical stock to deliver ${r.frame.brand} ${r.model}.`);
		await e.frameVariant.update({
			where: { id: i },
			data: {
				reservedQuantity: { decrement: a },
				...n && { physicalQuantity: { decrement: a } }
			}
		}), await e.frameStockMovement.create({ data: {
			id: m(),
			frameVariantId: i,
			movementType: "ORDER_RESERVATION_RELEASED",
			quantity: a,
			note: n ? `Reservation released on delivery of order ${t}` : `Reservation released for order ${t}`,
			referenceId: t
		} }), n && await e.frameStockMovement.create({ data: {
			id: m(),
			frameVariantId: i,
			movementType: "ORDER_DELIVERED",
			quantity: -a,
			note: `Frame stock deducted on delivery of order ${t}`,
			referenceId: t
		} });
	}
}
async function R(e, t, n) {
	let r = L(n);
	for (let [n, i] of r) {
		let r = await e.frameVariant.findUnique({
			where: { id: n },
			include: { frame: !0 }
		});
		if (!r) throw Error("A selected frame variant no longer exists.");
		if (!r.isActive || !r.frame.isActive) throw Error(`${r.frame.brand} ${r.model} is inactive and cannot be ordered.`);
		let a = r.physicalQuantity - r.reservedQuantity;
		if (a < i) throw Error(`Insufficient stock for ${r.frame.brand} ${r.model}. Available: ${a}, requested: ${i}.`);
		await e.frameVariant.update({
			where: { id: n },
			data: { physicalQuantity: { decrement: i } }
		}), await e.frameStockMovement.create({ data: {
			id: m(),
			frameVariantId: n,
			movementType: "ORDER_DELIVERED",
			quantity: -i,
			note: `Stock deducted for order ${t}`,
			referenceId: t
		} });
	}
}
function Ce(e, t) {
	e.handle("orders:getByCustomer", async (e, n) => t.spectacleOrder.findMany({
		where: { customerId: n },
		include: I(),
		orderBy: [{ orderDate: "desc" }, { createdAt: "desc" }]
	})), e.handle("orders:getAll", async () => t.spectacleOrder.findMany({
		include: {
			customer: !0,
			...I()
		},
		orderBy: [{ orderDate: "desc" }, { createdAt: "desc" }]
	})), e.handle("orders:getById", async (e, n) => t.spectacleOrder.findUnique({
		where: { id: n },
		include: {
			customer: !0,
			...I()
		}
	})), e.handle("orders:create", async (e, n) => {
		if (!n.id || !n.customerId) throw Error("Order and customer IDs are required.");
		let r = ve(n.items), i = ye(r, n.discount ?? 0, n.taxAmount ?? 0), a = N(n.advanceAmount ?? 0);
		if (_e(a, "Advance amount"), a > i.totalAmount) throw Error("Advance amount cannot exceed order total.");
		a > 0 && ge(n.advancePaymentMethod ?? "Not specified");
		let o = n.status ?? "Pending";
		F(o);
		let s = P(n.orderDate) ?? /* @__PURE__ */ new Date(), c = P(n.expectedDeliveryDate), l = P(n.advancePaymentDate) ?? /* @__PURE__ */ new Date();
		return t.$transaction(async (e) => {
			if (!await e.customer.findUnique({
				where: { id: n.customerId },
				select: { id: !0 }
			})) throw Error("Customer not found.");
			let t = [...new Set(r.map((e) => e.prescriptionId).filter((e) => !!e))];
			if (t.length > 0 && (await e.prescription.findMany({
				where: {
					id: { in: t },
					customerId: n.customerId
				},
				select: { id: !0 }
			})).length !== t.length) throw Error("One or more prescriptions do not belong to this customer.");
			o === "Pending" || o === "In Progress" || o === "Ready" ? await xe(e, n.id, r) : o === "Delivered" && await R(e, n.id, r);
			let u = await e.orderNumberSettings.findUnique({ where: { id: "default" } }), d = u?.prefix ?? "ORD", f = u?.numberDigits ?? 4, p = u?.startingNumber ?? 1, h = s.getFullYear(), g = s.getMonth() >= 3 ? h : h - 1, _ = g + 1, v = `${String(g).slice(-2)}-${String(_).slice(-2)}`, y = (await e.orderNumberSequence.upsert({
				where: { financialYear: v },
				create: {
					financialYear: v,
					nextNumber: p + 1
				},
				update: { nextNumber: { increment: 1 } }
			})).nextNumber - 1, b = `${d}/${v}/${String(y).padStart(f, "0")}`, x = await e.spectacleOrder.create({ data: {
				id: n.id,
				orderNumber: b,
				customerId: n.customerId,
				orderDate: s,
				expectedDeliveryDate: c,
				status: o,
				...i,
				advanceAmount: a,
				notes: n.notes || null,
				items: { create: r }
			} });
			return a > 0 && await e.payment.create({ data: {
				id: m(),
				orderId: x.id,
				amount: a,
				paymentMethod: n.advancePaymentMethod ?? "Not specified",
				paymentDate: l,
				transactionReference: n.advanceTransactionReference || null,
				notes: "Advance payment recorded during order creation."
			} }), e.spectacleOrder.findUniqueOrThrow({
				where: { id: x.id },
				include: I()
			});
		});
	}), e.handle("orders:update", async (e, n) => t.$transaction(async (e) => {
		let t = await e.spectacleOrder.findUnique({
			where: { id: n.id },
			include: {
				billLink: !0,
				payments: !0,
				items: !0
			}
		});
		if (!t) throw Error("Order not found.");
		n.status !== void 0 && F(n.status);
		let r = t.status, i = n.status ?? r;
		if (r === "Delivered" && (i !== "Delivered" || n.items !== void 0)) throw Error("A delivered order cannot be reopened or have its items changed.");
		if (n.items !== void 0 && i === "Delivered") throw Error("Save the order items first, then mark the order as Delivered.");
		if (console.log("Order financial history:", {
			orderId: n.id,
			billLink: t.billLink,
			paymentsCount: t.payments.length,
			hasItemsInPayload: n.items !== void 0,
			hasDiscountInPayload: n.discount !== void 0,
			hasTaxInPayload: n.taxAmount !== void 0
		}), (n.items !== void 0 || n.discount !== void 0 || n.taxAmount !== void 0) && (t.billLink !== null || t.payments.length > 0)) throw Error("This order has payment or billing history. Its items, prices and discounts cannot be changed.");
		let a = n.items === void 0 ? void 0 : ve(n.items), o = n.discount ?? t.discount, s = n.taxAmount ?? t.taxAmount, c = a === void 0 ? (() => {
			_e(o, "Order discount"), _e(s, "Tax amount");
			let e = t.subtotal;
			if (o > e) throw Error("Order discount cannot exceed subtotal.");
			return {
				subtotal: e,
				discount: o,
				taxAmount: s,
				totalAmount: N(e - o + s)
			};
		})() : ye(a, o, s);
		if (a !== void 0) {
			let n = [...new Set(a.map((e) => e.prescriptionId).filter((e) => !!e))];
			if (n.length > 0 && (await e.prescription.findMany({
				where: {
					id: { in: n },
					customerId: t.customerId
				},
				select: { id: !0 }
			})).length !== n.length) throw Error("One or more prescriptions do not belong to this customer.");
		}
		let l = r === "Pending" || r === "In Progress" || r === "Ready", u = i === "Pending" || i === "In Progress" || i === "Ready";
		if (a !== void 0) l && await Se(e, n.id), u && await xe(e, n.id, a);
		else {
			if (l && i === "Cancelled" && await Se(e, n.id), i === "Delivered" && r !== "Delivered") {
				let r = await be(e, n.id);
				if (r.size > 0) {
					let i = L(t.items);
					for (let [e, t] of i) if (r.get(e) !== t) throw Error("Frame reservation history does not match this order. Please check the stock before delivering.");
					if (r.size !== i.size) throw Error("Frame reservation history does not match this order. Please check the stock before delivering.");
					await Se(e, n.id, !0);
				} else await R(e, n.id, t.items);
			}
			r === "Cancelled" && u && await xe(e, n.id, t.items);
		}
		return e.spectacleOrder.update({
			where: { id: n.id },
			data: {
				...n.orderDate !== void 0 && { orderDate: P(n.orderDate) ?? /* @__PURE__ */ new Date() },
				...n.expectedDeliveryDate !== void 0 && { expectedDeliveryDate: P(n.expectedDeliveryDate) },
				...n.status !== void 0 && { status: n.status },
				...c,
				...n.notes !== void 0 && { notes: n.notes || null },
				...a !== void 0 && { items: {
					deleteMany: {},
					create: a
				} }
			},
			include: I()
		});
	})), e.handle("orders:addPayment", async (e, n) => {
		_e(n.amount, "Payment amount");
		let r = N(n.amount);
		if (r <= 0) throw Error("Payment amount must be greater than zero.");
		return ge(n.paymentMethod), t.$transaction(async (e) => {
			let t = await e.spectacleOrder.findUnique({
				where: { id: n.orderId },
				include: {
					payments: !0,
					billLink: !0
				}
			});
			if (!t) throw Error("Order not found.");
			if (t.status === "Cancelled") throw Error("Payments cannot be added to a cancelled order.");
			let i = N(t.payments.reduce((e, t) => e + t.amount, 0)), a = N(t.totalAmount - i);
			if (r > a) throw Error(`Payment exceeds the outstanding order balance of ₹${a.toFixed(2)}.`);
			if (a <= 0) throw Error("This order is already fully paid.");
			return await e.payment.create({ data: {
				id: n.id || m(),
				orderId: t.id,
				billId: t.billLink?.billId ?? null,
				amount: r,
				paymentMethod: n.paymentMethod,
				paymentDate: P(n.paymentDate) ?? /* @__PURE__ */ new Date(),
				transactionReference: n.transactionReference || null,
				notes: n.notes || null
			} }), e.spectacleOrder.findUniqueOrThrow({
				where: { id: t.id },
				include: I()
			});
		});
	}), e.handle("orders:updateStatus", async (e, n) => (F(n.status), t.$transaction(async (e) => {
		let t = await e.spectacleOrder.findUnique({
			where: { id: n.id },
			include: { items: !0 }
		});
		if (!t) throw Error("Order not found.");
		let r = t.status, i = n.status;
		if (r === i) return t;
		if (r === "Delivered") throw Error("A delivered order cannot be reopened or have its stock restored automatically.");
		let a = r === "Pending" || r === "In Progress" || r === "Ready", o = i === "Pending" || i === "In Progress" || i === "Ready";
		if (a && i === "Cancelled" && await Se(e, t.id), r === "Cancelled" && o && await xe(e, t.id, t.items), i === "Delivered") {
			let n = await be(e, t.id);
			if (n.size > 0) {
				let r = L(t.items);
				for (let [e, t] of r) if (n.get(e) !== t) throw Error("Frame reservation history does not match this order. Please check the stock before delivering.");
				if (n.size !== r.size) throw Error("Frame reservation history does not match this order. Please check the stock before delivering.");
				await Se(e, t.id, !0);
			} else await R(e, t.id, t.items);
		}
		return e.spectacleOrder.update({
			where: { id: t.id },
			data: { status: i }
		});
	}))), e.handle("orders:delete", async (e, n) => {
		if (!n) throw Error("Order ID is required.");
		return t.$transaction(async (e) => {
			let t = await e.spectacleOrder.findUnique({
				where: { id: n },
				include: {
					billLink: !0,
					payments: !0
				}
			});
			if (!t) throw Error("Order not found.");
			if (t.status !== "Cancelled") throw Error("Only cancelled orders can be deleted.");
			if (t.billLink || t.payments.length > 0) throw Error("This order has billing or payment history and cannot be deleted.");
			if ((await be(e, n)).size > 0) throw Error("This order still has reserved frame stock. Please resolve its inventory reservations before deleting it.");
			return e.spectacleOrder.delete({ where: { id: n } });
		});
	});
}
// electron/database/frame.handlers.ts
function z(e, t) {
	if (typeof e != "string" || !e.trim()) throw Error(`${t} is required.`);
	return e.trim();
}
function B(e) {
	return typeof e != "string" || !e.trim() ? null : e.trim();
}
function we(e, t) {
	if (!Number.isFinite(e) || e < 0) throw Error(`${t} must be a valid non-negative number.`);
}
function Te(e, t) {
	if (!Number.isInteger(e) || e < 0) throw Error(`${t} must be a non-negative whole number.`);
}
function V(e) {
	let t = String(e ?? "SD").trim().toUpperCase();
	if (![
		"SD",
		"TP",
		"SUPRA"
	].includes(t)) throw Error("Frame type must be SD, TP or Supra.");
	return t;
}
function H(e, t) {
	let n;
	if (e == null || e === "") n = /* @__PURE__ */ new Date();
	else if (e instanceof Date) n = e;
	else if (typeof e == "string" || typeof e == "number") n = new Date(e);
	else throw Error(`${t} must be a valid date.`);
	if (Number.isNaN(n.getTime())) throw Error(`${t} must be a valid date.`);
	return n;
}
function Ee(e) {
	return {
		...e,
		availableQuantity: e.physicalQuantity - e.reservedQuantity
	};
}
function De(e, t) {
	e.handle("frames:getAll", async () => (await t.frame.findMany({
		orderBy: [{ brand: "asc" }],
		include: { variants: { orderBy: [
			{ model: "asc" },
			{ color: "asc" },
			{ size: "asc" }
		] } }
	})).map((e) => ({
		...e,
		variants: e.variants.map(Ee)
	}))), e.handle("frames:getById", async (e, n) => {
		let r = await t.frame.findUnique({
			where: { id: n },
			include: { variants: { orderBy: [{ color: "asc" }, { size: "asc" }] } }
		});
		return r ? {
			...r,
			variants: r.variants.map(Ee)
		} : null;
	}), e.handle("frames:create", async (e, n) => {
		let r = z(n.brand, "Brand"), i = V(n.frameType);
		return t.frame.create({ data: {
			id: n.id || m(),
			brand: r,
			frameType: i
		} });
	}), e.handle("frames:update", async (e, n) => {
		let r = {};
		return n.brand !== void 0 && (r.brand = z(n.brand, "Brand")), n.frameType !== void 0 && (r.frameType = V(n.frameType)), n.isActive !== void 0 && (r.isActive = n.isActive), t.frame.update({
			where: { id: n.id },
			data: r
		});
	}), e.handle("frames:createVariant", async (e, n) => {
		let r = z(n.model, "Model number"), i = z(n.color, "Colour"), a = z(n.size, "Size");
		we(n.purchasePrice, "Purchase price"), we(n.sellingPrice, "Selling price");
		let o = n.reorderLevel ?? 2;
		return Te(o, "Reorder level"), t.frameVariant.create({ data: {
			id: n.id || m(),
			frameId: z(n.frameId, "Frame"),
			model: r,
			color: i,
			size: a,
			purchasePrice: n.purchasePrice,
			sellingPrice: n.sellingPrice,
			reorderLevel: o
		} }).then(Ee);
	}), e.handle("frames:updateVariant", async (e, n) => {
		let r = {};
		return n.model !== void 0 && (r.model = z(n.model, "Model number")), n.color !== void 0 && (r.color = z(n.color, "Colour")), n.size !== void 0 && (r.size = z(n.size, "Size")), n.purchasePrice !== void 0 && (we(n.purchasePrice, "Purchase price"), r.purchasePrice = n.purchasePrice), n.sellingPrice !== void 0 && (we(n.sellingPrice, "Selling price"), r.sellingPrice = n.sellingPrice), n.reorderLevel !== void 0 && (Te(n.reorderLevel, "Reorder level"), r.reorderLevel = n.reorderLevel), n.isActive !== void 0 && (r.isActive = n.isActive), Ee(await t.frameVariant.update({
			where: { id: n.id },
			data: r
		}));
	}), e.handle("frames:addOpeningStock", async (e, n) => {
		if (Te(n.quantity, "Opening stock quantity"), n.quantity <= 0) throw Error("Opening stock quantity must be greater than zero.");
		let r = n.note?.trim() || "Opening stock";
		return Ee(await t.$transaction(async (e) => {
			if (!await e.frameVariant.findUnique({ where: { id: n.frameVariantId } })) throw Error("Frame variant not found.");
			let t = await e.frameVariant.update({
				where: { id: n.frameVariantId },
				data: { physicalQuantity: { increment: n.quantity } }
			});
			return await e.frameStockMovement.create({ data: {
				id: m(),
				frameVariantId: n.frameVariantId,
				movementType: "OPENING_STOCK",
				quantity: n.quantity,
				note: r
			} }), t;
		}));
	}), e.handle("frames:adjustStock", async (e, n) => {
		if (!Number.isInteger(n.quantity) || n.quantity === 0) throw Error("Adjustment must be a non-zero whole number.");
		return Ee(await t.$transaction(async (e) => {
			let t = await e.frameVariant.findUnique({ where: { id: n.frameVariantId } });
			if (!t) throw Error("Frame variant not found.");
			let r = t.physicalQuantity + n.quantity;
			if (r < t.reservedQuantity) throw Error("Cannot reduce stock below the quantity reserved for orders.");
			if (r < 0) throw Error("Physical stock cannot become negative.");
			let i = await e.frameVariant.update({
				where: { id: n.frameVariantId },
				data: { physicalQuantity: r }
			});
			return await e.frameStockMovement.create({ data: {
				id: m(),
				frameVariantId: n.frameVariantId,
				movementType: "ADJUSTMENT",
				quantity: n.quantity,
				note: n.note?.trim() || "Manual stock adjustment"
			} }), i;
		}));
	}), e.handle("frames:getStockHistory", async (e, n) => t.frameStockMovement.findMany({
		where: { frameVariantId: n },
		orderBy: { createdAt: "desc" }
	})), e.handle("frames:getSuppliers", async (e, n = !1) => t.frameSupplier.findMany({
		where: n ? { isActive: !0 } : void 0,
		orderBy: { name: "asc" }
	})), e.handle("frames:createSupplier", async (e, n) => {
		let r = z(n.name, "Supplier name");
		return t.frameSupplier.create({ data: {
			id: n.id || m(),
			name: r,
			contactPerson: B(n.contactPerson),
			phone: B(n.phone),
			email: B(n.email),
			address: B(n.address),
			gstin: B(n.gstin),
			notes: B(n.notes)
		} });
	}), e.handle("frames:updateSupplier", async (e, n) => {
		let r = {};
		return n.name !== void 0 && (r.name = z(n.name, "Supplier name")), n.contactPerson !== void 0 && (r.contactPerson = B(n.contactPerson)), n.phone !== void 0 && (r.phone = B(n.phone)), n.email !== void 0 && (r.email = B(n.email)), n.address !== void 0 && (r.address = B(n.address)), n.gstin !== void 0 && (r.gstin = B(n.gstin)), n.notes !== void 0 && (r.notes = B(n.notes)), n.isActive !== void 0 && (r.isActive = n.isActive), t.frameSupplier.update({
			where: { id: n.id },
			data: r
		});
	}), e.handle("frames:createPurchase", async (e, n) => {
		let r = z(n.frameId, "Frame"), i = z(n.frameVariantId, "Frame variant"), a = z(n.supplierId, "Supplier");
		if (Te(n.quantity, "Purchase quantity"), n.quantity <= 0) throw Error("Purchase quantity must be greater than zero.");
		let o = n.unitCost ?? 0;
		we(o, "Unit cost");
		let s = n.quantity * o;
		we(s, "Total purchase cost");
		let c = H(n.purchaseDate, "Purchase date"), l = B(n.invoiceNumber), u = B(n.notes), d = B(n.purchaseNumber) || `FP-${Date.now()}-${m().slice(0, 6).toUpperCase()}`;
		return t.$transaction(async (e) => {
			let t = await e.frameVariant.findUnique({
				where: { id: i },
				include: { frame: !0 }
			});
			if (!t) throw Error("Frame variant not found.");
			if (t.frameId !== r) throw Error("The selected frame variant does not belong to this frame.");
			let f = await e.frameSupplier.findUnique({ where: { id: a } });
			if (!f) throw Error("Supplier not found.");
			if (!f.isActive) throw Error("This supplier is inactive.");
			let p = await e.framePurchase.create({
				data: {
					id: n.id || m(),
					purchaseNumber: d,
					frameId: r,
					frameVariantId: i,
					supplierId: a,
					purchaseDate: c,
					invoiceNumber: l,
					quantity: n.quantity,
					unitCost: o,
					totalCost: s,
					notes: u
				},
				include: {
					frame: !0,
					frameVariant: !0,
					supplier: !0
				}
			});
			return await e.frameVariant.update({
				where: { id: i },
				data: {
					physicalQuantity: { increment: n.quantity },
					purchasePrice: o
				}
			}), await e.frameStockMovement.create({ data: {
				id: m(),
				frameVariantId: i,
				movementType: "PURCHASE",
				quantity: n.quantity,
				note: `Purchase ${d}${l ? ` | Invoice ${l}` : ""}`,
				referenceId: p.id
			} }), p;
		});
	}), e.handle("frames:getPurchases", async (e, n = {}) => {
		let r = {};
		return n.frameId && (r.frameId = n.frameId), n.frameVariantId && (r.frameVariantId = n.frameVariantId), n.supplierId && (r.supplierId = n.supplierId), t.framePurchase.findMany({
			where: r,
			include: {
				frame: !0,
				frameVariant: !0,
				supplier: !0
			},
			orderBy: [{ purchaseDate: "desc" }, { createdAt: "desc" }]
		});
	}), e.handle("frames:getPurchaseById", async (e, n) => t.framePurchase.findUnique({
		where: { id: n },
		include: {
			frame: !0,
			frameVariant: !0,
			supplier: !0
		}
	})), e.handle("frames:getSalesHistory", async (e, n = {}) => {
		let r = n.frameVariantId ? { frameVariantId: n.frameVariantId } : n.frameId ? { frameVariant: { is: { frameId: n.frameId } } } : { frameVariantId: { not: null } };
		return (await t.orderItem.findMany({
			where: r,
			include: {
				order: { include: { customer: !0 } },
				frameVariant: { include: { frame: !0 } }
			},
			orderBy: { createdAt: "desc" }
		})).map((e) => ({
			id: e.id,
			orderId: e.orderId,
			orderNumber: e.order.orderNumber,
			orderDate: e.order.orderDate,
			orderStatus: e.order.status,
			customerId: e.order.customer.id,
			customerName: e.order.customer.name,
			customerPhone: e.order.customer.phone,
			frameVariantId: e.frameVariantId,
			frameBrand: e.frameBrand ?? e.frameVariant?.frame.brand ?? "",
			frameModel: e.frameModel ?? e.frameVariant?.model ?? "",
			frameType: e.frameVariant?.frame.frameType ?? "",
			color: e.frameColor ?? e.frameVariant?.color ?? "",
			size: e.frameSize ?? e.frameVariant?.size ?? "",
			quantity: e.quantity,
			sellingPrice: e.frameUnitPrice,
			totalPrice: e.frameTotal
		}));
	});
}
// electron/database/billing.utils.ts
function U(e) {
	return Math.round((e + 2 ** -52) * 100) / 100;
}
function Oe(e, t) {
	if (!Number.isFinite(e) || e < 0) throw Error(`${t} must be a valid non-negative amount.`);
}
function ke(e, t, n = 0) {
	if (Oe(t, "Additional discount"), Oe(n, "GST rate"), n > 100) throw Error("GST rate cannot exceed 100%.");
	for (let t of e) if (Oe(t.subtotal, "Order subtotal"), Oe(t.discount, "Order discount"), Oe(t.totalAmount, "Order total"), t.discount > t.subtotal) throw Error("Order discount cannot exceed order subtotal.");
	let r = U(e.reduce((e, t) => e + t.subtotal, 0)), i = U(e.reduce((e, t) => e + t.discount, 0)), a = U(r - i);
	if (t > a) throw Error("Additional discount cannot exceed the amount after order discounts.");
	let o = U(a - t), s = U(n / 100 * o), c = U(o + s);
	return {
		subtotal: r,
		orderDiscount: i,
		additionalDiscount: U(t),
		gstRate: n,
		gstAmount: s,
		totalAmount: c
	};
}
function Ae(e, t) {
	let n = U(t), r = U(Math.max(0, e - n)), i = "Unpaid";
	return n >= e && e > 0 ? i = "Paid" : n > 0 && (i = "Partially Paid"), {
		paidAmount: n,
		balanceAmount: r,
		paymentStatus: i
	};
}
// electron/database/billing.handlers.ts
function je(e) {
	if (e == null || e === "") return;
	let t = e instanceof Date ? e : new Date(e);
	if (Number.isNaN(t.getTime())) throw Error("Invalid payment date.");
	return t;
}
function Me() {
	return {
		customer: !0,
		orders: { include: { order: { include: {
			items: !0,
			payments: { orderBy: { paymentDate: "asc" } }
		} } } },
		payments: { orderBy: { paymentDate: "asc" } }
	};
}
function Ne(e) {
	return U(e.reduce((e, t) => e + t.amount, 0));
}
function Pe(e, t) {
	e.handle("billing:getByCustomer", async (e, n) => (await t.bill.findMany({
		where: { customerId: n },
		include: Me(),
		orderBy: [{ billDate: "desc" }, { createdAt: "desc" }]
	})).map((e) => {
		let t = Ne(e.payments);
		return {
			...e,
			...Ae(e.totalAmount, t)
		};
	})), e.handle("billing:getAll", async () => (await t.bill.findMany({
		include: Me(),
		orderBy: [{ billDate: "desc" }, { createdAt: "desc" }]
	})).map((e) => {
		let t = Ne(e.payments);
		return {
			...e,
			...Ae(e.totalAmount, t)
		};
	})), e.handle("billing:getById", async (e, n) => {
		let r = await t.bill.findUnique({
			where: { id: n },
			include: Me()
		});
		if (!r) return null;
		let i = Ne(r.payments);
		return {
			...r,
			...Ae(r.totalAmount, i)
		};
	}), e.handle("billing:create", async (e, n) => {
		if (!n.id || !n.customerId) throw Error("Bill and customer IDs are required.");
		if (!Array.isArray(n.orderIds) || n.orderIds.length === 0) throw Error("Select at least one order for the bill.");
		let r = [...new Set(n.orderIds)];
		if (r.length !== n.orderIds.length) throw Error("Duplicate orders are not allowed.");
		let i = U(n.additionalDiscount ?? 0);
		return Oe(i, "Additional discount"), t.$transaction(async (e) => {
			if (!await e.customer.findUnique({
				where: { id: n.customerId },
				select: { id: !0 }
			})) throw Error("Customer not found.");
			let t = await e.spectacleOrder.findMany({
				where: {
					id: { in: r },
					customerId: n.customerId
				},
				include: {
					billLink: !0,
					payments: !0
				}
			});
			if (t.length !== r.length) throw Error("One or more selected orders do not belong to this customer or do not exist.");
			if (t.some((e) => e.billLink !== null)) throw Error("One or more selected orders have already been billed.");
			if (t.some((e) => e.status === "Cancelled")) throw Error("Cancelled orders cannot be added to a bill.");
			let a = await e.invoiceSettings.findUnique({ where: { id: "default" } }), o = a?.defaultGstRate ?? 0, s = a?.billNumberPrefix?.trim() || "BILL", c = a?.billNumberFormat || "SHORT", l = ke(t.map((e) => ({
				subtotal: e.subtotal,
				discount: e.discount,
				totalAmount: e.totalAmount
			})), i, o), u = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10).replace(/-/g, ""), d = c === "DATE" ? `${s}-${u}` : s, f = await e.bill.findMany({
				where: { billNumber: { startsWith: `${d}-` } },
				select: { billNumber: !0 }
			}), p = 0;
			for (let e of f) {
				let t = e.billNumber.slice(d.length + 1);
				/^\d+$/.test(t) && (p = Math.max(p, Number(t)));
			}
			let h = `${d}-${String(p + 1).padStart(5, "0")}`, g = await e.bill.create({ data: {
				id: n.id,
				billNumber: h,
				customerId: n.customerId,
				billDate: /* @__PURE__ */ new Date(),
				...l,
				status: "Issued",
				notes: n.notes || null,
				orders: { create: t.map((e) => ({
					id: m(),
					orderId: e.id,
					orderNumberSnapshot: e.orderNumber,
					orderSubtotal: e.subtotal,
					orderDiscount: e.discount,
					orderTaxAmount: e.taxAmount,
					orderTotalAmount: e.totalAmount
				})) }
			} });
			await e.payment.updateMany({
				where: {
					orderId: { in: r },
					billId: null
				},
				data: { billId: g.id }
			});
			for (let n of t) n.advanceAmount > 0 && n.payments.length === 0 && await e.payment.create({ data: {
				id: m(),
				billId: g.id,
				orderId: n.id,
				amount: U(n.advanceAmount),
				paymentMethod: "Not specified",
				paymentDate: n.createdAt,
				notes: `Legacy advance carried forward from order ${n.orderNumber}.`
			} });
			let _ = await e.bill.findUniqueOrThrow({
				where: { id: g.id },
				include: Me()
			}), v = Ne(_.payments);
			return {
				..._,
				...Ae(_.totalAmount, v)
			};
		});
	}), e.handle("billing:addPayment", async (e, n) => {
		Oe(n.amount, "Payment amount");
		let r = U(n.amount);
		if (r <= 0) throw Error("Payment amount must be greater than zero.");
		if (!n.paymentMethod?.trim()) throw Error("Select a payment method.");
		return t.$transaction(async (e) => {
			let t = await e.bill.findUnique({
				where: { id: n.billId },
				include: {
					payments: !0,
					orders: { include: { order: { include: { payments: !0 } } } }
				}
			});
			if (!t) throw Error("Bill not found.");
			if (t.status === "Cancelled") throw Error("Payments cannot be added to a cancelled bill.");
			let i = Ne(t.payments), a = U(t.totalAmount - i);
			if (a <= 0) throw Error("This bill is already fully paid.");
			if (r > a) throw Error(`Payment exceeds the outstanding bill balance of ₹${a.toFixed(2)}.`);
			let o = null;
			if (n.orderId) {
				let e = t.orders.find((e) => e.orderId === n.orderId);
				if (!e) throw Error("The selected order is not part of this bill.");
				let i = Ne(e.order.payments), a = U(e.order.totalAmount - i);
				if (a <= 0) throw Error("This order is already fully paid.");
				if (r > a) throw Error(`Payment exceeds this order's outstanding balance of ₹${a.toFixed(2)}.`);
				o = n.orderId;
			}
			await e.payment.create({ data: {
				id: n.id || m(),
				billId: t.id,
				orderId: o,
				amount: r,
				paymentMethod: n.paymentMethod.trim(),
				paymentDate: je(n.paymentDate) ?? /* @__PURE__ */ new Date(),
				transactionReference: n.transactionReference || null,
				notes: n.notes || null
			} });
			let s = await e.bill.findUniqueOrThrow({
				where: { id: t.id },
				include: Me()
			}), c = Ne(s.payments);
			return {
				...s,
				...Ae(s.totalAmount, c)
			};
		});
	});
}
// electron/database/shop-profile.handlers.ts
var W = "shop-profile", Fe = () => S(n.getPath("userData"), "shop-profile");
async function Ie(e) {
	let t = await e.shopProfile.findUnique({ where: { id: W } });
	if (!t) return null;
	let n = null;
	if (t.logoPath) try {
		let e = await l(t.logoPath), r = {
			".png": "image/png",
			".jpg": "image/jpeg",
			".jpeg": "image/jpeg",
			".webp": "image/webp"
		}[x(t.logoPath).toLowerCase()];
		r && (n = `data:${r};base64,${e.toString("base64")}`);
	} catch (e) {
		console.error("Unable to read shop logo:", e);
	}
	return {
		...t,
		logoDataUrl: n
	};
}
function Le(e, n) {
	e.handle("shopProfile:get", async () => Ie(n)), e.handle("shopProfile:save", async (e, t) => {
		if (!t || !t.shopName?.trim()) throw Error("Shop name is required.");
		return await n.shopProfile.upsert({
			where: { id: W },
			create: {
				id: W,
				shopName: t.shopName.trim(),
				address: t.address?.trim() || null,
				mobile1: t.mobile1?.trim() || null,
				mobile2: t.mobile2?.trim() || null,
				whatsapp1: t.whatsapp1?.trim() || null,
				whatsapp2: t.whatsapp2?.trim() || null,
				email: t.email?.trim() || null,
				gstin: t.gstin?.trim() || null
			},
			update: {
				shopName: t.shopName.trim(),
				address: t.address?.trim() || null,
				mobile1: t.mobile1?.trim() || null,
				mobile2: t.mobile2?.trim() || null,
				whatsapp1: t.whatsapp1?.trim() || null,
				whatsapp2: t.whatsapp2?.trim() || null,
				email: t.email?.trim() || null,
				gstin: t.gstin?.trim() || null
			}
		}), Ie(n);
	}), e.handle("shopProfile:uploadLogo", async (e) => {
		let i = t.fromWebContents(e.sender), a = {
			title: "Select Shop Logo",
			properties: ["openFile"],
			filters: [{
				name: "Image Files",
				extensions: [
					"png",
					"jpg",
					"jpeg",
					"webp"
				]
			}]
		}, o = i ? await r.showOpenDialog(i, a) : await r.showOpenDialog(a);
		if (o.canceled || !o.filePaths.length) return { canceled: !0 };
		let l = o.filePaths[0], u = x(l).toLowerCase();
		if (![
			".png",
			".jpg",
			".jpeg",
			".webp"
		].includes(u)) throw Error("Please select a PNG, JPG, JPEG or WEBP image.");
		await c(Fe(), { recursive: !0 });
		let d = S(Fe(), `shop-logo${u}`);
		await s(l, d);
		let f = await n.shopProfile.findUnique({ where: { id: W } });
		if (f?.logoPath && f.logoPath !== d) {
			let { unlink: e } = await import("node:fs/promises");
			try {
				await e(f.logoPath);
			} catch {}
		}
		return await n.shopProfile.upsert({
			where: { id: W },
			create: {
				id: W,
				shopName: "Ganesh Optician",
				logoPath: d
			},
			update: { logoPath: d }
		}), {
			canceled: !1,
			profile: await Ie(n)
		};
	});
}
// electron/database/invoice-settings.handlers.ts
var Re = "default", ze = {
	defaultGstRate: 0,
	defaultPaymentMethod: "Cash",
	paperSize: "A4",
	showPaymentHistory: !0,
	showPrescriptionPrint: !0,
	footerText: "Thank you for your visit!",
	termsAndConditions: "",
	paymentInstructions: "",
	billNumberPrefix: "BILL",
	billNumberFormat: "SHORT"
};
function Be(e) {
	if (!e || typeof e != "object") throw Error("Invalid invoice settings.");
	if (!Number.isFinite(e.defaultGstRate) || e.defaultGstRate < 0 || e.defaultGstRate > 100) throw Error("GST rate must be between 0 and 100.");
	if (![
		"Cash",
		"UPI",
		"Card",
		"Bank Transfer"
	].includes(e.defaultPaymentMethod)) throw Error("Invalid default payment method.");
	if (!["A4", "A5"].includes(e.paperSize)) throw Error("Invalid invoice paper size.");
	if (typeof e.showPaymentHistory != "boolean") throw Error("Invalid payment history setting.");
	if (typeof e.showPrescriptionPrint != "boolean") throw Error("Invalid prescription print setting.");
	if (typeof e.footerText != "string" || typeof e.termsAndConditions != "string" || typeof e.paymentInstructions != "string") throw Error("Invalid invoice text settings.");
	if (typeof e.billNumberPrefix != "string" || !e.billNumberPrefix.trim()) throw Error("Bill number prefix is required.");
	if (!["SHORT", "DATE"].includes(e.billNumberFormat)) throw Error("Invalid bill number format.");
}
function Ve(e, t) {
	e.handle("invoiceSettings:get", async () => await t.invoiceSettings.findUnique({ where: { id: Re } }) ?? {
		id: Re,
		...ze
	}), e.handle("invoiceSettings:save", async (e, n) => (Be(n), t.invoiceSettings.upsert({
		where: { id: Re },
		create: {
			id: Re,
			...n,
			billNumberPrefix: n.billNumberPrefix.trim(),
			footerText: n.footerText.trim(),
			termsAndConditions: n.termsAndConditions.trim(),
			paymentInstructions: n.paymentInstructions.trim()
		},
		update: {
			...n,
			billNumberPrefix: n.billNumberPrefix.trim(),
			footerText: n.footerText.trim(),
			termsAndConditions: n.termsAndConditions.trim(),
			paymentInstructions: n.paymentInstructions.trim()
		}
	})));
}
// electron/database/history.handlers.ts
function He(e, t) {
	e.handle("history:getByCustomer", async (e, n) => {
		if (!n) throw Error("Customer ID is required.");
		let r = await t.customer.findUnique({
			where: { id: n },
			select: {
				id: !0,
				createdAt: !0
			}
		});
		if (!r) throw Error("Customer not found.");
		let [i, a, o, s, c] = await Promise.all([
			t.eyeExamination.findMany({
				where: { customerId: n },
				orderBy: { examinationDate: "desc" }
			}),
			t.prescription.findMany({
				where: { customerId: n },
				orderBy: { prescriptionDate: "desc" }
			}),
			t.spectacleOrder.findMany({
				where: { customerId: n },
				orderBy: { orderDate: "desc" }
			}),
			t.bill.findMany({
				where: { customerId: n },
				orderBy: { billDate: "desc" }
			}),
			t.payment.findMany({
				where: { OR: [{ bill: { is: { customerId: n } } }, { order: { is: { customerId: n } } }] },
				include: {
					bill: { select: { billNumber: !0 } },
					order: { select: { orderNumber: !0 } }
				},
				orderBy: { paymentDate: "desc" }
			})
		]);
		return [
			{
				id: `customer-${r.id}`,
				type: "CUSTOMER",
				title: "Customer Registered",
				description: "Customer profile was created.",
				date: r.createdAt
			},
			...i.map((e) => ({
				id: `examination-${e.id}`,
				type: "EXAMINATION",
				title: "Eye Examination",
				description: e.chiefComplaints || (e.examinedBy ? `Examined by ${e.examinedBy}` : "Eye examination recorded."),
				date: e.examinationDate,
				referenceId: e.id
			})),
			...a.map((e) => ({
				id: `prescription-${e.id}`,
				type: "PRESCRIPTION",
				title: "Prescription Added",
				description: e.source === "EXTERNAL" ? `External prescription${e.doctorName ? ` by ${e.doctorName}` : ""}` : "In-house prescription recorded.",
				date: e.prescriptionDate,
				referenceId: e.id
			})),
			...o.map((e) => ({
				id: `order-${e.id}`,
				type: "ORDER",
				title: `Spectacle Order ${e.orderNumber}`,
				description: `Order status: ${e.status}`,
				date: e.orderDate,
				amount: e.totalAmount,
				status: e.status,
				referenceId: e.id
			})),
			...s.map((e) => ({
				id: `bill-${e.id}`,
				type: "BILL",
				title: `Bill ${e.billNumber}`,
				description: `Bill status: ${e.status}`,
				date: e.billDate,
				amount: e.totalAmount,
				status: e.status,
				referenceId: e.id
			})),
			...c.map((e) => ({
				id: `payment-${e.id}`,
				type: "PAYMENT",
				title: "Payment Received",
				description: [
					e.paymentMethod,
					e.bill?.billNumber ? `Bill ${e.bill.billNumber}` : null,
					e.order?.orderNumber ? `Order ${e.order.orderNumber}` : null
				].filter(Boolean).join(" • "),
				date: e.paymentDate,
				amount: e.amount,
				referenceId: e.id
			}))
		].sort((e, t) => new Date(t.date).getTime() - new Date(e.date).getTime());
	});
}
// electron/database/dashboard.handlers.ts
function Ue(e) {
	let t = new Date(e);
	return t.setHours(0, 0, 0, 0), t;
}
function We(e) {
	return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
}
function Ge(e) {
	return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}`;
}
function Ke(e, t) {
	let n = Ue(t), r = new Date(n), i = e === "THIS_YEAR";
	switch (e) {
		case "TODAY":
			r.setDate(r.getDate() + 1);
			break;
		case "THIS_WEEK": {
			let e = (n.getDay() + 6) % 7;
			n.setDate(n.getDate() - e), r.setTime(n.getTime()), r.setDate(r.getDate() + 7);
			break;
		}
		case "THIS_MONTH":
			n.setDate(1), r.setFullYear(n.getFullYear(), n.getMonth() + 1, 1);
			break;
		case "THIS_YEAR": n.setMonth(0, 1), r.setFullYear(n.getFullYear() + 1, 0, 1);
	}
	return {
		start: n,
		end: r,
		useMonthlyBuckets: i
	};
}
function qe(e, t) {
	e.handle("dashboard:getData", async () => {
		let e = /* @__PURE__ */ new Date(), n = Ue(e), r = new Date(n);
		r.setDate(r.getDate() + 1);
		let i = await t.generalSettings.findUnique({
			where: { id: "default" },
			select: { dashboardDateRange: !0 }
		}), a = [
			"TODAY",
			"THIS_WEEK",
			"THIS_MONTH",
			"THIS_YEAR"
		], o = i?.dashboardDateRange, s = a.includes(o) ? o : "THIS_MONTH", c = Ke(s, e);
		await t.payment.findMany({
			select: {
				amount: !0,
				paymentDate: !0
			},
			orderBy: { paymentDate: "desc" }
		});
		let [l, u, d, f, p, m, h, g] = await Promise.all([
			t.customer.count({ where: { createdAt: {
				gte: c.start,
				lt: c.end
			} } }),
			t.eyeExamination.count({ where: { examinationDate: {
				gte: n,
				lt: r
			} } }),
			t.spectacleOrder.count({ where: { status: { notIn: ["Delivered", "Cancelled"] } } }),
			t.payment.findMany({
				where: { paymentDate: {
					gte: c.start,
					lt: c.end
				} },
				select: {
					amount: !0,
					paymentDate: !0
				}
			}),
			t.spectacleOrder.findMany({
				take: 5,
				orderBy: { orderDate: "desc" },
				include: { customer: { select: {
					name: !0,
					phone: !0
				} } }
			}),
			t.frameVariant.findMany({
				where: {
					isActive: !0,
					frame: { isActive: !0 }
				},
				include: { frame: { select: { brand: !0 } } }
			}),
			t.spectacleOrder.count(),
			t.bill.findMany({
				where: { status: { notIn: ["Draft", "Cancelled"] } },
				select: {
					totalAmount: !0,
					payments: { select: { amount: !0 } }
				}
			})
		]), _ = g.map((e) => {
			let t = e.payments.reduce((e, t) => e + t.amount, 0);
			return Math.max(0, e.totalAmount - t);
		}), v = _.reduce((e, t) => e + t, 0), y = _.filter((e) => e > 0).length, b = f.reduce((e, t) => e + t.amount, 0), x = /* @__PURE__ */ new Map(), S = new Date(c.start);
		for (; S < c.end;) {
			let e = c.useMonthlyBuckets ? Ge(S) : We(S);
			x.set(e, 0), c.useMonthlyBuckets ? S.setMonth(S.getMonth() + 1) : S.setDate(S.getDate() + 1);
		}
		for (let e of f) {
			let t = c.useMonthlyBuckets ? Ge(e.paymentDate) : We(e.paymentDate);
			x.has(t) && x.set(t, (x.get(t) ?? 0) + e.amount);
		}
		let C = Array.from(x.entries()).map(([e, t]) => {
			let n = c.useMonthlyBuckets ? /* @__PURE__ */ new Date(`${e}-01T00:00:00`) : /* @__PURE__ */ new Date(`${e}T00:00:00`);
			return {
				date: e,
				label: c.useMonthlyBuckets ? n.toLocaleDateString("en-IN", { month: "short" }) : n.toLocaleDateString("en-IN", {
					day: "2-digit",
					month: "short"
				}),
				amount: Math.round(t * 100) / 100
			};
		}), ee = m.map((e) => ({
			id: e.id,
			brand: e.frame.brand,
			model: e.model,
			color: e.color,
			size: e.size,
			availableQuantity: e.physicalQuantity - e.reservedQuantity,
			reorderLevel: e.reorderLevel
		})).filter((e) => e.availableQuantity <= e.reorderLevel).sort((e, t) => e.availableQuantity - t.availableQuantity).slice(0, 5);
		return {
			summary: {
				selectedPeriodSales: Math.round(b * 100) / 100,
				newCustomers: l,
				todayExaminations: u,
				pendingOrders: d,
				totalOrders: h,
				pendingBillBalance: Math.round(v * 100) / 100,
				pendingBillsCount: y
			},
			dashboardDateRange: s,
			salesOverview: C,
			recentOrders: p,
			lowStockFrames: ee
		};
	});
}
// electron/database/appointment.handlers.ts
var Je = [
	"Scheduled",
	"Confirmed",
	"Completed",
	"Cancelled",
	"No Show"
];
function Ye(e) {
	return e instanceof Date ? e : new Date(e);
}
function Xe(e, t) {
	if (Number.isNaN(e.getTime())) throw Error(`Invalid ${t}.`);
}
async function Ze(e, t, n, r, i) {
	let a = await e.appointment.findFirst({ where: {
		customerId: t,
		status: { notIn: [
			"Cancelled",
			"Completed",
			"No Show"
		] },
		appointmentDate: { lt: r },
		endDate: { gt: n },
		...i && { id: { not: i } }
	} });
	if (a) throw Error(`This customer already has an appointment during this time. Existing appointment: ${a.appointmentNumber}`);
}
function Qe(e, t) {
	e.handle("appointments:getAll", async () => t.appointment.findMany({
		include: { customer: !0 },
		orderBy: { appointmentDate: "asc" }
	})), e.handle("appointments:getByCustomer", async (e, n) => {
		if (!n) throw Error("Customer ID is required.");
		return t.appointment.findMany({
			where: { customerId: n },
			orderBy: { appointmentDate: "desc" }
		});
	}), e.handle("appointments:getById", async (e, n) => {
		if (!n) throw Error("Appointment ID is required.");
		return t.appointment.findUnique({
			where: { id: n },
			include: { customer: !0 }
		});
	}), e.handle("appointments:create", async (e, n) => {
		if (!n.id || !n.appointmentNumber || !n.customerId) throw Error("Required appointment details are missing.");
		if (!n.appointmentType?.trim()) throw Error("Appointment type is required.");
		let r = Ye(n.appointmentDate), i = Ye(n.endDate);
		if (Xe(r, "appointment date"), Xe(i, "appointment end time"), i <= r) throw Error("Appointment end time must be after start time.");
		if (!await t.customer.findUnique({
			where: { id: n.customerId },
			select: { id: !0 }
		})) throw Error("Customer not found.");
		let a = n.status ?? "Scheduled";
		if (!Je.includes(a)) throw Error("Invalid appointment status.");
		return await Ze(t, n.customerId, r, i), t.appointment.create({
			data: {
				id: n.id,
				appointmentNumber: n.appointmentNumber,
				customerId: n.customerId,
				appointmentDate: r,
				endDate: i,
				appointmentType: n.appointmentType.trim(),
				status: a,
				reason: n.reason?.trim() || null,
				notes: n.notes?.trim() || null
			},
			include: { customer: !0 }
		});
	}), e.handle("appointments:update", async (e, n) => {
		if (!n.id) throw Error("Appointment ID is required.");
		let r = await t.appointment.findUnique({ where: { id: n.id } });
		if (!r) throw Error("Appointment not found.");
		let i = n.appointmentDate === void 0 ? r.appointmentDate : Ye(n.appointmentDate), a = n.endDate === void 0 ? r.endDate : Ye(n.endDate);
		if (Xe(i, "appointment date"), Xe(a, "appointment end time"), a <= i) throw Error("Appointment end time must be after start time.");
		if (n.appointmentType !== void 0 && !n.appointmentType.trim()) throw Error("Appointment type is required.");
		if (n.status !== void 0 && !Je.includes(n.status)) throw Error("Invalid appointment status.");
		let o = r.customerId, s = n.status ?? r.status;
		return [
			"Cancelled",
			"Completed",
			"No Show"
		].includes(s) || await Ze(t, o, i, a, n.id), t.appointment.update({
			where: { id: n.id },
			data: {
				...n.appointmentDate !== void 0 && { appointmentDate: i },
				...n.endDate !== void 0 && { endDate: a },
				...n.appointmentType !== void 0 && { appointmentType: n.appointmentType.trim() },
				...n.status !== void 0 && { status: n.status },
				...n.reason !== void 0 && { reason: n.reason?.trim() || null },
				...n.notes !== void 0 && { notes: n.notes?.trim() || null }
			},
			include: { customer: !0 }
		});
	}), e.handle("appointments:updateStatus", async (e, n) => {
		if (!n.id) throw Error("Appointment ID is required.");
		if (!Je.includes(n.status)) throw Error("Invalid appointment status.");
		return t.appointment.update({
			where: { id: n.id },
			data: { status: n.status },
			include: { customer: !0 }
		});
	}), e.handle("appointments:delete", async (e, n) => {
		if (!n) throw Error("Appointment ID is required.");
		return t.appointment.delete({ where: { id: n } });
	});
}
// electron/database/laboratory.handlers.ts
var $e = [
	"Pending",
	"Sent to Lab",
	"In Progress",
	"Received",
	"Quality Check",
	"Completed",
	"Cancelled"
];
function et(e) {
	if (e === void 0) return;
	if (e === null || e === "") return null;
	let t = e instanceof Date ? e : new Date(e);
	if (Number.isNaN(t.getTime())) throw Error("Invalid date provided.");
	return t;
}
function tt(e) {
	if (!$e.includes(e)) throw Error("Invalid laboratory job status.");
}
function nt(e, t) {
	if (!Number.isFinite(e) || e < 0) throw Error(`${t} must be a valid non-negative amount.`);
}
function rt(e) {
	return Math.round((e + 2 ** -52) * 100) / 100;
}
function it() {
	return `LAB-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10).replace(/-/g, "")}-${m().slice(0, 8).toUpperCase()}`;
}
function at() {
	return {
		laboratory: !0,
		order: { include: { customer: !0 } },
		orderItem: !0,
		history: { orderBy: { changedAt: "desc" } }
	};
}
function ot(e, t) {
	e.handle("laboratories:getAll", async () => t.laboratory.findMany({ orderBy: { name: "asc" } })), e.handle("laboratories:getActive", async () => t.laboratory.findMany({
		where: { isActive: !0 },
		orderBy: { name: "asc" }
	})), e.handle("laboratories:create", async (e, n) => {
		if (!n.id) throw Error("Laboratory ID is required.");
		let r = n.name?.trim();
		if (!r) throw Error("Laboratory name is required.");
		return t.laboratory.create({ data: {
			id: n.id,
			name: r,
			contactPerson: n.contactPerson?.trim() || null,
			phone: n.phone?.trim() || null,
			email: n.email?.trim() || null,
			address: n.address?.trim() || null,
			notes: n.notes?.trim() || null
		} });
	}), e.handle("laboratories:update", async (e, n) => {
		if (!n.id) throw Error("Laboratory ID is required.");
		if (n.name !== void 0 && !n.name.trim()) throw Error("Laboratory name is required.");
		return t.laboratory.update({
			where: { id: n.id },
			data: {
				...n.name !== void 0 && { name: n.name.trim() },
				...n.contactPerson !== void 0 && { contactPerson: n.contactPerson?.trim() || null },
				...n.phone !== void 0 && { phone: n.phone?.trim() || null },
				...n.email !== void 0 && { email: n.email?.trim() || null },
				...n.address !== void 0 && { address: n.address?.trim() || null },
				...n.notes !== void 0 && { notes: n.notes?.trim() || null }
			}
		});
	}), e.handle("laboratories:updateStatus", async (e, n) => {
		if (!n.id) throw Error("Laboratory ID is required.");
		return t.laboratory.update({
			where: { id: n.id },
			data: { isActive: n.isActive }
		});
	}), e.handle("laboratoryJobs:getAll", async () => t.laboratoryJob.findMany({
		include: { ...at() },
		orderBy: [{ createdAt: "desc" }]
	})), e.handle("laboratoryJobs:getByOrder", async (e, n) => {
		if (!n) throw Error("Order ID is required.");
		return t.laboratoryJob.findMany({
			where: { orderId: n },
			include: at(),
			orderBy: { createdAt: "desc" }
		});
	}), e.handle("laboratoryJobs:getById", async (e, n) => {
		if (!n) throw Error("Laboratory job ID is required.");
		return t.laboratoryJob.findUnique({
			where: { id: n },
			include: at()
		});
	}), e.handle("laboratoryJobs:create", async (e, n) => {
		if (!n.id || !n.orderId || !n.laboratoryId) throw Error("Required laboratory job details are missing.");
		let r = n.status ?? "Pending";
		tt(r);
		let i = rt(n.labCharges ?? 0);
		nt(i, "Laboratory charges");
		let a = et(n.sentDate), o = et(n.expectedReturnDate);
		if (a && o && o < a) throw Error("Expected return date cannot be before the sent date.");
		return t.$transaction(async (e) => {
			let t = await e.spectacleOrder.findUnique({
				where: { id: n.orderId },
				select: {
					id: !0,
					status: !0
				}
			});
			if (!t) throw Error("Spectacle order not found.");
			if (t.status !== "Pending") throw Error("Laboratory jobs can only be created for Pending orders.");
			let s = await e.laboratory.findUnique({
				where: { id: n.laboratoryId },
				select: {
					id: !0,
					isActive: !0
				}
			});
			if (!s) throw Error("Laboratory not found.");
			if (!s.isActive) throw Error("This laboratory is inactive.");
			if (n.orderItemId && !await e.orderItem.findFirst({
				where: {
					id: n.orderItemId,
					orderId: n.orderId
				},
				select: { id: !0 }
			})) throw Error("Selected order item does not belong to this order.");
			let c = await e.laboratoryJob.create({ data: {
				id: n.id,
				jobNumber: it(),
				orderId: n.orderId,
				orderItemId: n.orderItemId || null,
				laboratoryId: n.laboratoryId,
				sentDate: a,
				expectedReturnDate: o,
				status: r,
				labCharges: i,
				notes: n.notes?.trim() || null
			} });
			return await e.laboratoryJobHistory.create({ data: {
				id: m(),
				laboratoryJobId: c.id,
				previousStatus: null,
				newStatus: r,
				remarks: "Laboratory job created."
			} }), e.laboratoryJob.findUniqueOrThrow({
				where: { id: c.id },
				include: at()
			});
		});
	}), e.handle("laboratoryJobs:update", async (e, n) => {
		if (!n.id) throw Error("Laboratory job ID is required.");
		let r = await t.laboratoryJob.findUnique({ where: { id: n.id } });
		if (!r) throw Error("Laboratory job not found.");
		let i = n.orderId ?? r.orderId, a = n.orderItemId === void 0 ? r.orderItemId : n.orderItemId, o = n.sentDate === void 0 ? r.sentDate : et(n.sentDate), s = n.expectedReturnDate === void 0 ? r.expectedReturnDate : et(n.expectedReturnDate);
		if (o && s && s < o) throw Error("Expected return date cannot be before the sent date.");
		return n.status !== void 0 && tt(n.status), n.labCharges !== void 0 && nt(n.labCharges, "Laboratory charges"), t.$transaction(async (e) => {
			if ((n.orderId !== void 0 || n.orderItemId !== void 0) && a && !await e.orderItem.findFirst({
				where: {
					id: a,
					orderId: i
				},
				select: { id: !0 }
			})) throw Error("Selected order item does not belong to this order.");
			if (n.laboratoryId !== void 0) {
				let t = await e.laboratory.findUnique({
					where: { id: n.laboratoryId },
					select: {
						id: !0,
						isActive: !0
					}
				});
				if (!t) throw Error("Laboratory not found.");
				if (!t.isActive) throw Error("This laboratory is inactive.");
			}
			let t = await e.laboratoryJob.update({
				where: { id: n.id },
				data: {
					...n.orderId !== void 0 && { orderId: n.orderId },
					...n.orderItemId !== void 0 && { orderItemId: n.orderItemId || null },
					...n.laboratoryId !== void 0 && { laboratoryId: n.laboratoryId },
					...n.sentDate !== void 0 && { sentDate: o },
					...n.expectedReturnDate !== void 0 && { expectedReturnDate: s },
					...n.status !== void 0 && { status: n.status },
					...n.labCharges !== void 0 && { labCharges: rt(n.labCharges) },
					...n.notes !== void 0 && { notes: n.notes?.trim() || null },
					...n.qualityCheckNotes !== void 0 && { qualityCheckNotes: n.qualityCheckNotes?.trim() || null }
				},
				include: at()
			});
			return n.status !== void 0 && n.status !== r.status && await e.laboratoryJobHistory.create({ data: {
				id: m(),
				laboratoryJobId: r.id,
				previousStatus: r.status,
				newStatus: n.status,
				remarks: "Status changed while updating job details."
			} }), e.laboratoryJob.findUniqueOrThrow({
				where: { id: t.id },
				include: at()
			});
		});
	}), e.handle("laboratoryJobs:updateStatus", async (e, n) => {
		if (!n.id) throw Error("Laboratory job ID is required.");
		return tt(n.status), t.$transaction(async (e) => {
			let t = await e.laboratoryJob.findUnique({ where: { id: n.id } });
			if (!t) throw Error("Laboratory job not found.");
			if (t.status === n.status) return e.laboratoryJob.findUniqueOrThrow({
				where: { id: n.id },
				include: at()
			});
			let r = /* @__PURE__ */ new Date();
			if (await e.laboratoryJob.update({
				where: { id: n.id },
				data: {
					status: n.status,
					...n.status === "Sent to Lab" && !t.sentDate && { sentDate: r },
					...n.status === "Received" && { receivedDate: r }
				}
			}), n.status === "Sent to Lab" && await e.spectacleOrder.updateMany({
				where: {
					id: t.orderId,
					status: { notIn: ["Cancelled", "Delivered"] }
				},
				data: { status: "In Progress" }
			}), n.status === "Completed") {
				let n = await e.laboratoryJob.findMany({
					where: {
						orderId: t.orderId,
						status: { not: "Cancelled" }
					},
					select: { status: !0 }
				});
				n.length > 0 && n.every((e) => e.status === "Completed") && await e.spectacleOrder.updateMany({
					where: {
						id: t.orderId,
						status: { notIn: ["Cancelled", "Delivered"] }
					},
					data: { status: "Ready" }
				});
			}
			return await e.laboratoryJobHistory.create({ data: {
				id: m(),
				laboratoryJobId: n.id,
				previousStatus: t.status,
				newStatus: n.status,
				remarks: n.remarks?.trim() || null
			} }), e.laboratoryJob.findUniqueOrThrow({
				where: { id: n.id },
				include: at()
			});
		});
	}), e.handle("laboratoryJobs:delete", async (e, n) => {
		if (!n) throw Error("Laboratory job ID is required.");
		return t.laboratoryJob.delete({ where: { id: n } });
	});
}
// electron/database/lens-purchase.handlers.ts
var st = [
	"Not Ordered",
	"Ordered",
	"Received",
	"Sent to Lab",
	"Completed",
	"Cancelled"
], ct = [
	"Draft",
	"Received",
	"Cancelled"
], lt = [
	"Cash",
	"UPI",
	"Card",
	"Bank Transfer",
	"Other"
];
function ut(e) {
	if (e === void 0) return;
	if (e === null || e === "") return null;
	let t = e instanceof Date ? e : new Date(e);
	if (Number.isNaN(t.getTime())) throw Error("Invalid date provided.");
	return t;
}
function dt(e, t) {
	if (!Number.isFinite(e) || e < 0) throw Error(`${t} must be a valid non-negative amount.`);
}
function ft(e) {
	if (!Number.isInteger(e) || e < 1) throw Error("Quantity must be a whole number greater than zero.");
}
function pt(e) {
	return Math.round((e + 2 ** -52) * 100) / 100;
}
function mt(e) {
	if (!st.includes(e)) throw Error("Invalid lens purchase status.");
}
function ht(e) {
	if (!ct.includes(e)) throw Error("Invalid supplier bill status.");
}
function gt() {
	return `LPU-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10).replace(/-/g, "")}-${m().slice(0, 8).toUpperCase()}`;
}
function _t() {
	return `LSB-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10).replace(/-/g, "")}-${m().slice(0, 8).toUpperCase()}`;
}
function vt() {
	return {
		supplier: !0,
		order: { include: { customer: !0 } },
		orderItem: !0,
		supplierBills: { include: { bill: !0 } }
	};
}
function yt() {
	return {
		supplier: !0,
		purchases: { include: { purchase: { include: {
			order: { include: { customer: !0 } },
			orderItem: !0
		} } } },
		payments: { orderBy: { paymentDate: "desc" } }
	};
}
function bt(e, t) {
	e.handle("lensSuppliers:getAll", async () => t.lensSupplier.findMany({ orderBy: { name: "asc" } })), e.handle("lensSuppliers:getActive", async () => t.lensSupplier.findMany({
		where: { isActive: !0 },
		orderBy: { name: "asc" }
	})), e.handle("lensSuppliers:create", async (e, n) => {
		if (!n.id) throw Error("Supplier ID is required.");
		let r = n.name?.trim();
		if (!r) throw Error("Supplier name is required.");
		return t.lensSupplier.create({ data: {
			id: n.id,
			name: r,
			contactPerson: n.contactPerson?.trim() || null,
			phone: n.phone?.trim() || null,
			email: n.email?.trim() || null,
			address: n.address?.trim() || null,
			gstin: n.gstin?.trim() || null,
			notes: n.notes?.trim() || null
		} });
	}), e.handle("lensSuppliers:update", async (e, n) => {
		if (!n.id) throw Error("Supplier ID is required.");
		if (n.name !== void 0 && !n.name.trim()) throw Error("Supplier name is required.");
		return t.lensSupplier.update({
			where: { id: n.id },
			data: {
				...n.name !== void 0 && { name: n.name.trim() },
				...n.contactPerson !== void 0 && { contactPerson: n.contactPerson?.trim() || null },
				...n.phone !== void 0 && { phone: n.phone?.trim() || null },
				...n.email !== void 0 && { email: n.email?.trim() || null },
				...n.address !== void 0 && { address: n.address?.trim() || null },
				...n.gstin !== void 0 && { gstin: n.gstin?.trim() || null },
				...n.notes !== void 0 && { notes: n.notes?.trim() || null }
			}
		});
	}), e.handle("lensSuppliers:updateStatus", async (e, n) => {
		if (!n.id) throw Error("Supplier ID is required.");
		return t.lensSupplier.update({
			where: { id: n.id },
			data: { isActive: n.isActive }
		});
	}), e.handle("lensPurchases:getAll", async () => t.lensPurchase.findMany({
		include: vt(),
		orderBy: { createdAt: "desc" }
	})), e.handle("lensPurchases:getByOrder", async (e, n) => {
		if (!n) throw Error("Order ID is required.");
		return t.lensPurchase.findMany({
			where: { orderId: n },
			include: vt(),
			orderBy: { createdAt: "desc" }
		});
	}), e.handle("lensPurchases:getById", async (e, n) => {
		if (!n) throw Error("Lens purchase ID is required.");
		return t.lensPurchase.findUnique({
			where: { id: n },
			include: vt()
		});
	}), e.handle("lensPurchases:create", async (e, n) => {
		if (!n.orderId || !n.orderItemId) throw Error("Order and order item are required.");
		let r = n.quantity ?? 1, i = pt(n.unitCost ?? 0);
		ft(r), dt(i, "Lens cost");
		let a = ut(n.expectedArrivalDate);
		return t.$transaction(async (e) => {
			let t = await e.spectacleOrder.findUnique({
				where: { id: n.orderId },
				select: {
					id: !0,
					status: !0
				}
			});
			if (!t) throw Error("Spectacle order not found.");
			if (t.status === "Cancelled") throw Error("Cannot create a lens purchase for a cancelled order.");
			let o = await e.orderItem.findFirst({ where: {
				id: n.orderItemId,
				orderId: n.orderId
			} });
			if (!o) throw Error("Selected order item does not belong to this order.");
			if (n.supplierId) {
				let t = await e.lensSupplier.findUnique({
					where: { id: n.supplierId },
					select: {
						id: !0,
						isActive: !0
					}
				});
				if (!t) throw Error("Lens supplier not found.");
				if (!t.isActive) throw Error("This supplier is inactive.");
			}
			let s = await e.lensPurchase.create({ data: {
				id: n.id || m(),
				purchaseNumber: gt(),
				orderId: n.orderId,
				orderItemId: n.orderItemId,
				supplierId: n.supplierId || null,
				lensBrand: n.lensBrand?.trim() || o.lensBrand,
				lensModel: n.lensModel?.trim() || null,
				lensType: n.lensType?.trim() || o.lensType,
				lensIndex: n.lensIndex?.trim() || o.lensIndex,
				lensCoating: n.lensCoating?.trim() || o.lensCoating,
				sphRight: o.sphRight,
				cylRight: o.cylRight,
				axisRight: o.axisRight,
				addRight: o.addRight,
				sphLeft: o.sphLeft,
				cylLeft: o.cylLeft,
				axisLeft: o.axisLeft,
				addLeft: o.addLeft,
				pdDistance: o.pdDistance,
				pdNear: o.pdNear,
				quantity: r,
				unitCost: i,
				totalCost: pt(r * i),
				status: "Not Ordered",
				expectedArrivalDate: a,
				notes: n.notes?.trim() || null
			} });
			return e.lensPurchase.findUniqueOrThrow({
				where: { id: s.id },
				include: vt()
			});
		});
	}), e.handle("lensPurchases:update", async (e, n) => {
		if (!n.id) throw Error("Lens purchase ID is required.");
		let r = await t.lensPurchase.findUnique({ where: { id: n.id } });
		if (!r) throw Error("Lens purchase not found.");
		if (r.status === "Cancelled") throw Error("Cancelled purchases cannot be edited.");
		n.quantity !== void 0 && ft(n.quantity), n.unitCost !== void 0 && dt(n.unitCost, "Lens cost");
		let i = n.quantity ?? r.quantity, a = pt(n.unitCost ?? r.unitCost), o = n.expectedArrivalDate === void 0 ? r.expectedArrivalDate : ut(n.expectedArrivalDate), s = n.receivedDate === void 0 ? r.receivedDate : ut(n.receivedDate);
		return t.$transaction(async (e) => {
			if (n.supplierId) {
				let t = await e.lensSupplier.findUnique({
					where: { id: n.supplierId },
					select: {
						id: !0,
						isActive: !0
					}
				});
				if (!t) throw Error("Lens supplier not found.");
				if (!t.isActive) throw Error("This supplier is inactive.");
			}
			if ((n.quantity !== void 0 || n.unitCost !== void 0) && await e.lensSupplierBillPurchase.count({ where: { purchaseId: n.id } }) > 0) throw Error("This purchase is already included in a supplier bill. Its quantity and cost cannot be changed.");
			let t = await e.lensPurchase.update({
				where: { id: n.id },
				data: {
					...n.supplierId !== void 0 && { supplierId: n.supplierId || null },
					...n.lensBrand !== void 0 && { lensBrand: n.lensBrand?.trim() || null },
					...n.lensModel !== void 0 && { lensModel: n.lensModel?.trim() || null },
					...n.lensType !== void 0 && { lensType: n.lensType?.trim() || null },
					...n.lensIndex !== void 0 && { lensIndex: n.lensIndex?.trim() || null },
					...n.lensCoating !== void 0 && { lensCoating: n.lensCoating?.trim() || null },
					...n.quantity !== void 0 && { quantity: i },
					...n.unitCost !== void 0 && { unitCost: a },
					totalCost: pt(i * a),
					...n.expectedArrivalDate !== void 0 && { expectedArrivalDate: o },
					...n.receivedDate !== void 0 && { receivedDate: s },
					...n.notes !== void 0 && { notes: n.notes?.trim() || null }
				}
			});
			return e.lensPurchase.findUniqueOrThrow({
				where: { id: t.id },
				include: vt()
			});
		});
	}), e.handle("lensPurchases:updateStatus", async (e, n) => {
		if (!n.id) throw Error("Lens purchase ID is required.");
		return mt(n.status), t.$transaction(async (e) => {
			let t = await e.lensPurchase.findUnique({ where: { id: n.id } });
			if (!t) throw Error("Lens purchase not found.");
			if (t.status === n.status) return e.lensPurchase.findUniqueOrThrow({
				where: { id: n.id },
				include: vt()
			});
			if (t.status === "Cancelled") throw Error("Cancelled purchases cannot be changed.");
			if (t.status === "Completed") throw Error("Completed purchases cannot be changed.");
			if (n.status === "Not Ordered" && t.status !== "Not Ordered") throw Error("A purchase cannot be moved back to Not Ordered.");
			if (n.status === "Received" && t.status !== "Ordered") throw Error("Only an ordered purchase can be marked as received.");
			if (n.status === "Sent to Lab" && t.status !== "Received") throw Error("Only a received lens purchase can be sent to the laboratory.");
			if (n.status === "Completed" && t.status !== "Sent to Lab") throw Error("Only a purchase sent to the laboratory can be completed.");
			if (n.status === "Ordered" && t.status !== "Not Ordered") throw Error("Only a purchase that has not been ordered can be marked as ordered.");
			if (n.status === "Cancelled" && await e.lensSupplierBillPurchase.count({ where: { purchaseId: n.id } }) > 0) throw Error("This purchase is included in a supplier bill and cannot be cancelled.");
			return await e.lensPurchase.update({
				where: { id: n.id },
				data: {
					status: n.status,
					...n.status === "Ordered" && !t.orderDate && { orderDate: /* @__PURE__ */ new Date() },
					...n.status === "Received" && { receivedDate: /* @__PURE__ */ new Date() }
				}
			}), e.lensPurchase.findUniqueOrThrow({
				where: { id: n.id },
				include: vt()
			});
		});
	}), e.handle("lensSupplierBills:getAll", async () => (await t.lensSupplierBill.findMany({
		include: yt(),
		orderBy: { billDate: "desc" }
	})).map((e) => {
		let t = pt(e.payments.reduce((e, t) => e + t.amount, 0));
		return {
			...e,
			paidAmount: t,
			balanceAmount: pt(e.totalAmount - t)
		};
	})), e.handle("lensSupplierBills:getBySupplier", async (e, n) => {
		if (!n) throw Error("Supplier ID is required.");
		return (await t.lensSupplierBill.findMany({
			where: { supplierId: n },
			include: yt(),
			orderBy: { billDate: "desc" }
		})).map((e) => {
			let t = pt(e.payments.reduce((e, t) => e + t.amount, 0));
			return {
				...e,
				paidAmount: t,
				balanceAmount: pt(e.totalAmount - t)
			};
		});
	}), e.handle("lensSupplierBills:getById", async (e, n) => {
		if (!n) throw Error("Supplier bill ID is required.");
		let r = await t.lensSupplierBill.findUnique({
			where: { id: n },
			include: yt()
		});
		if (!r) return null;
		let i = pt(r.payments.reduce((e, t) => e + t.amount, 0));
		return {
			...r,
			paidAmount: i,
			balanceAmount: pt(r.totalAmount - i)
		};
	}), e.handle("lensSupplierBills:create", async (e, n) => {
		if (!n.supplierId || !n.invoiceNumber?.trim()) throw Error("Supplier and invoice number are required.");
		if (!Array.isArray(n.purchaseIds) || n.purchaseIds.length === 0) throw Error("Select at least one lens purchase for this bill.");
		if (new Set(n.purchaseIds).size !== n.purchaseIds.length) throw Error("Duplicate lens purchases are not allowed.");
		let r = ut(n.billDate);
		if (!r) throw Error("Supplier bill date is required.");
		let i = ut(n.dueDate), a = pt(n.taxAmount ?? 0);
		return dt(a, "Tax amount"), t.$transaction(async (e) => {
			if (!await e.lensSupplier.findUnique({ where: { id: n.supplierId } })) throw Error("Lens supplier not found.");
			let t = await e.lensPurchase.findMany({ where: { id: { in: n.purchaseIds } } });
			if (t.length !== n.purchaseIds.length) throw Error("One or more selected lens purchases were not found.");
			for (let r of t) {
				if (r.supplierId !== n.supplierId) throw Error("All purchases in a supplier bill must belong to the selected supplier.");
				if (r.status === "Cancelled") throw Error("Cancelled lens purchases cannot be added to a supplier bill.");
				if (r.status === "Not Ordered" || r.status === "Ordered") throw Error("Only received or later-stage purchases can be added to a supplier bill.");
				if (await e.lensSupplierBillPurchase.findFirst({ where: { purchaseId: r.id } })) throw Error(`Purchase ${r.purchaseNumber} is already included in another supplier bill.`);
			}
			let o = pt(t.reduce((e, t) => e + t.totalCost, 0)), s = pt(o + a), c = await e.lensSupplierBill.create({ data: {
				id: m(),
				billNumber: _t(),
				invoiceNumber: n.invoiceNumber.trim(),
				supplierId: n.supplierId,
				billDate: r,
				dueDate: i ?? null,
				subtotal: o,
				taxAmount: a,
				totalAmount: s,
				status: "Draft",
				notes: n.notes?.trim() || null,
				purchases: { create: t.map((e) => ({
					id: m(),
					purchaseId: e.id,
					quantity: e.quantity,
					unitCost: e.unitCost,
					totalCost: e.totalCost
				})) }
			} });
			return e.lensSupplierBill.findUniqueOrThrow({
				where: { id: c.id },
				include: yt()
			});
		});
	}), e.handle("lensSupplierBills:updateStatus", async (e, n) => {
		if (!n.id) throw Error("Supplier bill ID is required.");
		return ht(n.status), t.$transaction(async (e) => {
			let t = await e.lensSupplierBill.findUnique({ where: { id: n.id } });
			if (!t) throw Error("Supplier bill not found.");
			if (t.status === "Cancelled") throw Error("Cancelled supplier bills cannot be changed.");
			if (n.status === "Cancelled" && await e.lensSupplierPayment.count({ where: { billId: n.id } }) > 0) throw Error("A supplier bill with recorded payments cannot be cancelled.");
			return e.lensSupplierBill.update({
				where: { id: n.id },
				data: { status: n.status },
				include: yt()
			});
		});
	}), e.handle("lensSupplierPayments:getByBill", async (e, n) => {
		if (!n) throw Error("Supplier bill ID is required.");
		return t.lensSupplierPayment.findMany({
			where: { billId: n },
			orderBy: { paymentDate: "desc" }
		});
	}), e.handle("lensSupplierPayments:create", async (e, n) => {
		if (!n.billId) throw Error("Supplier bill ID is required.");
		if (dt(n.amount, "Payment amount"), n.amount <= 0) throw Error("Payment amount must be greater than zero.");
		if (!lt.includes(n.paymentMethod)) throw Error("Invalid payment method.");
		let r = ut(n.paymentDate);
		return t.$transaction(async (e) => {
			let t = await e.lensSupplierBill.findUnique({
				where: { id: n.billId },
				include: { payments: !0 }
			});
			if (!t) throw Error("Supplier bill not found.");
			if (t.status !== "Received") throw Error("Payments can only be recorded against received supplier bills.");
			let i = t.payments.reduce((e, t) => e + t.amount, 0), a = pt(t.totalAmount - i), o = pt(n.amount);
			if (o > a) throw Error(`Payment exceeds the outstanding balance of ₹${a.toFixed(2)}.`);
			return await e.lensSupplierPayment.create({ data: {
				id: m(),
				billId: n.billId,
				amount: o,
				paymentMethod: n.paymentMethod,
				paymentDate: r ?? /* @__PURE__ */ new Date(),
				transactionReference: n.transactionReference?.trim() || null,
				notes: n.notes?.trim() || null
			} });
		});
	}), e.handle("lensSupplierPayments:delete", async (e, n) => {
		if (!n) throw Error("Supplier payment ID is required.");
		return t.lensSupplierPayment.delete({ where: { id: n } });
	});
}
// electron/database/general-settings.handlers.ts
var xt = "default", St = {
	dateFormat: "DD/MM/YYYY",
	appointmentDurationMinutes: 30,
	lowStockThreshold: 3,
	dashboardDateRange: "THIS_MONTH"
};
function G(e) {
	if (!e || typeof e != "object") throw Error("Invalid general settings.");
	if (![
		"DD/MM/YYYY",
		"MM/DD/YYYY",
		"YYYY-MM-DD"
	].includes(e.dateFormat)) throw Error("Invalid date format.");
	if (!Number.isInteger(e.appointmentDurationMinutes) || ![
		15,
		30,
		45,
		60
	].includes(e.appointmentDurationMinutes)) throw Error("Invalid appointment duration.");
	if (!Number.isInteger(e.lowStockThreshold) || e.lowStockThreshold < 0 || e.lowStockThreshold > 999) throw Error("Low-stock threshold must be between 0 and 999.");
	if (![
		"TODAY",
		"THIS_WEEK",
		"THIS_MONTH",
		"THIS_YEAR"
	].includes(e.dashboardDateRange)) throw Error("Invalid dashboard date range.");
}
function Ct(e, t) {
	e.handle("generalSettings:get", async () => await t.generalSettings.findUnique({ where: { id: xt } }) ?? {
		id: xt,
		...St
	}), e.handle("generalSettings:save", async (e, n) => (G(n), t.generalSettings.upsert({
		where: { id: xt },
		create: {
			id: xt,
			...n
		},
		update: { ...n }
	})));
}
// electron/database/data-management.handlers.ts
function wt() {
	let e = /* @__PURE__ */ new Date();
	return [
		e.getFullYear(),
		String(e.getMonth() + 1).padStart(2, "0"),
		String(e.getDate()).padStart(2, "0"),
		"-",
		String(e.getHours()).padStart(2, "0"),
		String(e.getMinutes()).padStart(2, "0"),
		String(e.getSeconds()).padStart(2, "0")
	].join("");
}
function Tt(e, i, a, o) {
	e.handle("dataManagement:createBackup", async () => {
		let e = null;
		try {
			let t = `OptiMate-Backup-${wt()}.db`, n = await r.showSaveDialog({
				title: "Save OptiMate Database Backup",
				defaultPath: t,
				buttonLabel: "Create Backup",
				filters: [{
					name: "SQLite Database",
					extensions: ["db"]
				}]
			});
			if (n.canceled || !n.filePath) return {
				success: !1,
				cancelled: !0,
				message: "Backup cancelled."
			};
			let a = C(n.filePath);
			return a.toLowerCase() === C(i).toLowerCase() ? {
				success: !1,
				cancelled: !1,
				message: "The backup cannot overwrite the active database."
			} : (e = new T(i, {
				readonly: !0,
				fileMustExist: !0
			}), await e.backup(a), {
				success: !0,
				cancelled: !1,
				filePath: a,
				message: "Database backup created successfully."
			});
		} catch (e) {
			return console.error("Database backup failed:", e), {
				success: !1,
				cancelled: !1,
				message: e instanceof Error ? e.message : "Unable to create database backup."
			};
		} finally {
			e?.close();
		}
	}), e.handle("dataManagement:restoreBackup", async () => {
		let e = null, s = null, l = null, u = !1, d = "";
		try {
			let f = await r.showOpenDialog({
				title: "Select OptiMate Database Backup",
				properties: ["openFile"],
				filters: [{
					name: "SQLite Database",
					extensions: ["db"]
				}]
			});
			if (f.canceled || !f.filePaths[0]) return {
				success: !1,
				cancelled: !0,
				message: "Restore cancelled."
			};
			let p = C(f.filePaths[0]), m = C(i);
			if (p.toLowerCase() === m.toLowerCase()) throw Error("You cannot restore the active database file.");
			if (e = new T(p, {
				readonly: !0,
				fileMustExist: !0
			}), e.pragma("integrity_check")[0]?.integrity_check !== "ok") throw Error("The selected backup failed SQLite integrity validation.");
			if (!e.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all().some((e) => e.name.toLowerCase() === "customer")) throw Error("This file does not appear to contain an OptiMate database.");
			if (e.close(), e = null, (await r.showMessageBox({
				type: "warning",
				title: "Confirm Database Restoration",
				message: "Are you sure you want to restore this backup?",
				detail: "Your current database will be replaced. A safety backup will be created first. The application window will reload after restoration.",
				buttons: ["Restore Database", "Cancel"],
				defaultId: 1,
				cancelId: 1,
				noLink: !0
			})).response !== 0) return {
				success: !1,
				cancelled: !0,
				message: "Restore cancelled."
			};
			let h = S(n.getPath("userData"), "database-backups");
			await c(h, { recursive: !0 }), d = S(h, `OptiMate-Pre-Restore-${wt()}.db`), s = new T(m, {
				readonly: !0,
				fileMustExist: !0
			}), await s.backup(d), s.close(), s = null, await a(), u = !0, l = new T(p, {
				readonly: !0,
				fileMustExist: !0
			}), await l.backup(m), l.close(), l = null;
			let g = new T(m, {
				readonly: !0,
				fileMustExist: !0
			});
			try {
				if (g.pragma("integrity_check")[0]?.integrity_check !== "ok") throw Error("Restored database failed integrity validation.");
			} finally {
				g.close();
			}
			await o(), u = !1, console.log("OptiMate database restored and verified successfully.");
			for (let e of t.getAllWindows()) e.isDestroyed() || e.webContents.reload();
			return {
				success: !0,
				cancelled: !1,
				message: "Database restored successfully. OptiMate has reloaded.",
				safetyBackupPath: d
			};
		} catch (e) {
			if (console.error("Database restoration failed:", e), u && d) try {
				l?.close(), l = null;
				let e = new T(d, {
					readonly: !0,
					fileMustExist: !0
				});
				try {
					await e.backup(C(i));
				} finally {
					e.close();
				}
				await o(), u = !1, console.log("Original database successfully restored from safety backup.");
			} catch (e) {
				return console.error("CRITICAL: Database rollback failed:", e), {
					success: !1,
					cancelled: !1,
					message: "Restore failed and automatic rollback also failed. Your safety backup is located at: " + d,
					safetyBackupPath: d
				};
			}
			return {
				success: !1,
				cancelled: !1,
				message: e instanceof Error ? e.message : "Unable to restore database backup.",
				safetyBackupPath: d || void 0
			};
		} finally {
			e?.close(), s?.close(), l?.close();
		}
	}), e.handle("dataManagement:checkIntegrity", async () => {
		let e = null;
		try {
			e = new T(i, {
				readonly: !0,
				fileMustExist: !0
			});
			let t = e.pragma("integrity_check").map((e) => e.integrity_check), n = t.length === 1 && t[0] === "ok", r = e.pragma("foreign_key_check"), a = r.length === 0, o = e.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all(), s = o.some((e) => e.name.toLowerCase() === "customer"), c = s, l = n && a && c;
			return {
				success: l,
				checkedAt: (/* @__PURE__ */ new Date()).toISOString(),
				databaseAccessible: !0,
				integrity: {
					passed: n,
					messages: t
				},
				foreignKeys: {
					passed: a,
					errorCount: r.length,
					errors: r
				},
				tables: {
					passed: c,
					total: o.length,
					customerTableFound: s
				},
				message: l ? "Database integrity check passed. Your database is healthy." : "Database integrity check found issues. Please review the results."
			};
		} catch (e) {
			return console.error("Database integrity check failed:", e), {
				success: !1,
				checkedAt: (/* @__PURE__ */ new Date()).toISOString(),
				databaseAccessible: !1,
				message: e instanceof Error ? e.message : "Unable to check database integrity."
			};
		} finally {
			e?.close();
		}
	});
}
// electron/database/order-number-settings.handlers.ts
var Et = "default", Dt = {
	id: Et,
	prefix: "ORD",
	numberDigits: 4,
	startingNumber: 1
};
function Ot(e, t) {
	e.handle("orderNumberSettings:get", async () => await t.orderNumberSettings.findUnique({ where: { id: Et } }) ?? Dt), e.handle("orderNumberSettings:save", async (e, n) => {
		let r = typeof n?.prefix == "string" ? n.prefix.trim().toUpperCase() : "";
		if (!/^[A-Z0-9-]{1,10}$/.test(r)) throw Error("Prefix must contain 1–10 letters, numbers or hyphens.");
		if (!Number.isInteger(n.numberDigits) || n.numberDigits < 1 || n.numberDigits > 8) throw Error("Number of digits must be between 1 and 8.");
		if (!Number.isSafeInteger(n.startingNumber) || n.startingNumber < 1) throw Error("Starting number must be a positive whole number.");
		return t.orderNumberSettings.upsert({
			where: { id: Et },
			create: {
				id: Et,
				prefix: r,
				numberDigits: n.numberDigits,
				startingNumber: n.startingNumber
			},
			update: {
				prefix: r,
				numberDigits: n.numberDigits,
				startingNumber: n.startingNumber
			}
		});
	});
}
// electron/main.ts
n.setName("OptiMate");
var kt = n.isPackaged ? S(n.getPath("userData"), "production.db") : C(process.cwd(), "dev.db");
w(b(kt), { recursive: !0 });
var At = kt.replace(/\\/g, "/"), jt = _(d), K, Mt = _(h), Nt = /* @__PURE__ */ new Set(), Pt = null, Ft = i.handle.bind(i);
function It(e) {
	return Pt !== null && !Pt.isDestroyed() && e.sender === Pt.webContents;
}
function Lt(e) {
	if (!It(e)) throw Error("Unauthorized application window.");
	if (!Nt.has(e.sender.id)) throw Error("Please log in to use OptiMate.");
}
async function Rt(e) {
	let t = p(16).toString("hex");
	return `scrypt$${t}$${(await Mt(e, t, 64)).toString("hex")}`;
}
async function zt(e, t) {
	let n = t.split("$");
	if (n.length !== 3 || n[0] !== "scrypt") return !1;
	let r = n[1], i = Buffer.from(n[2], "hex");
	if (!r || i.length !== 64) return !1;
	let a = await Mt(e, r, 64);
	return g(a, i);
}
function Bt(e) {
	if (typeof e != "string" || e.length < 8) throw Error("Password must contain at least 8 characters.");
}
function Vt() {
	return p(16).toString("hex").toUpperCase().match(/.{1,4}/g).join("-");
}
function Ht(e) {
	if (typeof e != "string") throw Error("Please enter your recovery code.");
	let t = e.replace(/[\s-]/g, "").toUpperCase();
	if (!/^[A-F0-9]{32}$/.test(t)) throw Error("Invalid recovery code.");
	return t;
}
function Ut() {
	K = new ue({ adapter: new v({ url: `file:${At}` }) });
}
Ut(), Ft("auth:getStatus", async (e) => {
	if (!It(e)) throw Error("Unauthorized application window.");
	return {
		setupRequired: await K.administrator.count() === 0,
		authenticated: Nt.has(e.sender.id)
	};
}), Ft("auth:getSecurityOverview", async (e) => {
	Lt(e);
	let t = await K.administrator.findFirst();
	if (!t) throw Error("Administrator account not found.");
	return {
		username: t.username,
		authenticationEnabled: !0,
		sessionAuthenticated: Nt.has(e.sender.id),
		recoveryCodeConfigured: !!t.recoveryCodeHash,
		passwordChangedAt: t.passwordChangedAt
	};
}), Ft("auth:setup", async (e, t) => {
	if (!It(e)) throw Error("Unauthorized application window.");
	if (await K.administrator.count() > 0) throw Error("Administrator account already exists.");
	let n = typeof t?.username == "string" ? t.username.trim().toLowerCase() : "", r = t?.password;
	if (!/^[a-z0-9._-]{3,30}$/.test(n)) throw Error("Username must be 3–30 characters and contain only letters, numbers, dots, underscores or hyphens.");
	Bt(r);
	let i = await Rt(r);
	return await K.administrator.create({ data: {
		username: n,
		passwordHash: i
	} }), Nt.add(e.sender.id), { success: !0 };
}), Ft("auth:login", async (e, t) => {
	if (!It(e)) throw Error("Unauthorized application window.");
	let n = typeof t?.username == "string" ? t.username.trim().toLowerCase() : "", r = t?.password;
	if (!n || typeof r != "string") throw Error("Enter your username and password.");
	let i = await K.administrator.findUnique({ where: { username: n } });
	if (!i || !await zt(r, i.passwordHash)) throw Error("Incorrect username or password.");
	return Nt.add(e.sender.id), { success: !0 };
}), Ft("auth:logout", async (e) => {
	if (!It(e)) throw Error("Unauthorized application window.");
	return Nt.delete(e.sender.id), { success: !0 };
}), Ft("auth:changePassword", async (e, t) => {
	Lt(e);
	let n = await K.administrator.findFirst();
	if (!n) throw Error("Administrator account not found.");
	if (!await zt(t.currentPassword, n.passwordHash)) throw Error("Current password is incorrect.");
	Bt(t.newPassword);
	let r = await Rt(t.newPassword);
	return await K.administrator.update({
		where: { id: n.id },
		data: {
			passwordHash: r,
			passwordChangedAt: /* @__PURE__ */ new Date()
		}
	}), { success: !0 };
}), Ft("auth:generateRecoveryCode", async (e) => {
	Lt(e);
	let t = await K.administrator.findFirst();
	if (!t) throw Error("Administrator account not found.");
	let n = Vt(), r = await Rt(Ht(n));
	return await K.administrator.update({
		where: { id: t.id },
		data: { recoveryCodeHash: r }
	}), {
		success: !0,
		recoveryCode: n
	};
}), Ft("auth:forgotUsername", async (e, t) => {
	if (!It(e)) throw Error("Unauthorized application window.");
	let n = await K.administrator.findFirst();
	if (!n || !n.recoveryCodeHash) throw Error("Recovery code has not been configured.");
	if (!await zt(Ht(t?.recoveryCode), n.recoveryCodeHash)) throw Error("Incorrect recovery code.");
	return {
		success: !0,
		username: n.username
	};
}), Ft("auth:resetPassword", async (e, t) => {
	if (!It(e)) throw Error("Unauthorized application window.");
	let n = await K.administrator.findFirst();
	if (!n || !n.recoveryCodeHash) throw Error("Recovery code has not been configured.");
	if (!await zt(Ht(t?.recoveryCode), n.recoveryCodeHash)) throw Error("Incorrect recovery code.");
	Bt(t?.newPassword);
	let r = await Rt(t.newPassword), i = Vt(), a = await Rt(Ht(i));
	return await K.administrator.update({
		where: { id: n.id },
		data: {
			passwordHash: r,
			recoveryCodeHash: a,
			passwordChangedAt: /* @__PURE__ */ new Date()
		}
	}), Nt.delete(e.sender.id), {
		success: !0,
		recoveryCode: i
	};
}), i.handle = ((e, t) => Ft(e, async (e, ...n) => (Lt(e), t(e, ...n))));
function Wt() {
	let e = new t({
		width: 1400,
		height: 900,
		minWidth: 1e3,
		minHeight: 650,
		webPreferences: {
			preload: S(import.meta.dirname, "preload.mjs"),
			contextIsolation: !0,
			nodeIntegration: !1,
			sandbox: !1
		}
	});
	Pt = e;
	let r = e.webContents.id;
	if (e.on("closed", () => {
		Nt.delete(r), Pt === e && (Pt = null);
	}), n.isPackaged) e.loadFile(S(n.getAppPath(), "dist", "index.html"));
	else {
		let t = process.env.VITE_DEV_SERVER_URL;
		t ? e.loadURL(t) : e.loadFile(S(n.getAppPath(), "dist", "index.html"));
	}
}
i.handle("customers:getAll", async () => {
	try {
		console.log("Starting Prisma findMany...");
		let e = await K.customer.findMany({
			orderBy: { createdAt: "desc" },
			include: { registerReferences: { orderBy: { orderDate: "desc" } } }
		});
		return console.log("Prisma query successful:", e), e;
	} catch (e) {
		throw console.error("FULL PRISMA ERROR:", e), console.error("ERROR STACK:", e instanceof Error ? e.stack : e), e;
	}
}), i.handle("customers:create", async (e, t) => K.customer.create({ data: {
	id: t.id,
	name: t.name,
	phone: t.phone,
	email: t.email || null,
	dob: t.dob || null,
	gender: t.gender || null,
	address: t.address || null,
	notes: t.notes || null
} })), i.handle("customers:update", async (e, t) => K.customer.update({
	where: { id: t.id },
	data: {
		name: t.name,
		phone: t.phone,
		email: t.email || null,
		dob: t.dob || null,
		gender: t.gender || null,
		address: t.address || null,
		notes: t.notes || null
	}
})), i.handle("customers:addRegisterReference", async (e, t) => {
	try {
		let e = String(t?.customerId ?? "").trim(), n = String(t?.financialYear ?? "").trim(), r = Number(t?.serialNo), i = String(t?.orderDate ?? "").trim();
		if (!e) throw Error("Customer is required.");
		if (!/^\d{4}-\d{2}$/.test(n)) throw Error("Invalid financial year. Use a format like 2025-26.");
		let a = Number(n.slice(0, 4));
		if (Number(n.slice(5, 7)) !== (a + 1) % 100) throw Error("Invalid financial year.");
		if (!Number.isInteger(r) || r <= 0) throw Error("Register serial number must be a positive integer.");
		let o = new Date(i);
		if (Number.isNaN(o.getTime())) throw Error("Please enter a valid order date.");
		let s = o.getUTCFullYear(), c = o.getUTCMonth();
		if (!(s === a && c >= 3 || s === a + 1 && c <= 2)) throw Error("The order date does not belong to the selected financial year.");
		return {
			success: !0,
			reference: await K.customerRegisterReference.create({ data: {
				id: m(),
				customerId: e,
				financialYear: n,
				serialNo: r,
				orderDate: o
			} })
		};
	} catch (e) {
		throw e?.code === "P2002" ? Error("This serial number already exists in the selected financial year.") : e?.code === "P2003" ? Error("The selected customer could not be found.") : (console.error("customers:addRegisterReference error:", e), Error(e?.message || "Failed to save register reference."));
	}
}), i.handle("historicalRegister:selectAndPreview", async (e, t) => {
	try {
		if (!/^\d{4}-\d{2}$/.test(t)) throw Error("Please select a valid financial year.");
		let e = Number(t.slice(0, 4));
		if (Number(t.slice(5, 7)) !== (e + 1) % 100) throw Error("Invalid financial year.");
		let n = await r.showOpenDialog({
			title: "Select Historical Register Excel File",
			properties: ["openFile"],
			filters: [{
				name: "Excel Workbook",
				extensions: ["xlsx", "xls"]
			}]
		});
		if (n.canceled || n.filePaths.length === 0) return {
			cancelled: !0,
			rows: []
		};
		let i = await l(n.filePaths[0]), a = f.read(i, {
			type: "buffer",
			cellDates: !0
		}).Sheets["DAILY REGISTER"];
		if (!a) throw Error("The selected workbook does not contain a \"DAILY REGISTER\" sheet.");
		let o = f.utils.sheet_to_json(a, {
			defval: "",
			raw: !1
		}).map((e, t) => ({
			sourceRow: t + 2,
			serialNo: e["Register Serial No."] ?? e["Serial No."] ?? e["Serial Number"] ?? "",
			customerName: String(e["Customer Name"] ?? e.Name ?? "").trim(),
			phone: e["Mobile Number"] ?? e.Phone ?? "",
			orderDate: e["Original Order Date"] ?? e["Order Date"] ?? e.Date ?? ""
		})), s = await K.customer.findMany({ select: {
			id: !0,
			name: !0,
			phone: !0
		} }), c = [...new Set(o.map((e) => Number(String(e.serialNo).trim())).filter((e) => Number.isInteger(e) && e > 0))], u = c.length > 0 ? await K.customerRegisterReference.findMany({
			where: {
				financialYear: t,
				serialNo: { in: c }
			},
			select: {
				serialNo: !0,
				customerId: !0
			}
		}) : [], d = new Map(u.map((e) => [e.serialNo, e.customerId])), p = (e) => String(e ?? "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " "), m = (e) => String(e ?? "").replace(/\D/g, ""), h = o.map((e) => {
			let t = Number(String(e.serialNo).trim()), n = p(e.customerName), r = m(e.phone), i = n ? s.filter((e) => p(e.name) === n) : [], a = r ? s.filter((e) => m(e.phone) === r) : [], o = [...new Map([...i, ...a].map((e) => [e.id, e])).values()], c = o.filter((e) => p(e.name) === n && r !== "" && m(e.phone) === r), l, u = null;
			c.length === 1 ? (l = "EXISTING_MATCH", u = c[0]) : l = o.length > 0 ? "POSSIBLE_MATCH" : "NEW_CUSTOMER";
			let f = Number.isInteger(t) ? d.get(t) ?? null : null;
			return {
				...e,
				phone: String(e.phone ?? ""),
				orderDate: String(e.orderDate ?? ""),
				matchStatus: l,
				matchedCustomer: u,
				possibleMatches: o.map((e) => ({
					id: e.id,
					name: e.name,
					phone: e.phone
				})),
				duplicateReference: f !== null,
				duplicateCustomerId: f
			};
		});
		return {
			cancelled: !1,
			fileName: n.filePaths[0].split(/[\\/]/).pop(),
			financialYear: t,
			rows: h
		};
	} catch (e) {
		throw console.error("Historical register preview error:", e), Error(e instanceof Error ? e.message : "Unable to read the Excel workbook.");
	}
}), i.handle("historicalRegister:import", async (e, t) => {
	let n = String(t?.financialYear ?? "").trim(), r = t?.rows;
	if (!/^\d{4}-\d{2}$/.test(n)) throw Error("Invalid financial year.");
	let i = Number(n.slice(0, 4));
	if (Number(n.slice(5, 7)) !== (i + 1) % 100) throw Error("Invalid financial year.");
	if (!Array.isArray(r) || r.length === 0) throw Error("There are no historical entries to import.");
	if (r.length > 2e3) throw Error("A maximum of 2,000 entries can be imported at once.");
	let a = (e) => String(e ?? "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " "), o = (e) => String(e ?? "").replace(/\D/g, ""), s = (e) => {
		let t = String(e ?? "").trim(), r = t.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2}|\d{4})$/);
		if (!r) throw Error(`Invalid order date: ${t}`);
		let a = Number(r[1]), o = Number(r[2]), s = Number(r[3]);
		r[3].length === 2 && (s += s >= 50 ? 1900 : 2e3);
		let c = new Date(Date.UTC(s, a - 1, o));
		if (c.getUTCFullYear() !== s || c.getUTCMonth() !== a - 1 || c.getUTCDate() !== o) throw Error(`Invalid calendar date: ${t}`);
		if (!(s === i && a >= 4 || s === i + 1 && a <= 3)) throw Error(`Order date ${t} does not belong to ${n}.`);
		return c;
	}, c = r.map((e, t) => {
		let n = Number(String(e.serialNo ?? "").trim()), r = String(e.customerName ?? "").trim(), i = o(e.phone);
		if (!Number.isInteger(n) || n <= 0) throw Error(`Invalid serial number at Excel row ${e.sourceRow ?? t + 2}.`);
		if (!r) throw Error(`Customer name is missing at Excel row ${e.sourceRow ?? t + 2}.`);
		if (i && i.length !== 10) throw Error(`Invalid mobile number at Excel row ${e.sourceRow ?? t + 2}.`);
		return {
			sourceRow: e.sourceRow,
			serialNo: n,
			customerName: r,
			phone: i,
			orderDate: s(e.orderDate)
		};
	}), l = /* @__PURE__ */ new Set();
	for (let e of c) {
		if (l.has(e.serialNo)) throw Error(`Serial number ${e.serialNo} appears more than once in the workbook.`);
		l.add(e.serialNo);
	}
	try {
		return await K.$transaction(async (e) => {
			let t = await e.customer.findMany({ select: {
				id: !0,
				name: !0,
				phone: !0
			} }), r = await e.customerRegisterReference.findMany({
				where: {
					financialYear: n,
					serialNo: { in: c.map((e) => e.serialNo) }
				},
				select: { serialNo: !0 }
			}), i = new Set(r.map((e) => e.serialNo)), s = 0, l = 0, u = 0, d = 0, f = /* @__PURE__ */ new Map();
			for (let r of c) {
				if (i.has(r.serialNo)) {
					d++;
					continue;
				}
				let c = a(r.customerName), p = r.phone, h = t.filter((e) => {
					let t = a(e.name) === c, n = p !== "" && o(e.phone) === p;
					return t || n;
				}), g = h.filter((e) => a(e.name) === c && p !== "" && o(e.phone) === p);
				if (g.length > 1) throw Error(`Multiple exact customer matches found for ${r.customerName}. Manual review is required.`);
				if (g.length === 0 && h.length > 0) throw Error(`A possible existing customer was found for ${r.customerName}. Manual review is required before importing.`);
				let _ = p ? `${c}|${p}` : null, v = _ ? f.get(_) : void 0;
				!v && g.length === 1 && (v = g[0].id, u++), v || (v = `OPT-${m().replace(/-/g, "").slice(0, 12).toUpperCase()}`, await e.customer.create({ data: {
					id: v,
					name: r.customerName,
					phone: r.phone
				} }), s++), _ && f.set(_, v), await e.customerRegisterReference.create({ data: {
					id: m(),
					customerId: v,
					financialYear: n,
					serialNo: r.serialNo,
					orderDate: r.orderDate
				} }), l++;
			}
			return {
				success: !0,
				financialYear: n,
				totalEntries: c.length,
				createdCustomers: s,
				reusedCustomers: u,
				createdReferences: l,
				skippedReferences: d
			};
		});
	} catch (e) {
		throw console.error("Historical register import error:", e), e?.code === "P2002" ? Error("A register reference already exists. No import changes were saved.") : Error(e instanceof Error ? e.message : "Historical register import failed. No import changes were saved.");
	}
}), i.handle("customers:delete", async (e, t) => {
	if (!t) throw Error("Customer ID is required.");
	return K.$transaction(async (e) => {
		let n = await e.customer.findUnique({
			where: { id: t },
			include: { _count: { select: {
				eyeExaminations: !0,
				prescriptions: !0,
				orders: !0,
				bills: !0,
				appointments: !0,
				registerReferences: !0
			} } }
		});
		if (!n) throw Error("Customer not found.");
		let { eyeExaminations: r, prescriptions: i, orders: a, bills: o, appointments: s, registerReferences: c } = n._count, l = [];
		if (r > 0 && l.push(`${r} eye examination(s)`), i > 0 && l.push(`${i} prescription(s)`), a > 0 && l.push(`${a} order(s)`), o > 0 && l.push(`${o} bill(s)`), s > 0 && l.push(`${s} appointment(s)`), c > 0 && l.push(`${c} historical register reference(s)`), l.length > 0) throw Error(`This customer cannot be deleted because they have ${l.join(", ")}. Preserve their records or archive the customer instead.`);
		return e.customer.delete({ where: { id: t } });
	});
}), M(i, K), pe(i, K), Ce(i, K), De(i, K), Pe(i, K), Le(i, K), Ve(i, K), Ot(i, K), He(i, K), qe(i, K), Qe(i, K), ot(i, K), bt(i, K), Ct(i, K), Tt(i, kt, async () => {
	await K.$disconnect();
}, async () => {
	Ut();
}), i.handle("billing:exportPdf", async (e, n) => {
	if (!n?.html || typeof n.html != "string") throw Error("Invoice content is missing.");
	let i = (n.fileName || "Invoice").replace(/[<>:"/\\|?*\x00-\x1F]/g, "_").replace(/\.pdf$/i, ""), a = t.fromWebContents(e.sender), o = {
		title: "Save Invoice as PDF",
		defaultPath: `${i}.pdf`,
		buttonLabel: "Save PDF",
		filters: [{
			name: "PDF Files",
			extensions: ["pdf"]
		}]
	}, { canceled: s, filePath: c } = a ? await r.showSaveDialog(a, o) : await r.showSaveDialog(o);
	if (s || !c) return { canceled: !0 };
	let l = new t({
		show: !1,
		webPreferences: {
			sandbox: !0,
			contextIsolation: !0,
			nodeIntegration: !1
		}
	});
	try {
		await l.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(n.html)}`);
		let e = await l.webContents.printToPDF({
			pageSize: "A4",
			printBackground: !0,
			landscape: !1,
			margins: {
				top: .4,
				bottom: .4,
				left: .4,
				right: .4
			},
			preferCSSPageSize: !0
		});
		return await u(c, e), {
			canceled: !1,
			filePath: c
		};
	} finally {
		l.isDestroyed() || l.close();
	}
}), i.handle("billing:generateWhatsAppPdf", async (e, r) => {
	if (!r?.html || typeof r.html != "string") throw Error("Invoice content is missing.");
	let i = (r.fileName || "Invoice").replace(/[<>:"/\\|?*\x00-\x1F]/g, "_").replace(/\.pdf$/i, ""), a = S(n.getPath("temp"), `${i}-${m()}.pdf`), o = new t({
		show: !1,
		webPreferences: {
			sandbox: !0,
			contextIsolation: !0,
			nodeIntegration: !1
		}
	});
	try {
		await o.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(r.html)}`);
		let e = await o.webContents.printToPDF({
			pageSize: "A4",
			printBackground: !0,
			landscape: !1,
			preferCSSPageSize: !0,
			margins: {
				top: .4,
				bottom: .4,
				left: .4,
				right: .4
			}
		});
		return await u(a, e), {
			success: !0,
			filePath: a
		};
	} finally {
		o.isDestroyed() || o.close();
	}
}), i.handle("billing:attachWhatsAppPdf", async (e, t) => {
	if (!t || typeof t != "string") throw Error("Invoice PDF path is missing.");
	return await o(t), await jt("powershell.exe", [
		"-NoProfile",
		"-STA",
		"-ExecutionPolicy",
		"Bypass",
		"-Command",
		`
  $ErrorActionPreference = 'Stop'

  Add-Type -AssemblyName System.Windows.Forms

  # Copy the actual PDF file to the Windows clipboard.
  $files = New-Object System.Collections.Specialized.StringCollection
  [void]$files.Add('${t.replace(/'/g, "''")}')

  [System.Windows.Forms.Clipboard]::SetFileDropList($files)

  # Wait for WhatsApp Web to finish opening in Chrome.
  $wshell = New-Object -ComObject WScript.Shell

  $activated = $false

  for ($i = 0; $i -lt 30; $i++) {
    if ($wshell.AppActivate('WhatsApp')) {
      $activated = $true
      break
    }

    Start-Sleep -Milliseconds 500
  }

  if (-not $activated) {
    throw 'WhatsApp Web was not found in Google Chrome.'
  }

  # Allow the customer chat to finish loading.
  Start-Sleep -Seconds 3

  
Start-Sleep -Milliseconds 500

# Paste the invoice PDF using Windows Forms.
[System.Windows.Forms.SendKeys]::SendWait('^v')

Start-Sleep -Seconds 2
`
	]), { success: !0 };
}), i.handle("reports:exportPdf", async (e, n) => {
	if (!n?.html || typeof n.html != "string") throw Error("Report content is missing.");
	let i = (n.fileName || "OptiMate_Report").replace(/[<>:"/\\|?*\x00-\x1F]/g, "_").replace(/\.pdf$/i, ""), a = t.fromWebContents(e.sender), o = {
		title: "Save Report as PDF",
		defaultPath: `${i}.pdf`,
		buttonLabel: "Save PDF",
		filters: [{
			name: "PDF Files",
			extensions: ["pdf"]
		}]
	}, { canceled: s, filePath: c } = a ? await r.showSaveDialog(a, o) : await r.showSaveDialog(o);
	if (s || !c) return { canceled: !0 };
	let l = new t({
		show: !1,
		webPreferences: {
			sandbox: !0,
			contextIsolation: !0,
			nodeIntegration: !1
		}
	});
	try {
		await l.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(n.html)}`);
		let e = await l.webContents.printToPDF({
			pageSize: "A4",
			printBackground: !0,
			landscape: !1,
			margins: {
				top: .4,
				bottom: .4,
				left: .4,
				right: .4
			},
			preferCSSPageSize: !0
		});
		return await u(c, e), {
			canceled: !1,
			filePath: c
		};
	} finally {
		l.isDestroyed() || l.close();
	}
}), i.handle("billing:print", async (e, n, r) => {
	if (!n || typeof n != "string") throw Error("Invoice content is missing.");
	let i = r === "A5" ? "A5" : "A4", a = new t({
		show: !1,
		webPreferences: {
			sandbox: !0,
			contextIsolation: !0,
			nodeIntegration: !1
		}
	});
	try {
		return await a.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(n)}`), await new Promise((e, t) => {
			a.webContents.print({
				silent: !1,
				printBackground: !0,
				pageSize: i
			}, (n, r) => {
				n ? e({ success: !0 }) : t(Error(r || "Printing failed.")), a.isDestroyed() || a.close();
			});
		});
	} catch (e) {
		throw a.isDestroyed() || a.close(), e;
	}
}), i.handle("billing:openWhatsApp", async (e, t) => {
	if (!t?.phone || !t?.message) throw Error("Customer phone number or message is missing.");
	let n = String(t.phone).replace(/\D/g, "");
	if (n.length === 10 ? n = `91${n}` : n.length === 11 && n.startsWith("0") && (n = `91${n.slice(1)}`), n.length !== 12 || !n.startsWith("91")) throw Error("Please enter a valid 10-digit Indian mobile number.");
	let r = `https://wa.me/${n}?text=${encodeURIComponent(t.message)}`;
	return await a.openExternal(r), { success: !0 };
}), n.whenReady().then(() => {
	Wt(), n.on("activate", () => {
		t.getAllWindows().length === 0 && Wt();
	});
}), n.on("window-all-closed", () => {
	process.platform !== "darwin" && n.quit();
}), n.on("before-quit", async () => {
	await K.$disconnect();
});
export {};
