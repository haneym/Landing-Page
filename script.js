document.addEventListener("DOMContentLoaded", () =>
{
    const navigationLinks =
        document.querySelectorAll('.navbar a[href^="#"]');

    navigationLinks.forEach(link =>
    {
        link.addEventListener("click", event =>
        {
            event.preventDefault();

            const targetId =
                link.getAttribute("href");

            const targetSection =
                document.querySelector(targetId);

            if (targetSection)
            {
                targetSection.scrollIntoView(
                {
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });


    const animatedElements =
        document.querySelectorAll(
            ".hero-content, .hero-card, .feature-card, " +
            ".evaluation-card, .about"
        );

    const observer =
        new IntersectionObserver(
            entries =>
            {
                entries.forEach(entry =>
                {
                    if (entry.isIntersecting)
                    {
                        entry.target.classList.add("show");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.15
            }
        );

    animatedElements.forEach(element =>
    {
        element.classList.add("hidden");
        observer.observe(element);
    });


    const currentYear =
        new Date().getFullYear();

    const footerText =
        document.querySelector("footer p");

    if (footerText)
    {
        footerText.textContent =
            `© ${currentYear} PhishCat Security · ` +
            "Academic Security Research Project";
    }
});