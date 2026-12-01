import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
    if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

    try {
        const authHeader = req.headers.get("Authorization")!;
        const supabase = createClient(
            Deno.env.get("SUPABASE_URL") ?? "",
            Deno.env.get("SUPABASE_ANON_KEY") ?? "",
            { global: { headers: { Authorization: authHeader } } }
        );

        const { data: { user }, error: userError } = await supabase.auth.getUser();
        if (userError || !user) throw new Error("未授權的存取");

        // 1. 讀取使用者歷史訂單與下週意願（去識別化特徵）
        const [{ data: orders }, { data: feedbacks }, { data: menuData }] = await Promise.all([
            supabase.from("orders").select("items, placed_at").order("placed_at", { ascending: false }).limit(20),
            supabase.from("weekly_feedback").select("item_name, note, status").eq("status", "submitted").limit(5),
            supabase.from("menu_items").select("id, store_id, name, category, price, stores(name), menu_availability(day_of_week)").eq("is_available", true)
        ]);

        const prompt = `
你是一個校園午餐推薦系統的 AI 營養與口味分析師。請根據使用者的「歷史點餐紀錄」與「下週意願」，從「可供應菜單清單」中，為周一(Mon)到周日(Sun)每天挑選 1 道最適合該使用者的餐點。

【使用者歷史訂單】：${JSON.stringify(orders || [])}
【使用者近期餐點意願】：${JSON.stringify(feedbacks || [])}
【可供應菜單清單（嚴格限制只能從此清單挑選 id 與對應的 day_of_week）】：${JSON.stringify(menuData || [])}

請嚴格回傳純 JSON 陣列格式（不要包含 markdown 標記），每個物件包含：
- "day_of_week": "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun"
- "menu_item_id": 對應的餐點 id
- "reason": 20字以內的繁體中文個人化推薦理由（結合他的點餐習慣或口味偏好）
`;

        const geminiRes = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${Deno.env.get("GEMINI_API_KEY")}`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: prompt }] }],
                    generationConfig: { responseMimeType: "application/json" }
                })
            }
        );

        const geminiJson = await geminiRes.json();
        const rawText = geminiJson.candidates?.[0]?.content?.parts?.[0]?.text || "[]";
        const recommendations = JSON.parse(rawText);

        return new Response(JSON.stringify({ recommendations }), {
            headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
    } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
            status: 400,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
    }
});