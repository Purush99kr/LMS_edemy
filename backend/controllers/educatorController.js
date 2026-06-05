import { clerkClient } from '../config/clerk.js';


//update role to eductor
export const updateRoleToEducator = async (req,res) => {
    try {
        const userId = req.auth.userId

        await clerkClient.users.updateUserMetadata(userId, {
            publicMetadata:{
                role: 'educator',
            }
        })

        res.status(200).json({success: true, message: 'you are ready to upload a course'})

    } catch (error) {
           res.status(500).json({ success: false, message: error.message });
    }
}