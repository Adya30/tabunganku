function e() {
    return (
        typeof window < `u` &&
        window.PublicKeyCredential !== void 0 &&
        navigator.credentials !== void 0
    );
}
async function t() {
    if (
        !e() ||
        typeof PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable !=
            `function`
    )
        return !1;
    try {
        return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
    } catch {
        return !1;
    }
}
function n(e) {
    let t = e.replace(/-/g, `+`).replace(/_/g, `/`),
        n = t.padEnd(t.length + ((4 - (t.length % 4)) % 4), `=`),
        r = atob(n),
        i = new Uint8Array(r.length);
    for (let e = 0; e < r.length; e++) i[e] = r.charCodeAt(e);
    return i.buffer;
}
function r(e) {
    let t = new Uint8Array(e),
        n = ``;
    for (let e of t) n += String.fromCharCode(e);
    return btoa(n).replace(/\+/g, `-`).replace(/\//g, `_`).replace(/=+$/, ``);
}
function i(e) {
    return (e ?? []).map((e) => ({
        id: n(e.id),
        type: e.type ?? `public-key`,
        ...(e.transports ? { transports: e.transports } : {}),
    }));
}
async function a(e) {
    let t = {
            rp: e.rp,
            user: {
                id: n(e.user.id),
                name: e.user.name,
                displayName: e.user.displayName,
            },
            challenge: n(e.challenge),
            pubKeyCredParams: e.pubKeyCredParams,
            timeout: e.timeout,
            attestation: e.attestation ?? `none`,
            authenticatorSelection: e.authenticatorSelection,
            excludeCredentials: i(e.excludeCredentials),
        },
        a = await navigator.credentials.create({ publicKey: t });
    if (!a) throw Error(`Perangkat tidak mengembalikan data sidik jari.`);
    let o = a.response,
        s = typeof o.getTransports == `function` ? o.getTransports() : [];
    return {
        id: a.id,
        rawId: r(a.rawId),
        type: a.type,
        response: {
            clientDataJSON: r(o.clientDataJSON),
            attestationObject: r(o.attestationObject),
            transports: s,
        },
    };
}
async function o(e) {
    let t = {
            rpId: e.rpId,
            challenge: n(e.challenge),
            timeout: e.timeout,
            userVerification: e.userVerification ?? `required`,
            allowCredentials: i(e.allowCredentials),
        },
        a = await navigator.credentials.get({ publicKey: t });
    if (!a) throw Error(`Perangkat tidak mengembalikan data sidik jari.`);
    let o = a.response;
    return {
        id: a.id,
        rawId: r(a.rawId),
        type: a.type,
        response: {
            clientDataJSON: r(o.clientDataJSON),
            authenticatorData: r(o.authenticatorData),
            signature: r(o.signature),
            userHandle: o.userHandle ? r(o.userHandle) : null,
        },
    };
}
function s(e) {
    if (e instanceof Error)
        switch (e.name) {
            case `NotAllowedError`:
            case `AbortError`:
                return null;
            case `SecurityError`:
                return `Sidik jari hanya bisa dipakai di koneksi aman (HTTPS atau localhost).`;
            case `InvalidStateError`:
                return `Perangkat ini sudah terdaftar. Gunakan perangkat lain atau hapus pendaftaran lama.`;
            case `NotSupportedError`:
                return `Perangkat ini tidak mendukung login sidik jari.`;
            case `ConstraintError`:
                return `Sensor sidik jari di perangkat ini tidak tersedia.`;
            default:
                if (e.message) return e.message;
        }
    return `Verifikasi sidik jari gagal. Coba lagi.`;
}
export { e as a, t as i, s as n, o as r, a as t };
