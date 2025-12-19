        const img = document.getElementById("planetImage");
        const text = document.getElementById("contentText");
        const source = document.getElementById("sourceLink");

        function setActive(activeBtn) {
            buttons.forEach(btn => btn.classList.remove("active"));
            activeBtn.classList.add("active");
        }
        const buttons = [overviewBtn, structureBtn, geologyBtn];

        document.getElementById("overviewBtn").addEventListener("click", () => {
            setActive(overviewBtn);
            img.src = planetData.images.planet;
            text.innerText = planetData.overview.content;
            source.href = planetData.overview.source;
        });

        document.getElementById("structureBtn").addEventListener("click", () => {
            setActive(structureBtn);
            img.src = planetData.images.internal;
            text.innerText = planetData.structure.content;
            source.href = planetData.structure.source;
        });

        document.getElementById("geologyBtn").addEventListener("click", () => {
            setActive(geologyBtn);
            img.src = planetData.images.geology;
            text.innerText = planetData.geology.content;
            source.href = planetData.geology.source;
        });