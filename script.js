const saveButton = document.getElementById("save");
const loadButton = document.getElementById("load");

saveButton.onclick = () => {
  const settings = [...document.querySelectorAll(
    'input[type="checkbox"], input[type="range"], select'
  )].map(el => el.type === "checkbox"
    ? el.checked : el.value);

  localStorage.setItem("rosSettings", JSON.stringify(settings));
  alert("ROS HARIKI V2 Settings Saved!");
};

loadButton.onclick = () => {
  const settings = JSON.parse(
    localStorage.getItem("rosSettings") || "null"
  );

  if (!settings) {
    alert("No saved settings!");
    return;
  }

  const elements = [...document.querySelectorAll(
    'input[type="checkbox"], input[type="range"], select'
  )];

  elements.forEach((el, i) => {
    if (el.type === "checkbox") el.checked = settings[i];
    else el.value = settings[i];
  });

  alert("Settings Loaded!");
};