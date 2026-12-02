import { useEffect, useRef } from "react";

export function useScrollAnimation(threshold = 0.2) {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.classList.add("animate");
                } else {
                    el.classList.remove("animate");
                }
            },
            {
                threshold,
                rootMargin: "0px 0px -50px 0px",
            }
        );

        observer.observe(el);

        return () => observer.disconnect();
    }, [threshold]);

    return ref;
}