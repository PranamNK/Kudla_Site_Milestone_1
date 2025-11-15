export async function loadSection(dataUrl, templateUrl, containerSelector, onClickHandler) {
  try {
    const [dataRes, templateRes] = await Promise.all([
      fetch(dataUrl),
      fetch(templateUrl)
    ]);

    if (!dataRes.ok) throw new Error(`❌ Could not load ${dataUrl}`);
    if (!templateRes.ok) throw new Error(`❌ Could not load ${templateUrl}`);

    const data = await dataRes.json();
    const template = await templateRes.text();
    const container = document.querySelector(containerSelector);

    container.innerHTML = "";

    data.forEach(item => {
      let cardHTML = template
        .replace(/{{name}}/g, item.name)
        .replace(/{{desc}}/g, item.desc)
        .replace(/{{img}}/g, item.img);

      const wrapper = document.createElement("div");
      wrapper.innerHTML = cardHTML.trim();
      const card = wrapper.firstElementChild;

      if (onClickHandler) card.addEventListener("click", () => onClickHandler(item));

      container.appendChild(card);
    });
  } catch (err) {
    console.error("❌ Data Load Error:", err);
  }
}
