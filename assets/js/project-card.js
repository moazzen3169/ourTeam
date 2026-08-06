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

        // Beautiful Browser Frame Mockup around the SVG representation
        const browserFrame = `
            <div class="relative w-full bg-brand-bgSubtle border-b border-brand-border/60 overflow-hidden group">
                <!-- Browser Header -->
                <div class="flex items-center justify-between px-4 py-2 bg-brand-bgNeutral/50 border-b border-brand-border/40">
                    <div class="flex items-center gap-1.5">
                        <span class="w-2.5 h-2.5 rounded-full bg-brand-danger/80 inline-block"></span>
                        <span class="w-2.5 h-2.5 rounded-full bg-brand-warning/80 inline-block"></span>
                        <span class="w-2.5 h-2.5 rounded-full bg-brand-success/80 inline-block"></span>
                    </div>
                    <div class="bg-white/80 border border-brand-border/30 rounded-xs px-3 py-0.5 text-[9px] text-brand-subtleText font-mono w-44 text-center truncate">
                        atlastalent.ir/${project.id}
                    </div>
                    <div class="w-10"></div>
                </div>
                <!-- Mockup Content -->
                <div class="p-4 flex items-center justify-center bg-white transition-colors duration-300 group-hover:bg-brand-bgSubtle/30 h-48 overflow-hidden relative">
                    <img src="${project.image}" alt="${project.title}" class="max-h-full max-w-full object-contain transform group-hover:scale-102 transition-transform duration-500" loading="lazy">
                </div>
            </div>
        `;

        // Atlassian Design System structural Card layout
        return `
            <div class="project-card bg-white border border-brand-border/80 rounded-md overflow-hidden flex flex-col justify-between hover:shadow-card hover:border-brand-primary/30 transition-all duration-300" data-category="${project.category}">
                <div>
                    <!-- Visual Mockup Container -->
                    ${browserFrame}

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

                        <h3 class="text-base sm:text-lg font-extrabold text-brand-text group-hover:text-brand-primary transition-colors duration-200">
                            ${project.title}
                        </h3>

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
