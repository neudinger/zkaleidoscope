# Zkaleidoscope

> **Reflecting truth through Zero-Knowledge—from Elliptic Curves to Post-Quantum Lattices.**

**Zkaleidoscope** is a high-performance, universal Zero-Knowledge Proof (ZKP) authentication library written in **Zig**. It provides a unified interface for proving knowledge of passwords and secrets across different cryptographic eras—from standard Elliptic Curve DLEQ to modern Post-Quantum Lattices and STARKs.

Designed for the modern web, it compiles to **WebAssembly (WASM)** for client-side proving in the browser, while offering native performance for server-side verification in any language.

---

### 🧩 Core Features

* **⚡ Chaum-Pedersen NIZK (ECC)**
* Standard implementation of **Discrete Logarithm Equality (DLEQ)** across groups.
* Proves a user knows the secret key for a public key without revealing it, or that a secret matches a commitment in a different group.
* *Based on standard ECC curves (secp256k1, etc.).*


* **🛡️ Post-Quantum Lattices**
* Statistical Non-Interactive Zero-Knowledge Proofs (SNIZK) based on lattice cryptography.
* Resistant to quantum computing attacks where traditional ECC fails.


* **🚀 STARKs (via Plonky3)**
* Integration with **Plonky3** for next-generation, scalable, transparent arguments of knowledge.
* No trusted setup required.


* **🔑 FIDO2 / WebAuthn Compatible**
* Abstracts authentication flows to integrate seamlessly with FIDO2 standards, allowing ZK proofs to act as the underlying authentication mechanism.


* **🌐 Universal Zig & WASM Architecture**
* **Write Once, Prove Anywhere:** The core logic is pure Zig.
* **Browser:** Compiles to compact WASM for fast client-side proof generation.
* **Server:** Compiles to native libraries (C-ABI) for integration with Python, Go, Rust, or Node.js verifiers.



---

### 🏗️ Architecture

Zkaleidoscope acts as the bridge between legacy auth needs and post-quantum security.

```mermaid
graph TD
    subgraph "Client Side (Browser / App)"
        User[User Password/Secret]
        WASM[Zkaleidoscope (WASM)]
        
        User -->|Input| WASM
        WASM -->|Generate| ProofECC[ECC Proof]
        WASM -->|Generate| ProofPQ[Lattice/STARK Proof]
    end

    subgraph "Transport"
        ProofECC -.->|JSON/Binary| Network
        ProofPQ -.->|JSON/Binary| Network
    end

    subgraph "Server Side (Verifier)"
        Network --> Verifier[Zkaleidoscope Native Lib]
        DB[(Public Keys / Commitments)]
        
        Verifier <-->|Fetch| DB
        Verifier -->|Result| Auth[Authenticated Session]
    end

    style WASM fill:#f9f,stroke:#333,stroke-width:2px
    style Verifier fill:#bbf,stroke:#333,stroke-width:2px

```