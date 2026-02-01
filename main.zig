const std = @import("std");
const zkal = @import("zkaleidoscope");

pub fn main() !void {
    // 1. Initialize the Zkaleidoscope Context (ECC Mode)
    var ctx = try zkal.Context.init(.{ .curve = .secp256k1 });
    defer ctx.deinit();

    // 2. The Secret (Client Side)
    const password_scalar = try zkal.Scalar.fromHex("deadbeef...");
    
    // 3. Generate the Proof (Non-Interactive)
    // Proves knowledge of 'password_scalar' relative to Public Generator G
    const proof = try ctx.prove_dleq(password_scalar);
    
    // 4. Serialize for Transport (WASM -> Server)
    const proof_json = try proof.toJson();
    std.debug.print("Proof generated: {s}\n", .{proof_json});

    // ---------------------------------------------------------
    
    // 5. Verify (Server Side)
    // The server knows the Public Key, but not the password
    const pub_key = try ctx.derive_public(password_scalar);
    const is_valid = try ctx.verify_dleq(proof, pub_key);

    if (is_valid) {
        std.debug.print("Authentication Successful! \n", .{});
    } else {
        std.debug.print("Zero Knowledge Verification Failed.\n", .{});
    }
}