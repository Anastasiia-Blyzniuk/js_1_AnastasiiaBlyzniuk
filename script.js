'use strict';

const pairForm = document.querySelector('#pair-form');
const pairInput = document.querySelector('#pair-input');
const pairList = document.querySelector('#pair-list');
const formMessage = document.querySelector('#form-message');
const sortNameButton = document.querySelector('#sort-name');
const sortValueButton = document.querySelector('#sort-value');
const deleteButton = document.querySelector('#delete-pairs');

function getPairs() {
    return Array.from(pairList.options, (option) => option.value);
}

function renderPairs(pairs) {
    pairList.replaceChildren();

    pairs.forEach((pair) => {
        const option = document.createElement('option');
        option.value = pair;
        option.textContent = pair;
        pairList.append(option);
    });
}

function showMessage(message, isSuccess = false) {
    formMessage.textContent = message;
    formMessage.classList.toggle('success', isSuccess);
}

function parsePair(rawPair) {
    const separatorIndex = rawPair.indexOf('=');

    if (separatorIndex === -1) {
        return null;
    }

    const name = rawPair.slice(0, separatorIndex).trim();
    const value = rawPair.slice(separatorIndex + 1).trim();
    const isAlphaNumeric = /^[a-zA-Z0-9]+$/;

    if (!isAlphaNumeric.test(name) || !isAlphaNumeric.test(value)) {
        return null;
    }

    return { name, value, formatted: `${name}=${value}` };
}

pairForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const parsedPair = parsePair(pairInput.value);

    if (!parsedPair) {
        showMessage('Enter a valid pair, for example: Name=Value. Only letters and numbers are allowed.');
        pairInput.focus();
        return;
    }

    const pairs = getPairs();
    pairs.push(parsedPair.formatted);
    renderPairs(pairs);
    pairInput.value = '';
    showMessage('Pair added successfully.', true);
    pairInput.focus();
});

sortNameButton.addEventListener('click', () => {
    const sortedPairs = getPairs().sort((first, second) => {
        const firstName = first.slice(0, first.indexOf('='));
        const secondName = second.slice(0, second.indexOf('='));
        return firstName.localeCompare(secondName, undefined, { sensitivity: 'base' });
    });
    renderPairs(sortedPairs);
});

sortValueButton.addEventListener('click', () => {
    const sortedPairs = getPairs().sort((first, second) => {
        const firstValue = first.slice(first.indexOf('=') + 1);
        const secondValue = second.slice(second.indexOf('=') + 1);
        return firstValue.localeCompare(secondValue, undefined, { sensitivity: 'base' });
    });
    renderPairs(sortedPairs);
});

deleteButton.addEventListener('click', () => {
    const remainingPairs = Array.from(pairList.options)
        .filter((option) => !option.selected)
        .map((option) => option.value);

    if (remainingPairs.length === pairList.options.length) {
        showMessage('Select at least one item to delete.');
        return;
    }

    renderPairs(remainingPairs);
    showMessage('Selected item(s) deleted.', true);
});
