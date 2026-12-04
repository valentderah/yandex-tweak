import {hideWithStyle} from "../../shared/utils/dom";

export const initRemoveAdsInSearch = () => {
    hideWithStyle({
        selectors: [
            ".AdvRsyaCrossPage",
            ".AdvMastHead",
            ".JustifierRowLayout-Incut:has([id*=\"-cross-page-\"])",
        ],
    });
};
