async function getHardwareSeed() {
    // 1. You usually get this 'salt' from the backend (ZkCredential.salt)
    const inputSalt = new TextEncoder().encode("MyZkppSaltFromDb"); 

    const cred = await navigator.credentials.get({
        publicKey: {
            challenge: crypto.getRandomValues(new Uint8Array(32)),
            rpId: window.location.hostname,
            
            // Ask for the PRF output
            extensions: {
                prf: {
                    eval: {
                        first: inputSalt 
                    }
                }
            },
            
            // Optional: Filter by the list of registered IDs to ensure we use the right TPM
            allowCredentials: [ /* ... list of IDs from DB ... */ ]
        }
    });

    // 2. EXTRACT THE SECRET
    const extensionResults = cred.getClientExtensionResults();
    
    if (extensionResults.prf && extensionResults.prf.results) {
        // This is your 32-byte deterministic secret!
        // It only exists in RAM. It was calculated inside the TPM/Secure Enclave.
        const hardwareSeed = new Uint8Array(extensionResults.prf.results.first);
        
        return hardwareSeed;
    }
    
    throw new Error("TPM did not return a PRF seed");
}

// Usage with your WASM:
// const seed = await getHardwareSeed();
// const proof = wasm_prover.generate_proof_from_seed(seed);