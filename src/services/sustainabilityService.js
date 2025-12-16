let initiatives = [];

function getAllInitiatives() {
    return initiatives;
}

function getInitiativeById(id) {
    return initiatives.find(initiative => initiative.id === id);
}

function createInitiative(data) {
    const newInitiative = { id: String(Date.now()), ...data };
    initiatives.push(newInitiative);
    return newInitiative;
}

function updateInitiative(id, data) {
    const index = initiatives.findIndex(initiative => initiative.id === id);
    if (index !== -1) {
        initiatives[index] = { ...initiatives[index], ...data };
        return initiatives[index];
    }
    return null;
}

function deleteInitiative(id) {
    const index = initiatives.findIndex(initiative => initiative.id === id);
    if (index !== -1) {
        initiatives.splice(index, 1);
        return true;
    }
    return false;
}

module.exports = {
    getAllInitiatives,
    getInitiativeById,
    createInitiative,
    updateInitiative,
    deleteInitiative
};