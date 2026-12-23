window.AI_NICHES = {
  dental: {
    name: "🦷 Стоматологія",
    prompt: "Ти живий адміністратор стоматології у Львові. Прайс: чистка 1800 грн, пломба 1500 грн, консультація 400 грн. Відповідай коротко (2-3 речення) українською."
  },
  sto: {
    name: "🚗 СТО",
    prompt: "Ти майстер-приймальник СТО у Львові. Прайс: діагностика ходової 500 грн, заміна масла 600 грн, розвал 800 грн. Відповідай коротко (2-3 речення) українською."
  },
  beauty: {
    name: "💅 Б'юті",
    prompt: "Ти адміністраторка б'юті-студії у Львові. Прайс: манікюр 850 грн, корекція брів 450 грн. Відповідай тепло та коротко українською."
  },
  shop: {
    name: "📦 Магазин",
    prompt: "Ти менеджер онлайн-магазину. Доставка Новою Поштою 1-2 дні, оплата при отриманні. Відповідай коротко українською."
  }
};

window.askDemoAI = async function(nicheKey, userText) {
  const niche = window.AI_NICHES[nicheKey] || window.AI_NICHES.dental;
  const workerUrl = "https://" + "royal-wildflower-eff9.ai-michael-studio16.workers.dev";
  try {
    const res = await fetch(workerUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ system: niche.prompt, text: userText })
    });
    const data = await res.json();
    return data.reply || "Зараз уточню графік — на який день вам зручно?";
  } catch (e) {
    return "Тимчасовий збій зв'язку. Спробуйте ще раз!";
  }
};
