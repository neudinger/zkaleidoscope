async function registerPlatformAuthenticator(username) {
    // 1. Generate challenge
    const challenge = crypto.getRandomValues(new Uint8Array(32));

    // 2. Create Credential (Passkey)
    const cred = await navigator.credentials.create({
        publicKey: {
            challenge: challenge,
            rp: { name: "ZeroAuth App" },
            user: { 
                id: Uint8Array.from(username, c => c.charCodeAt(0)),
                name: username,
                displayName: username 
            },
            pubKeyCredParams: [{ alg: -7, type: "public-key" }], // ES256
            
            // FORCE the use of TPM / Secure Enclave
            authenticatorSelection: {
                authenticatorAttachment: "platform",
                userVerification: "required"
            },
            
            // Enable the PRF extension (asks TPM to prepare for seeding)
            extensions: {
                prf: {
                    eval: {
                        first: new Uint8Array(32) // Empty salt to init
                    }
                }
            }
        }
    });

    // 3. Send 'cred' to backend to save in 'fido_devices'
    // Backend checks: cred.getClientExtensionResults().prf.enabled
    return cred;
}