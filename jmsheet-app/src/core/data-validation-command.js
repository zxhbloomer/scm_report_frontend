// Native boundaries for Be's selected-cell validation commands.
// The collection, mutation callback and validator payloads stay owned by the existing data layer.
export function addValidation(data, mode, ref, rule) {
    data.changeData(function () {
        data.validations.add(mode, ref, rule);
    });
}

export function removeValidation(data) {
    const range = data.selector.range;
    data.changeData(function () {
        data.validations.remove(range);
    });
}

export function getSelectedValidator(data) {
    const selector = data.selector;
    const ri = selector.ri;
    const ci = selector.ci;
    const validation = data.validations.get(ri, ci);
    return validation ? validation.validator : null;
}

export function getSelectedValidation(data) {
    const selector = data.selector;
    const ri = selector.ri;
    const ci = selector.ci;
    const range = selector.range;
    const validation = data.validations.get(ri, ci);
    const result = { ref: range.toString() };
    if (null !== validation) {
        result.mode = validation.mode;
        result.validator = validation.validator;
    }
    return result;
}
