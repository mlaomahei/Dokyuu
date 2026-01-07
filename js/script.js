// simple layer navigation - one layer at a time, like opening a file in photoshop
document.addEventListener('DOMContentLoaded', () => {
    const layers = document.querySelectorAll('.layer');
    const layerContents = document.querySelectorAll('.layer-content');

    layers.forEach(layer => {
        layer.addEventListener('click', () => {
            const layerName = layer.dataset.layer;

            // remove active from all layers
            layers.forEach(l => l.classList.remove('active'));

            // add active to clicked layer
            layer.classList.add('active');

            // hide all content
            layerContents.forEach(content => {
                content.classList.add('hidden');
            });

            // show corresponding content
            const targetContent = document.querySelector(`.layer-content[data-content="${layerName}"]`);
            if (targetContent) {
                targetContent.classList.remove('hidden');
            }

            // scroll canvas to top when switching layers
            const canvas = document.querySelector('.canvas');
            if (canvas) {
                canvas.scrollTop = 0;
            }
        });
    });

    // tool selection
    const tools = document.querySelectorAll('.tool');
    tools.forEach(tool => {
        tool.addEventListener('click', () => {
            tools.forEach(t => t.classList.remove('active'));
            tool.classList.add('active');
        });
    });

    // welcome message
    console.log('%c✿ dokyuu.psd loaded ✿', 'color: #d4a5a5; font-size: 14px; font-weight: bold;');
    console.log('%cbuilt with love & no frameworks', 'color: #5b8dbf; font-size: 12px;');
});
