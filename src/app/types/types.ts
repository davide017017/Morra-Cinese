import type React from 'react';

export interface NumberRoundSelectorProps {
    value: number | null;
    onSelect: (round: number | null) => void;
}

export interface ModalProps {
    labelledBy: string;
    onClose: () => void;
    className: string;
    children: React.ReactNode;
}

export interface ConfirmationDialogProps {
    message: string;
    secondaryMessage: string;
    onConfirm: () => void;
    onCancel: () => void;
}

export interface PropsResultRound {
    playerChoice: Choices | null;
    computerChoice: Choices | null;
    roundResult: RoundResult | null;
}

export interface PropsResultGame {
    playerScore: number;
    computerScore: number;
    pareggi: number;
    selectedIcon: IconData;
    userName: string;
    numRound: number | null; 
}

export interface PropsInputUserName {
    value: string;
    showError: boolean;
    onNameChange: (name: string) => void;
}

export interface PropsIconSelector {
  icons: IconData[];
  selectedIcon: IconData;
  onIconSelect: (icon: IconData) => void;
}

export interface PropsGameStats {
    vittorie: number;
    pareggi: number;
    sconfitte: number;
}

export interface PropsEndGameMessage {
    message: string;
    isWin: boolean;
    onReset: () => void;
    onReturnToMenu: () => void;
    onClose: () => void;
}

export interface PropsButtonGame {
    handleChoice: (choice: Choices) => void;
    disabled: boolean;
    firstButtonRef: React.Ref<HTMLButtonElement>;
}

export interface SavedMatch {
    userName: string;
    iconId: string;
    playerScore: number;
    computerScore: number;
    pareggi: number;
    timestamp: number;
}

export interface ImageData {
    src: string;
    alt: string;
    id: string; 
}

export type Choices = 'carta' | 'pietra' | 'forbici';
export type RoundResult = 'Hai vinto!' | 'Hai perso!' | 'Pareggio!';

export interface IconData {
  src: string;
  alt: string;
  id: string;
}
