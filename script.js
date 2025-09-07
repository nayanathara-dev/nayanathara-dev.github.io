function showSection(sectionId) {
  
  document.querySelectorAll("main section").forEach(sec => sec.classList.add("hidden"));
  
  document.querySelectorAll(".nav-btn").forEach(btn => btn.classList.remove("text-yellow-400"));
  
  document.getElementById(sectionId).classList.remove("hidden");
  
  
  const activeBtn = document.querySelector(`.nav-btn[onclick="showSection('${sectionId}')"]`);
  if(activeBtn) activeBtn.classList.add("text-yellow-400");
  
  
  window.scrollTo({ top: 0, behavior: "smooth" });
}


showSection("home");
