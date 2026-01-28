"""
Model Training Script: Train Naive Bayes and Logistic Regression models
"""

import pandas as pd
import numpy as np
import json
import joblib
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.naive_bayes import MultinomialNB
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score, 
    classification_report, 
    confusion_matrix,
    f1_score
)
from datetime import datetime
import os


class DiseasePredictor:
    """
    Train and evaluate disease prediction models.
    """
    
    def __init__(self, data_path: str):
        """
        Initialize predictor with training data.
        
        Args:
            data_path: Path to training_data.csv
        """
        self.data_path = data_path
        self.models = {}
        self.feature_names = None
        self.disease_names = None
        self.best_model_name = None
        
    def load_data(self):
        """
        Load and prepare training data.
        
        Returns:
            X (features), y (labels)
        """
        print("Loading training data...")
        df = pd.read_csv(self.data_path)
        
        # Separate features and target
        self.feature_names = [col for col in df.columns if col != 'disease']
        X = df[self.feature_names].values
        y = df['disease'].values
        
        self.disease_names = sorted(df['disease'].unique())
        
        print(f"✓ Loaded {len(df)} samples")
        print(f"✓ Features: {len(self.feature_names)}")
        print(f"✓ Diseases: {len(self.disease_names)}")
        print(f"✓ Disease distribution:")
        
        for disease in self.disease_names:
            count = np.sum(y == disease)
            print(f"  - {disease}: {count} samples")
        
        return X, y
    
    def train_naive_bayes(self, X_train, y_train):
        """
        Train Multinomial Naive Bayes model.
        
        Args:
            X_train: Training features
            y_train: Training labels
            
        Returns:
            Trained model
        """
        print("\nTraining Naive Bayes...")
        model = MultinomialNB(alpha=1.0)
        model.fit(X_train, y_train)
        print("✓ Naive Bayes trained")
        return model
    
    def train_logistic_regression(self, X_train, y_train):
        """
        Train Logistic Regression model.
        
        Args:
            X_train: Training features
            y_train: Training labels
            
        Returns:
            Trained model
        """
        print("\nTraining Logistic Regression...")
        model = LogisticRegression(
            max_iter=1000,
            multi_class='multinomial',
            solver='lbfgs',
            random_state=42
        )
        model.fit(X_train, y_train)
        print("✓ Logistic Regression trained")
        return model
    
    def evaluate_model(self, model, X_test, y_test, model_name):
        """
        Evaluate model performance.
        
        Args:
            model: Trained model
            X_test: Test features
            y_test: Test labels
            model_name: Name of the model
        """
        print(f"\n{'='*70}")
        print(f"{model_name} Evaluation")
        print(f"{'='*70}")
        
        # Predictions
        y_pred = model.predict(X_test)
        
        # Accuracy
        accuracy = accuracy_score(y_test, y_pred)
        print(f"\nAccuracy: {accuracy:.4f}")
        
        # F1 Score
        f1 = f1_score(y_test, y_pred, average='weighted')
        print(f"F1 Score (weighted): {f1:.4f}")
        
        # Classification report
        print("\nClassification Report:")
        print(classification_report(y_test, y_pred, zero_division=0))
        
        # Confusion matrix
        print("Confusion Matrix:")
        cm = confusion_matrix(y_test, y_pred, labels=self.disease_names)
        print(cm)
        
        return accuracy, f1
    
    def cross_validate(self, model, X, y, model_name, cv=3):
        """
        Perform cross-validation.
        
        Args:
            model: Model to evaluate
            X: Features
            y: Labels
            model_name: Name of the model
            cv: Number of folds (default 3 for small dataset)
        """
        print(f"\nCross-validation ({cv}-fold) for {model_name}...")
        scores = cross_val_score(model, X, y, cv=cv, scoring='accuracy')
        print(f"Scores: {scores}")
        print(f"Mean Accuracy: {scores.mean():.4f} (+/- {scores.std() * 2:.4f})")
        
    def train_all_models(self, test_size=0.2, random_state=42):
        """
        Train and evaluate all models.
        
        Args:
            test_size: Proportion of test set
            random_state: Random seed for reproducibility
        """
        # Load data
        X, y = self.load_data()
        
        # Split data (no stratify for small dataset)
        print(f"\nSplitting data (test_size={test_size})...")
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, 
            test_size=test_size, 
            random_state=random_state
        )
        print(f"✓ Train samples: {len(X_train)}")
        print(f"✓ Test samples: {len(X_test)}")
        
        # Train models
        nb_model = self.train_naive_bayes(X_train, y_train)
        lr_model = self.train_logistic_regression(X_train, y_train)
        
        self.models['naive_bayes'] = nb_model
        self.models['logistic_regression'] = lr_model
        
        # Evaluate models
        results = {}
        
        nb_acc, nb_f1 = self.evaluate_model(nb_model, X_test, y_test, "Naive Bayes")
        lr_acc, lr_f1 = self.evaluate_model(lr_model, X_test, y_test, "Logistic Regression")
        
        results['naive_bayes'] = {'accuracy': nb_acc, 'f1': nb_f1}
        results['logistic_regression'] = {'accuracy': lr_acc, 'f1': lr_f1}
        
        # Cross-validation
        print(f"\n{'='*70}")
        print("Cross-Validation")
        print(f"{'='*70}")
        self.cross_validate(nb_model, X, y, "Naive Bayes")
        self.cross_validate(lr_model, X, y, "Logistic Regression")
        
        # Determine best model
        self.best_model_name = max(results, key=lambda k: results[k]['accuracy'])
        print(f"\n{'='*70}")
        print(f"Best Model: {self.best_model_name.upper()}")
        print(f"Accuracy: {results[self.best_model_name]['accuracy']:.4f}")
        print(f"{'='*70}")
        
        return results
    
    def save_models(self, output_dir='../models'):
        """
        Save trained models and metadata.
        
        Args:
            output_dir: Directory to save models
        """
        os.makedirs(output_dir, exist_ok=True)
        
        print(f"\nSaving models to {output_dir}...")
        
        # Save each model
        for model_name, model in self.models.items():
            model_path = os.path.join(output_dir, f'{model_name}.pkl')
            joblib.dump(model, model_path)
            print(f"✓ Saved {model_name} to {model_path}")
        
        # Save metadata
        metadata = {
            'feature_names': self.feature_names,
            'disease_names': self.disease_names,
            'num_features': len(self.feature_names),
            'num_diseases': len(self.disease_names),
            'best_model': self.best_model_name,
            'training_date': datetime.now().isoformat(),
            'model_info': {
                'naive_bayes': 'MultinomialNB(alpha=1.0)',
                'logistic_regression': 'LogisticRegression(max_iter=1000, multi_class=multinomial)'
            }
        }
        
        metadata_path = os.path.join(output_dir, 'metadata.json')
        with open(metadata_path, 'w') as f:
            json.dump(metadata, f, indent=2)
        print(f"✓ Saved metadata to {metadata_path}")
        
        print(f"\n✓ All models saved successfully!")


def main():
    """Main training pipeline."""
    print("=" * 70)
    print("Disease Prediction Model Training")
    print("=" * 70)
    
    # Initialize predictor
    predictor = DiseasePredictor('../data/training_data.csv')
    
    # Train and evaluate
    results = predictor.train_all_models(test_size=0.2, random_state=42)
    
    # Save models
    predictor.save_models('../models')
    
    print("\n" + "=" * 70)
    print("Training Complete!")
    print("=" * 70)


if __name__ == "__main__":
    main()
