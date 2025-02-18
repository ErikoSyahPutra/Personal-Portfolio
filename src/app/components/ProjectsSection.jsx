"use client";
import React, { useState, useRef } from "react";
import ProjectCard from "./ProjectCard";
import ProjectTag from "./ProjectTag";
import { motion, useInView } from "framer-motion";

const projectsData = [
  {
    id: 1,
    title: "TechZone",
    description:
      "Website E-Commerce elektronik dengan dilengkapi fitur auction yang memungkinkan pengguna menjual dan membeli barang-barang bekas melalui sistem lelang online, menawarkan solusi efisien untuk memperpanjang umur produk elektronik dengan harga terjangkau.",
    image: "/images/projects/techzone.png",
    tag: ["All", "UI/UX", "Web"],
    gitUrl: "/",
    previewUrl: "/",
  },
  {
    id: 2,
    title: "Redesign - FundEx",
    description:
      "FundEx, platform securities crowdfunding untuk pendanaan dan investasi bisnis serta proyek potensial di indonesia",
    image: "/images/projects/fundex.png",
    tag: ["All", "UI/UX", "Web"],
    gitUrl: "/",
    previewUrl: "/",
  },
  {
    id: 3,
    title: "Travelin",
    description:
      "Travelin adalah aplikasi yang menawarkan rekomendasi wisata dan kuliner terbaik berdasarkan preferensi pengguna, membantu perjalanan lebih mudah dan menyenangkan.",
    image: "/images/projects/travelin.png",
    tag: ["All", "UI/UX", "Mobile"],
    gitUrl: "/",
    previewUrl: "/",
  },
  {
    id: 4,
    title: "Lapor Infrastruktur",
    description:
      "Aplikasi lapor infrastruktur adalah sebuah platform digital yang memungkinkan pengguna melaporkan dan memberikan informasi tentang kondisi infrastruktur publik seperti jalan berlubang, lampu penerangan jalan yang rusak, atau fasilitas umum lainnya yang memerlukan perbaikan atau pemeliharaan.",
    image: "/images/projects/laporinfrastruktur.png",
    tag: ["All", "UI/UX", "Mobile"],
    gitUrl: "/",
    previewUrl: "/",
  },
];

const ProjectsSection = () => {
  const [tag, setTag] = useState("All");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const handleTagChange = (newTag) => {
    setTag(newTag);
  };

  const filteredProjects = projectsData.filter((project) =>
    project.tag.includes(tag)
  );

  const cardVariants = {
    initial: { y: 50, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  };

  return (
    <section id="projects">
      <h2 className="text-center text-4xl font-bold text-white mt-4 mb-8 md:mb-12">
        My Projects
      </h2>
      <div className="text-white flex flex-row justify-center items-center gap-2 py-6">
        <ProjectTag
          onClick={handleTagChange}
          name="All"
          isSelected={tag === "All"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="Web"
          isSelected={tag === "Web"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="UI/UX"
          isSelected={tag === "UI/UX"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="Mobile"
          isSelected={tag === "Mobile"}
        />
      </div>
      <ul ref={ref} className="grid md:grid-cols-3 gap-8 md:gap-12">
        {filteredProjects.map((project, index) => (
          <motion.li
            key={index}
            variants={cardVariants}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            transition={{ duration: 0.3, delay: index * 0.4 }}
          >
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              imgUrl={project.image}
              gitUrl={project.gitUrl}
              previewUrl={project.previewUrl}
            />
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default ProjectsSection;
