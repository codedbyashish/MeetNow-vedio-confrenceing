
import { verifyWebhook } from "@clerk/express/webhooks";
import { sql } from "../config/db.js";

export const handleClerkWebhook = async (req, res) => {
    let evt;

    try {
        evt = await verifyWebhook(req);
    } catch (error) {
        console.error("Webhook verification failed:", error.message);

        return res.status(400).json({
            success: false,
            message: "Invalid webhook signature"
        });
    }

    const eventType = evt.type;
    const data = evt.data;

    try {
        switch (eventType) {

            case "user.created": {
                const userID = data.id;

                const primaryEmail = data.email_addresses?.find(
                    (email) => email.id === data.primary_email_address_id
                )?.email_address ||
                data.email_addresses?.[0]?.email_address;

                if (!primaryEmail) {
                    throw new Error("User email address not found");
                }

                const name = [
                    data.first_name,
                    data.last_name
                ].filter(Boolean).join(" ") || "User";

                const image = data.image_url || "";
                const plan = "free";

                await sql`
                    INSERT INTO users (
                        id,
                        name,
                        email,
                        image,
                        plan
                    )
                    VALUES (
                        ${userID},
                        ${name},
                        ${primaryEmail},
                        ${image},
                        ${plan}
                    )
                    ON CONFLICT (id)
                    DO UPDATE SET
                        name = EXCLUDED.name,
                        email = EXCLUDED.email,
                        image = EXCLUDED.image,
                        updated_at = NOW()
                `;

                console.log("New user created:", userID);
                break;
            }

            case "user.updated": {
                const userID = data.id;

                const primaryEmail = data.email_addresses?.find(
                    (email) => email.id === data.primary_email_address_id
                )?.email_address ||
                data.email_addresses?.[0]?.email_address;

                if (!primaryEmail) {
                    throw new Error("User email address not found");
                }

                const name = [
                    data.first_name,
                    data.last_name
                ].filter(Boolean).join(" ") || "User";

                const image = data.image_url || "";

                await sql`
                    INSERT INTO users (
                        id,
                        name,
                        email,
                        image
                    )
                    VALUES (
                        ${userID},
                        ${name},
                        ${primaryEmail},
                        ${image}
                    )
                    ON CONFLICT (id)
                    DO UPDATE SET
                        name = EXCLUDED.name,
                        email = EXCLUDED.email,
                        image = EXCLUDED.image,
                        updated_at = NOW()
                `;

                console.log("User updated:", userID);
                break;
            }

            case "user.deleted": {
                const userID = data.id;

                if (userID) {
                    await sql`
                        DELETE FROM users
                        WHERE id = ${userID}
                    `;

                    console.log("User deleted:", userID);
                }

                break;
            }

            default: {
                console.log(
                    `Unhandled Clerk webhook event: ${eventType}`
                );
            }
        }

        return res.status(200).json({
            success: true,
            eventType,
            message: "Webhook processed successfully"
        });

    } catch (error) {
        console.error(
            "Error processing Clerk webhook:",
            error.message
        );

        return res.status(500).json({
            success: false,
            message: "Internal server error while processing webhook"
        });
    }
};
