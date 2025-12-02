import React, { useState, useCallback, useMemo } from 'react';
import { CalculatorMode } from '../types';
import Card from './ui/Card';
import Input from './ui/Input';
import Button from './ui/Button';
import Tabs from './ui/Tabs';
import SingleSelectDropdown from './ui/SingleSelectDropdown';
import { analytics } from '../services/analytics';

interface CalculationStep {
    title: string;
    details: React.ReactNode;
}

const VariableGlossary: React.FC<{ terms: { term: string, definition: string }[] }> = ({ terms }) => (
    <div className="mb-6 p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-700">
        <h4 className="font-semibold text-sm text-slate-600 dark:text-slate-300 mb-2">Variable Glossary</h4>
        <ul className="text-sm space-y-1 font-mono">
            {terms.map(({ term, definition }) => (
                <li key={term}><code className="font-bold text-brand-primary-600 dark:text-brand-primary-400">{term}</code>: {definition}</li>
            ))}
        </ul>
    </div>
);


// Sub-component for Base Conversion
const BaseConversion: React.FC = () => {
    const [orinumStr, setOrinumStr] = useState('');
    const [originalBase, setOriginalBase] = useState('');
    const [targetBase, setTargetBase] = useState('');
    const [steps, setSteps] = useState<CalculationStep[]>([]);
    const [result, setResult] = useState<string>('');
    const [error, setError] = useState<string>('');

    const handleConvert = useCallback(() => {
        setError('');
        setSteps([]);
        setResult('');

        try {
            if (!orinumStr || !originalBase || !targetBase) {
                setError('Please fill in all fields.');
                return;
            }

            const ob = parseInt(originalBase, 10);
            const tb = parseInt(targetBase, 10);

            if (isNaN(ob) || isNaN(tb) || ob < 2 || ob > 36 || tb < 2 || tb > 36) {
                setError('Bases must be a number between 2 and 36.');
                return;
            }

            let base10Value: number;
            const newSteps: CalculationStep[] = [];

            // Stage 1: Convert original number to decimal
            if (ob === 2) {
                newSteps.push({ title: 'Stage 1: Binary to Decimal Conversion', details: 'Converting the binary number to its decimal equivalent using the formula: tot = (tot × 2) + b.' });
                newSteps.push({ title: 'Initialization', details: <p>Start with <code className="font-mono text-brand-primary-500">tot = 0</code>.</p> });
                
                let tot = 0;
                for (const [index, bitChar] of orinumStr.split('').entries()) {
                    const b = parseInt(bitChar, 10);
                    if (b !== 0 && b !== 1) {
                            setError('Invalid binary number. Must contain only 0s and 1s.');
                            return;
                    }
                    const oldTot = tot;
                    tot = (tot * 2) + b;
                    newSteps.push({
                        title: `Iteration ${index + 1}: Processing bit 'b' = ${b}`,
                        details: (
                            <div className="font-mono text-sm space-y-1">
                                <p>Current tot: <span className="font-semibold">{oldTot}</span></p>
                                <p>Calculation: ({oldTot} × 2) + {b} = <span className="font-bold text-brand-primary-500">{tot}</span></p>
                                <p>Updated tot: <span className="font-semibold">{tot}</span></p>
                            </div>
                        )
                    });
                }
                newSteps.push({ title: 'Result of Stage 1', details: <p>The decimal (Base 10) value is <code className="font-mono text-brand-primary-500 font-bold">{tot}</code>.</p> });
                base10Value = tot;
            } else {
                    base10Value = parseInt(orinumStr, ob);
                    // Use parseInt(char, 36) to check the actual value of the digit against the base `ob`
                    if (isNaN(base10Value) || !/^[0-9A-Z]+$/.test(orinumStr.toUpperCase()) || orinumStr.toUpperCase().split('').some(char => (parseInt(char, 36) >= ob))) {
                        setError(`'${orinumStr}' is not a valid number for base ${ob}.`);
                        return;
                    }
                    if (ob !== 10) {
                        newSteps.push({ title: 'Stage 1: Original Base to Decimal', details: `The input number '${orinumStr}' (Base ${ob}) is equivalent to ${base10Value} in Base 10.` });
                    }
            }

            // Stage 2: Convert decimal value to target base
            if (tb === 10) {
                setResult(base10Value.toString());
            } else {
                const stage2Title = ob === 10 ? 'Stage 1' : 'Stage 2';
                newSteps.push({ title: `${stage2Title}: Decimal to Target Base Conversion`, details: `Converting the decimal value ${base10Value} to Base ${tb} using modulus and division.` });

                let orinum = base10Value;
                const remas: number[] = [];
                
                if (orinum === 0) {
                    setResult('0');
                    setSteps(newSteps);
                    return;
                }

                let iteration = 0;
                while (orinum > 0) {
                    iteration++;
                    const currentOrinum = orinum;
                    const quotient = Math.floor(currentOrinum / tb);
                    const rema = currentOrinum % tb;
                    remas.push(rema);
                    orinum = quotient;

                    newSteps.push({
                        title: `Iteration ${iteration}`,
                        details: (
                                <div className="font-mono text-sm space-y-1">
                                <p>Orinum: <span className="font-semibold">{currentOrinum}</span></p>
                                <p>Calculate Quotient: {currentOrinum} ÷ {tb} = <span className="font-bold">{quotient}</span> (integer part)</p>
                                <p>Calculate Rema: {currentOrinum} % {tb} = <span className="font-bold text-brand-primary-500">{rema}</span></p>
                                <p>Update orinum for next step: <span className="font-semibold">{quotient}</span></p>
                            </div>
                        )
                    });
                }
                const finalResult = remas.reverse().map(r => r.toString(tb).toUpperCase()).join('');
                newSteps.push({ title: 'Final Assembly', details: `Collect the remas in reverse order to get the final result: ${finalResult}` });
                setResult(finalResult);
            }
            
            setSteps(newSteps);
            analytics.trackEvent('Base Converted', { from: ob, to: tb });
        } catch (e) {
            const err = e as Error;
            setError('An unexpected error occurred during conversion.');
            analytics.reportError(err, { context: 'Base Conversion' });
        }
    }, [orinumStr, originalBase, targetBase]);

    return (
        <Card>
            <h3 className="text-lg font-semibold text-brand-primary-500 dark:text-brand-primary-400 mb-3">Base Conversion</h3>
            
            {/* Educational Info Box */}
            <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-l-4 border-blue-500">
                <h4 className="font-semibold text-blue-800 dark:text-blue-300 mb-2 flex items-center gap-2">
                    <span>💡</span> What is this?
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    Convert numbers between different bases (Binary, Decimal, Hexadecimal, Octal, etc.). 
                    <strong className="text-blue-700 dark:text-blue-400"> Perfect for:</strong> CS assignments, understanding how computers store numbers, and debugging low-level code.
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">
                    <strong>Example:</strong> Convert hex address 0x1A4F to decimal, or binary 1101 to any other base.
                </p>
            </div>
            
            <div className="mb-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg">
                <h4 className="font-semibold text-sm text-slate-600 dark:text-slate-300 mb-2">Syntax</h4>
                <pre className="font-mono text-slate-800 dark:text-slate-200 text-sm whitespace-pre-wrap">
                    <code>{`// For Binary to Decimal:\ntot = (tot * 2) + b\n\n// For Decimal to Other Base:\nquotient = orinum / targetBase\nrema = orinum % targetBase`}</code>
                </pre>
            </div>

            <VariableGlossary terms={[
                { term: 'tot', definition: 'The accumulated value when converting from binary.' },
                { term: 'b', definition: 'A single binary digit (0 or 1).' },
                { term: 'orinum', definition: 'The original number or current value being processed.' },
                { term: 'rema', definition: 'The value left over after a division (remainder).' },
                { term: 'quotient', definition: 'The integer result of a division.' },
            ]} />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <Input label="Original Number" value={orinumStr} onChange={(e) => setOrinumStr(e.target.value.toUpperCase())} placeholder="e.g., 1A4F" error={error.includes("number for base") || error.includes("binary number") ? error : ""} />
                <Input label="Original Base" type="number" value={originalBase} onChange={(e) => setOriginalBase(e.target.value)} placeholder="e.g., 16" error={error.includes("Bases must be") ? error : ""} />
                <Input label="Target Base" type="number" value={targetBase} onChange={(e) => setTargetBase(e.target.value)} placeholder="e.g., 10" error={error.includes("Bases must be") ? error : ""} />
            </div>
            <Button onClick={handleConvert}>Convert</Button>
            {error && !error.includes("number for base") && !error.includes("binary number") && !error.includes("Bases must be") && <p className="text-red-500 mt-4" role="alert">{error}</p>}
            
            {steps.length > 0 && (
                <div className="mt-6 space-y-4">
                    <h4 className="text-xl font-semibold">Calculation Walkthrough</h4>
                    {steps.map((step, index) => (
                        <div key={index} className="p-4 bg-slate-100 dark:bg-slate-800/70 rounded-lg border border-slate-200 dark:border-slate-700">
                           <h5 className="font-semibold text-brand-primary-600 dark:text-brand-primary-400 mb-2">{step.title}</h5>
                           <div>{step.details}</div>
                        </div>
                    ))}
                </div>
            )}
            
            {result && (
                 <div className="mt-6 p-4 bg-green-100 dark:bg-green-900/50 rounded-lg border border-green-200 dark:border-green-800">
                    <h4 className="font-semibold text-green-800 dark:text-green-300">Final Result (Base {targetBase}):</h4>
                    <p className="font-mono text-2xl font-bold text-green-700 dark:text-green-200">{result}</p>
                </div>
            )}
        </Card>
    );
};

// Sub-component for Diffularry Method (Full Adder Logic)
const DiffularryMethod: React.FC = () => {
    const [valueA, setValueA] = useState<0 | 1>(0);
    const [valueB, setValueB] = useState<0 | 1>(0);
    const [cin, setCin] = useState<0 | 1>(0);

    const result = useMemo(() => {
        const D = Math.abs(valueA - valueB);
        const P = cin * D;
        const Cout = (valueA * valueB) + P;
        const XOR = D;
        const Sum = Math.abs(XOR - cin);
        
        return { D, P, Cout, XOR, Sum };
    }, [valueA, valueB, cin]);

    const BitToggleButton: React.FC<{value: 0 | 1, onToggle: () => void, label: string}> = ({ value, onToggle, label }) => (
         <div className="flex items-center space-x-4">
            <span className="font-medium text-slate-700 dark:text-slate-300 w-28">{label}: <span className="font-bold text-lg">{value}</span></span>
            <Button onClick={onToggle} variant="outline" size="md">Toggle</Button>
        </div>
    );
    
    return (
        <Card>
            <h3 className="text-lg font-semibold text-brand-primary-500 dark:text-brand-primary-400 mb-3">Specialized Calculation (Binary Full Adder)</h3>
            
            {/* Educational Info Box */}
            <div className="mb-6 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border-l-4 border-purple-500">
                <h4 className="font-semibold text-purple-800 dark:text-purple-300 mb-2 flex items-center gap-2">
                    <span>💡</span> What is this?
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    Simulate a <strong className="text-purple-700 dark:text-purple-400">binary full adder</strong> - the fundamental building block of computer arithmetic. 
                    This shows how computers add binary numbers at the hardware level.
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">
                    <strong>Use case:</strong> Understanding digital logic circuits, ALU design, or verifying your full-adder homework.
                </p>
            </div>
            
            <div className="mb-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg">
                <h4 className="font-semibold text-sm text-slate-600 dark:text-slate-300 mb-2">Syntax</h4>
                <pre className="font-mono text-slate-800 dark:text-slate-200 text-sm">
                    <code>{`// Returns Sum and Cout
D = |A - B|
P = cin × D
Cout = (A × B) + P
XOR = |A - B|
Sum = |XOR - cin|`}</code>
                </pre>
            </div>
            
            <VariableGlossary terms={[
                 { term: 'A, B', definition: 'The two input bits to be added.' },
                 { term: 'cin', definition: 'The carry bit from a less-significant stage (Carry In).' },
                 { term: 'Sum', definition: 'The primary output bit of the addition.' },
                 { term: 'Cout', definition: 'The carry bit generated for the next stage (Carry Out).' },
            ]} />

            <div className="flex flex-col sm:flex-row gap-6 mb-6">
                <BitToggleButton label="Input A" value={valueA} onToggle={() => setValueA(v => v === 0 ? 1 : 0)} />
                <BitToggleButton label="Input B" value={valueB} onToggle={() => setValueB(v => v === 0 ? 1 : 0)} />
                <BitToggleButton label="cin" value={cin} onToggle={() => setCin(c => c === 0 ? 1 : 0)} />
            </div>

            <div className="flex items-center gap-8 mb-6 p-4 bg-green-100 dark:bg-green-900/50 rounded-lg">
                <div>
                    <h4 className="font-semibold text-green-800 dark:text-green-200">Sum:</h4>
                    <p className="font-mono text-3xl font-bold text-green-700 dark:text-green-300">{result.Sum}</p>
                </div>
                 <div>
                    <h4 className="font-semibold text-green-800 dark:text-green-200">Cout:</h4>
                    <p className="font-mono text-3xl font-bold text-green-700 dark:text-green-300">{result.Cout}</p>
                </div>
            </div>
            
            <div className="space-y-2 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg font-mono text-sm">
                <h4 className="font-semibold text-base mb-2">Step-by-step breakdown:</h4>
                <p>Step 1: D = |A - B| = |{valueA} - {valueB}| = <span className="font-bold">{result.D}</span></p>
                <p>Step 2: P = cin × D = {cin} × {result.D} = <span className="font-bold">{result.P}</span></p>
                <p>Step 3: Cout = (A × B) + P = ({valueA} × {valueB}) + {result.P} = <span className="font-bold">{result.Cout}</span></p>
                <hr className="my-2 border-slate-300 dark:border-slate-600"/>
                <p>Step 4: XOR = |A - B| = |{valueA} - {valueB}| = <span className="font-bold">{result.XOR}</span></p>
                <p>Step 5: Sum = |XOR - cin| = |{result.XOR} - {cin}| = <span className="font-bold">{result.Sum}</span></p>
            </div>
        </Card>
    );
};

const GATES = {
    and: "AND",
    or: "OR",
    xor: "XOR",
    nand: "NAND",
    nor: "NOR",
    xnor: "XNOR",
    notA: "NOT A",
    notB: "NOT B",
};
type GateKey = keyof typeof GATES;

// Sub-component for Compulical Logic
const CompulicalLogic: React.FC = () => {
    const [inputA, setInputA] = useState<0 | 1>(1);
    const [inputB, setInputB] = useState<0 | 1>(0);
    const [selectedGate, setSelectedGate] = useState<GateKey>('and');

    const allResults = useMemo(() => {
        const and = inputA * inputB;
        const or = Math.min(1, inputA + inputB);
        const notA = 1 - inputA;
        const notB = 1 - inputB;
        const xor = Math.abs(inputA - inputB);
        const nand = 1 - and;
        const nor = 1 - or;
        const xnor = 1 - xor;
        return { and, or, notA, notB, xor, nand, nor, xnor };
    }, [inputA, inputB]);

    const toggleInputA = () => setInputA(a => a === 0 ? 1 : 0);
    const toggleInputB = () => setInputB(b => b === 0 ? 1 : 0);

    const gateDetails: Record<GateKey, { formula: string, value: number }> = {
        and: { formula: `${inputA} ⋅ ${inputB}`, value: allResults.and },
        or: { formula: `${inputA} + ${inputB}`, value: allResults.or },
        xor: { formula: `|${inputA} - ${inputB}|`, value: allResults.xor },
        nand: { formula: `1 - AND`, value: allResults.nand },
        nor: { formula: `1 - OR`, value: allResults.nor },
        xnor: { formula: `1 - XOR`, value: allResults.xnor },
        notA: { formula: `1 - ${inputA}`, value: allResults.notA },
        notB: { formula: `1 - ${inputB}`, value: allResults.notB },
    };

    const currentGateDetails = gateDetails[selectedGate];
    
    return (
        <Card>
            <h3 className="text-lg font-semibold text-brand-primary-500 dark:text-brand-primary-400 mb-3">Logic Gates</h3>
            
            {/* Educational Info Box */}
            <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border-l-4 border-green-500">
                <h4 className="font-semibold text-green-800 dark:text-green-300 mb-2 flex items-center gap-2">
                    <span>💡</span> What is this?
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    Explore all common <strong className="text-green-700 dark:text-green-400">logic gates</strong> (AND, OR, XOR, NAND, NOR, NOT). 
                    See how each gate transforms inputs to outputs with live examples.
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">
                    <strong>Perfect for:</strong> Digital electronics courses, Boolean algebra practice, and understanding circuit design.
                </p>
            </div>
            
            <div className="mb-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg">
                <h4 className="font-semibold text-sm text-slate-600 dark:text-slate-300 mb-2">Syntax</h4>
                <pre className="font-mono text-slate-800 dark:text-slate-200 text-sm whitespace-pre-wrap">
                    <code>{`// Foundational Gates
AND:  A ⋅ B
OR:   A + B (Boolean)
NOT:  1 - A

// Derived Gates
NAND: (A ⋅ B)' = 1 - AND
NOR:  (A + B)' = 1 - OR
XOR:  A ⊕ B   = |A - B|
XNOR: (A ⊕ B)' = 1 - XOR`}</code>
                </pre>
            </div>
            
            <VariableGlossary terms={[
                 { term: 'A, B', definition: 'The two binary inputs (0 or 1).' },
                 { term: 'AND', definition: 'Outputs 1 only if both inputs are 1.' },
                 { term: 'OR', definition: 'Outputs 1 if at least one input is 1.' },
                 { term: 'NOT', definition: 'Inverts the input bit.' },
                 { term: 'NAND', definition: 'Not AND - outputs 0 only if both inputs are 1.' },
                 { term: 'NOR', definition: 'Not OR - outputs 1 only if both inputs are 0.' },
                 { term: 'XOR', definition: 'Exclusive OR - outputs 1 if inputs are different.' },
                 { term: 'XNOR', definition: 'Exclusive NOR - outputs 1 if inputs are the same.' },
            ]} />

             <div className="flex items-center space-x-8 mb-6">
                <div className="flex items-center space-x-3">
                    <span className="font-bold text-lg">Input A = {inputA}</span>
                    <Button onClick={toggleInputA} size="md" variant="outline">Toggle A</Button>
                </div>
                <div className="flex items-center space-x-3">
                    <span className="font-bold text-lg">Input B = {inputB}</span>
                    <Button onClick={toggleInputB} size="md" variant="outline">Toggle B</Button>
                </div>
            </div>

            <div className="mb-6 max-w-sm">
                <SingleSelectDropdown
                    label="Select a Gate"
                    options={GATES}
                    selectedOption={selectedGate}
                    onChange={(selected) => setSelectedGate(selected as GateKey)}
                />
            </div>

            <h4 className="text-base font-semibold mb-2">Result:</h4>
            {currentGateDetails && (
                 <div className="p-4 bg-slate-100 dark:bg-slate-900/50 rounded-lg font-mono">
                    <div className="flex items-baseline justify-between">
                        <h5 className="text-lg font-bold text-slate-800 dark:text-slate-200">{GATES[selectedGate]}</h5>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Syntax: {currentGateDetails.formula}</p>
                    </div>
                    <div className="mt-2 text-center">
                        <p className="text-5xl font-bold text-brand-primary-500">{currentGateDetails.value}</p>
                    </div>
                </div>
            )}
        </Card>
    );
};

// Main Calculator Component
const Calculator: React.FC = () => {
  const [mode, setMode] = useState<CalculatorMode>('baseConversion');
  
  const TABS: { id: CalculatorMode; label: string; }[] = [
      { id: 'baseConversion', label: 'Base Conversion' },
      { id: 'diffularry', label: 'Specialized Calculation' },
      { id: 'compulical', label: 'Logic Gates' },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Calculator Module</h1>
      <Tabs<CalculatorMode> tabs={TABS} activeTab={mode} onTabClick={setMode} />
      <div key={mode} className="animate-fade-in">
        {mode === 'baseConversion' && <BaseConversion />}
        {mode === 'diffularry' && <DiffularryMethod />}
        {mode === 'compulical' && <CompulicalLogic />}
      </div>
    </div>
  );
};

export default Calculator;