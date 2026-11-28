/* রেজিস্ট্রেশন পেজের স্ক্রিপ্ট */

        // --- Custom Mouse Cursor Script ---
        const cursor = document.querySelector(".cursor");
        window.addEventListener("mousemove", (e) => {
            cursor.style.left = e.clientX + "px";
            cursor.style.top = e.clientY + "px";
        });

        // Interactive hover effect
        const interactive = document.querySelectorAll('a, button, .social-card');
        interactive.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
        });

        // --- Typing Effect ---
        const phrases = ["গানের জগতে এক নতুন বিপ্লব...", "নিজেকে প্রমাণের সেরা সুযোগ...", "আজই আপনার অডিশন দিন..."];
        let pIdx = 0, lIdx = 0, isDel = false;
        function type() {
            const curr = phrases[pIdx];
            document.getElementById("typed-text").innerText = curr.substring(0, lIdx);
            if (!isDel && lIdx < curr.length) { lIdx++; setTimeout(type, 100); }
            else if (isDel && lIdx > 0) { lIdx--; setTimeout(type, 50); }
            else { isDel = !isDel; if(!isDel) pIdx = (pIdx + 1) % phrases.length; setTimeout(type, 1000); }
        }
        type();

        // --- Header Scroll Effect ---
        
    