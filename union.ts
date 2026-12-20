
// Useful when something can be multiple types
let a: number | boolean;

// Useful for strict null checks
interface Nullable {
    nullableProperty: object | null;
}

// Useful with literal types

type OneOrZeroOrNegativeOne = -1 | 0 | 1;
type EventNames = 'click' | 'dblclick';

export interface ClickAction {
    type: 'click';
}

export interface InputAction {
    type: 'input';
    value: string;
}

export type Action = ClickAction | InputAction;

export interface State {
    readonly timesClicked: number,
    readonly value: string
}

export function update(state: State, action: Action): State {
    switch (action.type) {
        case 'click':
            return { ...state, timesClicked: state.timesClicked + 1 };
        case 'input':
            return { ...state, value: action.value };
    }
    return { ...state };
}
