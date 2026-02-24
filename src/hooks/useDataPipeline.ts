import { useCallback } from "react";
import { runPipeline } from "../data/pipeline/pipeline";
import { STEP_DELAYS } from "@contexts/stepConfig";
import type { PipelineResult } from "../data/types";
import type { PipelineStepId } from "../data/pipeline/pipeline";

type StepStatus = "pending" | "active" | "completed" | "error";

type UseDataPipelineParams = {
    updateStepStatus: (id: string, status: StepStatus) => void;
};

export function useDataPipeline({ updateStepStatus }: UseDataPipelineParams) {
    const execute = useCallback(
        async (text: string): Promise<PipelineResult> => {
            updateStepStatus("upload", "completed");

            const result = await runPipeline(text, async (stepId: PipelineStepId) => {
                updateStepStatus(stepId, "active");

                await new Promise((r) => setTimeout(r, STEP_DELAYS[stepId]));

                updateStepStatus(stepId, "completed");
            });

            return result;
        },
        [updateStepStatus],
    );

    return { execute };
}
