import {verifyWebhook} from "@clerk/express/webhooks"
export const handleClerkWebhook=async (req,res) => {

    try {
       const evt=await verifyWebhook(req)
       const eventType=evt.type;
       const data =evt.data
       

    } catch (error) {
        
    }
}