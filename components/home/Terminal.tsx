"use client";

import { FaCheck, FaPlay, FaSpinner, FaRegCircle } from "react-icons/fa";
import Hr from "../layout/Hr";
import { ClassicButton } from "../ui/Buttons";
import { useState } from "react";
import { terminalData } from "@/data/terminal";

const sectionPaddingCSS = "p-6";
const sectionSpacingCSS = "space-y-6";
const skillButtonCSS = "underline underline-offset-20 text-(--color-primary-light)";

type Skill = keyof typeof terminalData;

// Delay component
const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const Terminal = () => {
  const [skill, setSkill] = useState<Skill>("development");
  const activeData = terminalData[skill];
  const [isRunning, setIsRunning] = useState(false);
  const [completedSteps, setCompletedSteps] = useState(activeData.steps.length);

  //   Run function
  const runTerminal = async () => {
    if (isRunning) return;

    setIsRunning(true);
    setCompletedSteps(0);

    for (let i = 0; i < activeData.steps.length; i++) {
      await delay(500 + Math.random() * 500);

      setCompletedSteps(i + 1);
    }

    setIsRunning(false);
  };

  // Prevent skill change
  const changeSkill = (newSkill: Skill) => {
    if (isRunning) return;

    setSkill(newSkill);
    setCompletedSteps(terminalData[newSkill].steps.length);
  };

  return (
    <div className="w-full h-full border border-(--color-border) rounded-xl overflow-hidden text-sm font-technical text-(--color-muted)">
      {/* Header */}
      <div className={`flex items-center bg-(--color-elevated) ${sectionPaddingCSS}`}>
        <div className="flex gap-2">
          <span className="text-(--color-error)">●</span>
          <span className="text-(--color-warning)">●</span>
          <span className="text-(--color-success)">●</span>
        </div>

        <p className="mx-auto">oliver@portfolio:~</p>
      </div>

      <div className={`bg-(--color-surface) ${sectionPaddingCSS} ${sectionSpacingCSS}`}>
        {/* Body */}

        <div className={`space-y-4`}>
          {/* Skill buttons */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => changeSkill("development")}
              disabled={isRunning}
              className={`cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${
                skill === "development" ? skillButtonCSS : ""
              }`}>
              Development
            </button>

            <button
              onClick={() => changeSkill("testing")}
              disabled={isRunning}
              className={`cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${
                skill === "testing" ? skillButtonCSS : ""
              }`}>
              Testing
            </button>
          </div>

          <Hr />

          <p className={`text-(--color-primary-light) py-6`}>{terminalData[skill].command}</p>

          <div className="space-y-4">
            {activeData.steps.map((step, idx) => {
              const isCompleted = idx < completedSteps;
              const isCurrent = isRunning && idx === completedSteps;

              return (
                <div key={step} className="flex items-center justify-between ">
                  <div className="flex items-center gap-2">
                    {isCompleted ? (
                      <FaCheck className="text-(--color-success)" />
                    ) : isCurrent ? (
                      <FaSpinner className="animate-spin text-(--color-primary-light)" />
                    ) : (
                      <FaRegCircle className="text-(--color-muted)" />
                    )}

                    <span
                      className={
                        isCurrent ? "text-(--color-primary-light)" : "text-(--color-muted)"
                      }>
                      {step}
                    </span>
                  </div>

                  <span
                    className={
                      isCompleted
                        ? "text-(--color-success)"
                        : isCurrent
                          ? "text-(--color-primary-light)"
                          : "text-(--color-muted) opacity-50"
                    }>
                    {isCompleted ? activeData.checkText : isCurrent ? "Running" : "Pending"}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <Hr />

        {/* Footer */}
        <div className={sectionSpacingCSS}>
          <p
            role="status"
            className={isRunning ? "text-(--color-primary-light)" : "text-(--color-success)"}>
            {isRunning ? activeData.runningText : activeData.successText}
          </p>

          <div className="flex justify-between items-center">
            <ClassicButton
              buttonColor="outline"
              onClick={runTerminal}
              disabled={isRunning}
              className="flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
              {isRunning ? <FaSpinner className="animate-spin" /> : <FaPlay />}

              <span>{isRunning ? "Running..." : activeData.buttonText}</span>
            </ClassicButton>

            <p className="text-(--color-muted)">Simulated output</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terminal;
