import { getAuth, clerkClient } from "@clerk/express";
import { sql } from "../config/db.js";

export const protect = async (req, res, next) => {
  try {
    const auth = getAuth(req);
    const userId = auth.userId;

    if (!userId) {
      return res.status(401).json({
        error: "Authentication is required",
      });
    }

    // Get active subscription plan
    const userActivePlan = auth.has({ plan: "premium" })
      ? "premium"
      : "free";

    // Find user by Clerk ID
    let users = await sql`
      SELECT * FROM users
      WHERE id = ${userId}
    `;

    // Synchronize missing user
    if (users.length === 0) {
      const clerkUser = await clerkClient.users.getUser(userId);

      const name =
        `${clerkUser.firstName || ""} ${clerkUser.lastName || ""}`.trim() ||
        "User";

      const email = clerkUser.emailAddresses.find(
        (item) => item.id === clerkUser.primaryEmailAddressId
      )?.emailAddress;

      const image = clerkUser.imageUrl || "";

      if (!email) {
        return res.status(400).json({
          error: "User email not found",
        });
      }

      // Check for conflicting email
      const existingUsers = await sql`
        SELECT id FROM users
        WHERE email = ${email}
      `;

      if (
        existingUsers.length > 0 &&
        existingUsers[0].id !== userId
      ) {
        return res.status(409).json({
          error: "Email already linked to another user ID",
        });
      }

      // Insert new user
      users = await sql`
        INSERT INTO users (id, name, email, image, plan)
        VALUES (
          ${userId},
          ${name},
          ${email},
          ${image},
          ${userActivePlan}
        )
        ON CONFLICT (id) DO UPDATE SET
          name = EXCLUDED.name,
          email = EXCLUDED.email,
          image = EXCLUDED.image,
          plan = EXCLUDED.plan,
          updated_at = NOW()
        RETURNING *
      `;
    }

    const user = users[0];

    // Synchronize subscription plan
    if (user.plan !== userActivePlan) {
      await sql`
        UPDATE users
        SET plan = ${userActivePlan},
            updated_at = NOW()
        WHERE id = ${userId}
      `;
    }

    // Attach authenticated user to request
    req.user = {
      id: userId,
      name: user.name,
      email: user.email,
      image: user.image,
      plan: userActivePlan,
    };

    next();

  } catch (error) {
    console.error("Auth middleware error:", error.message);

    if (error.code === "23505") {
      return res.status(409).json({
        error: "User already exists with conflicting details",
      });
    }

    return res.status(500).json({
      error: "Authentication failed",
    });
  }
};