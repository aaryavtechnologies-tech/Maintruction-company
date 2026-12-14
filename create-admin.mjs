import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
dotenv.config()

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)

async function createAdmin() {
  const { data, error } = await supabase.auth.signUp({
    email: 'testadmin@gmail.com',
    password: 'admin123',
  })
  
  if (error) {
    console.error('Error:', error.message)
  } else {
    console.log('User created:', data.user?.email)
  }
}

createAdmin()
