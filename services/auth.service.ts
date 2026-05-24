import { createClient } from "@/lib/supabase/client";

export const authService = {
    async login(email: string, password: string){
        const supabase = createClient()
        try{
            const { error, data } = await supabase.auth.signInWithPassword({
                email,
                password
            })

            if(error){
                return {
                    success: false,
                    message: this.handleError(error.message)
                }
            }

            return {
                success: true,
                user: data.user
            }
        }catch(err){
            return {
                success: false,
                message: "Une erreur technique est survenue. Veuillez réessayer."
            }
        }
    },

    handleError(message: string){
        if(message.includes("Invalid login credentials")){
            return "Email ou mot de passe incorrect."
        }
        if(message.includes("Email not confirmed")){
            return "Veuillez confirmer votre adresse email avant de vous connecter."
        }
        if(message.includes("User already registered")){
            return "Cet email est déjà utilisé."
        }
        return message
    }
}