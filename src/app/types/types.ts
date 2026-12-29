// app/types.ts 

export interface NumberRoundSelectorProps {
    onSelect: (round: number | null) => void; 
    initialRound: number | null; 
}

export interface ConfirmationDialogProps {
  message: string;
  secondaryMessage?: string;
  onConfirm: () => void;
  onCancel?: () => void;
  showCancelButton?: boolean;
  showButtons?: boolean;
  onBackgroundClick?: () => void; 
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
    message: string | null;
    isWin: boolean;
    onReset: () => void;
    onReturnToMenu: () => void; 
}

export type PropsConfirmationDialog = {
  message: string;
  secondaryMessage?: string;
  onConfirm: () => void;
  onCancel?: () => void;
  showCancelButton?: boolean;
};

export interface PropsButtonGame {
    handleChoice: (choice: Choices) => void;
    disabled: boolean;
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
