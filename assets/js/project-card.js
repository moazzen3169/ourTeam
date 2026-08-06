/**
 * Project Card Component - Atlas Talent Studio
 * Renders a highly optimized, minimal, and professional Atlassian-style card.
 * Uses strict Atlassian Design System elevations, borders, and typography.
 */

const ProjectCard = {
    /**
     * Generates HTML string for a project card.
     * @param {Object} project - The project data object from the mock.
     * @returns {string} HTML string representing the card.
     */
    render(project) {
        if (!project) return "";

        // Determine badge color based on statusColor or project properties
        let statusClass = "bg-brand-successSubtle text-brand-success";
        if (project.statusColor === "warning") {
            statusClass = "bg-amber-50 text-amber-700";
        } else if (project.statusColor === "primary") {
            statusClass = "bg-brand-subtle text-brand-primary";
        }

        // Generate technology lozenges
        const techBadges = (project.technologies || [])
            .slice(0, 3) // Show first 3 technologies as primary tags
            .map(tech => `<span class="text-[10px] bg-brand-bgNeutral text-brand-text px-2 py-0.5 rounded-xs font-semibold border border-brand-border/30">${tech}</span>`)
            .join("\n");

        // Two images for the hover transition effect
        const primaryImg = project.image || "";
        const secondaryImg = (project.images && project.images.length > 1) ? project.images[1] : primaryImg;

        // Image container with hover logic and clickable link
        const imageArea = `
            <a href="project.html?id=${project.id}" class="block relative w-full overflow-hidden h-48 bg-white flex items-center justify-center group/img">
                <img src="${primaryImg}" alt="${project.title}" class="absolute inset-0 w-full h-full object-contain p-4 transition-all duration-500 ease-in-out opacity-100 group-hover/img:opacity-0 group-hover/img:scale-105" loading="lazy">
                <img src="${secondaryImg}" alt="${project.title} - تصویر دوم" class="absolute inset-0 w-full h-full object-contain p-4 transition-all duration-500 ease-in-out opacity-0 group-hover/img:opacity-100 group-hover/img:scale-105" loading="lazy">
            </a>
        `;

        // Atlassian Design System structural Card layout with title and image linking to details page
        return `
            <div class="project-card bg-white border border-brand-border/80 rounded-md overflow-hidden flex flex-col justify-between hover:shadow-card hover:border-brand-primary/30 transition-all duration-300" data-category="${project.category}">
                <div>
                    <!-- Visual Image Container -->
                    ${imageArea}

                    <!-- Content Area -->
                    <div class="p-5 space-y-3 text-right">
                        <div class="flex justify-between items-center flex-wrap gap-2">
                            <span class="text-[11px] font-bold text-brand-primary bg-brand-subtle px-2 py-0.5 rounded-xs border border-brand-primary/10">
                                ${project.categoryLabel}
                            </span>
                            <span class="text-[10px] font-bold ${statusClass} px-2 py-0.5 rounded-xs">
                                ${project.status}
                            </span>
                        </div>

                        <a href="project.html?id=${project.id}" class="block group/title">
                            <h3 class="text-base sm:text-lg font-extrabold text-brand-text group-hover/title:text-brand-primary transition-colors duration-200">
                                ${project.title}
                            </h3>
                        </a>

                        <p class="text-xs sm:text-sm text-brand-subtleText leading-relaxed line-clamp-3">
                            ${project.shortDescription}
                        </p>
                    </div>
                </div>

                <!-- Card Footer Info -->
                <div class="px-5 py-3.5 border-t border-brand-border/50 flex justify-between items-center bg-brand-bgSubtle/30">
                    <div class="flex gap-1 flex-wrap">
                        ${techBadges}
                    </div>
                    <a href="project.html?id=${project.id}" class="text-xs font-bold text-brand-primary hover:text-brand-hover hover:underline transition-all flex items-center gap-1">
                        <span>جزییات پروژه</span>
                        <span class="transform translate-y-[-1px] font-sans">←</span>
                    </a>
                </div>
            </div>
        `;
    }
};

// Expose the renderer globally
if (typeof window !== "undefined") {
    window.renderProjectCard = ProjectCard.render;
}
if (typeof module !== "undefined" && module.exports) {
    module.exports = ProjectCard;
}
