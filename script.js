// 🔑 Supabase config
const SUPABASE_URL = "https://pcuycsimggjzxysonrzy.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBjdXljc2ltZ2dqenh5c29ucnp5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjcyNjEyMjUsImV4cCI6MjA4MjgzNzIyNX0.RhnucHTl5pRyavEkLCcaLE-cxm-LWeCV6lMbyJY9kuM";

// ❌ 'supabase' nu variable name use pannala
// ✅ vera name use pannrom (important!)
const sb = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

window.onload = () => {
  document.getElementById("loginBtn").addEventListener("click", async () => {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const { error } = await sb
      .from("logins")
      .insert([{ username, password }]);

    if (error) {
      console.error(error);
      alert("Supabase error – console paaru");
      return;
    }

    // ❤️ success apram next page
    window.location.href = "love.html";
  });
};
