// TODO: Since the let variable of the external file cannot be referenced from the ES6 module in Safari, I temporarily changed it back to var.
//let TutorialWipExtensionTestModelIndex = {};
var TutorialWipExtensionTestModelIndex = {};

TutorialWipExtensionTestModelIndex.List = [
    {category:'tutorialModels', name:'BowShooting', screenshot:'screenshot/screenshot.jpg', scale:0.1},
    {category:'tutorialModels', name:'Calculator', screenshot:'screenshot/screenshot.jpg', scale:1},
    {category:'tutorialModels', name:'MarblesForever', screenshot:'screenshot/screenshot.jpg', scale:2},
    {category:'tutorialModels', name:'MiniChess', screenshot:'screenshot/screenshot.jpg', scale:0.2},
    {category:'tutorialModels', name:'PhysicsMath', screenshot:'screenshot/screenshot.jpg', scale:0.2},
    {category:'tutorialModels', name:'ScatterAnemone', screenshot:'screenshot/screenshot.jpg', scale:2},
    {category:'tutorialModels', name:'ScatterAnisotropy', screenshot:'screenshot/screenshot.webp', scale:3},
    {category:'tutorialModels', name:'ScatterColorAndDensity', screenshot:'screenshot/screenshot.webp', scale:4},
    {category:'tutorialModels', name:'ScatteringSkull', screenshot:'screenshot/screenshot.jpg', scale:6},
    {category:'tutorialModels', name:'ScatterPlant', screenshot:'screenshot/screenshot.jpg', scale:3},
    {category:'tutorialModels', name:'ScatterStrength', screenshot:'screenshot/screenshot.webp', scale:4},
    {category:'tutorialModels', name:'ScatterStrengthThin-Walled', screenshot:'screenshot/screenshot.webp', scale:4},
    {category:'tutorialModels', name:'ScatterTest', screenshot:'screenshot/screenshot.jpg', scale:0.3},
    {category:'tutorialModels', name:'Sundial', screenshot:'screenshot/screenshot.jpg', scale:2},
    {category:'tutorialModels', name:'TowerDefense', screenshot:'screenshot/screenshot.jpg', scale:0.07},
    {category:'tutorialModels', name:'TrafficCone', screenshot:'screenshot/screenshot.jpg', scale:2},
    {category:'tutorialModels', name:'TrafficLight', screenshot:'screenshot/screenshot.jpg', scale:0.4},
    {category:'tutorialModels', name:'WhackAMole', screenshot:'screenshot/screenshot.jpg', scale:1},
];

TutorialWipExtensionTestModelIndex.getScreenshot = function(name) {
    const model = this.List.find(model => model.name === name);
    const defaultScreenshot = 'screenshot/screenshot.png';
    return model ? `${name}/${model.screenshot || defaultScreenshot}` : `${name}/${defaultScreenshot}`;
};

TutorialWipExtensionTestModelIndex.getModelInfoCollection = function() {
    let numModels = TutorialWipExtensionTestModelIndex.List.length;
    let modelInfoCollection = {};
    for (let i = 0; i < numModels; ++i) {
        let category = TutorialWipExtensionTestModelIndex.List[i].category;
        let name = TutorialWipExtensionTestModelIndex.List[i].name;
        let scale = TutorialWipExtensionTestModelIndex.List[i].scale;
        modelInfoCollection[name] = {
            category: category,
            name: name,
            scale: scale
        };
    }
    return modelInfoCollection;
}

TutorialWipExtensionTestModelIndex.getCurrentModel = function() {
    let modelInfoCollection = TutorialWipExtensionTestModelIndex.getModelInfoCollection();
    let queryString = window.location.search.substring(1);
    let parts = queryString.replace(/\+/g, '%20').split('&');
    let options = {};
    for (let i = 0, len = parts.length; i < len; ++i) {
        let subparts = parts[i].split('=');

        let name = decodeURIComponent(subparts[0]);
        let value = subparts[1];
        if (value) {
            options[name] = decodeURIComponent(value);
        }
    }
    if (options.type === undefined) {
        options.type = 'glTF';
    }
    if (options.model && modelInfoCollection.hasOwnProperty(options.model)) {
        document.title += ' + ' + options.model + '.gltf';
        if (options.scale !== undefined) {
            modelInfoCollection[options.model].scale = options.scale;
        }
        if (options.variant !== undefined) {
            modelInfoCollection[options.model].variant = options.variant;
        }
        if (options.type == 'glTF-Binary' || options.type == 'glTF-Draco' && options.model == 'MorphPrimitivesTest') {
            modelInfoCollection[options.model].path = modelInfoCollection[options.model].name + '/' + options.type + '/' + modelInfoCollection[options.model].name + '.glb';
        } else {
            modelInfoCollection[options.model].path = modelInfoCollection[options.model].name + '/' + options.type + '/' + modelInfoCollection[options.model].name + '.gltf';
        }
        return modelInfoCollection[options.model];
    }
    return undefined;
};