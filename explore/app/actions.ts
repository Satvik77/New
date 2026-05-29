// src/app/actions.ts
'use server'

export async function getBackendData() {
  // This runs exclusively on the server. 
  // Later, you can replace this with a real database call.
  return { message: "Hello from the Next.js backend server!" };
}