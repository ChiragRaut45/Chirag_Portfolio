/** Copy the public contact email. */
export function initContact() {
  const copyBtn=document.getElementById("copyEmail"),copyMsg=document.getElementById("copyMsg");
  copyBtn.onclick=async()=>{
    const email="chiragraut12345678@gmail.com";
    try{
      await navigator.clipboard.writeText(email);
      copyMsg.textContent=`Copied ${email} to clipboard ✓`;
    }catch(e){
      copyMsg.textContent=email;
    }
    copyMsg.classList.add("show");
    setTimeout(()=>copyMsg.classList.remove("show"),3000);
  };
}
