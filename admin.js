
// 🔑 Supabase config
const SUPABASE_URL = "https://pcuycsimggjzxysonrzy.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBjdXljc2ltZ2dqenh5c29ucnp5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjcyNjEyMjUsImV4cCI6MjA4MjgzNzIyNX0.RhnucHTl5pRyavEkLCcaLE-cxm-LWeCV6lMbyJY9kuM";

// ❌ 'supabase' name avoid pannrom
// ✅ different variable name
const sbAdmin = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

async function loadData() {
  const { data, error } = await sbAdmin
    .from("logins")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
    document.getElementById("data").innerText = "Error loading data";
    return;
  }

  let html = "";
  data.forEach((u, i) => {
    html += `
      <p>
        <b>${i + 1}</b><br>
        Username: ${u.username}<br>
        Password: ${u.password}<br>
        <small>${u.created_at}</small>
      </p><hr>`;
  });

  document.getElementById("data").innerHTML = html || "No data";
}

window.onload = loadData;
