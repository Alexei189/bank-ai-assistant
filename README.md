# Bank AI Assistant

An AI-powered banking assistant built with TypeScript and Node.js.

## Overview

Bank AI Assistant is a portfolio project demonstrating how to build an AI-powered application for banking-related customer support.

The project will progressively implement LLM integration, tool calling, document processing, embeddings, vector search, RAG, agent workflows, evaluation, and security controls.

## Current Features

- TypeScript backend
- Node.js and Express
- LLM API integration
- Chat endpoint
- Request validation
- Error handling

## Tech Stack

- TypeScript
- Node.js
- Express
- OpenAI API
- Zod

## Getting Started

### Requirements

- Node.js LTS
- npm
- LLM API key

### Installation

```bash
npm install
```

Create a `.env` file based on `.env.example` and configure your API credentials.

### Run locally

```bash
npm run dev
```

### Health check

`GET /health`

### Chat API

`POST /api/chat`

Example request:

```json
{
  "message": "How can I open a bank account?"
}
```

## Project Roadmap

- [x] Initial project setup
- [x] LLM API integration
- [x] Basic chat endpoint
- [ ] React chat interface
- [ ] Tool calling
- [ ] PostgreSQL persistence
- [ ] Document ingestion
- [ ] Embeddings and vector search
- [ ] RAG
- [ ] Agent loop
- [ ] Evaluation
- [ ] AI security
- [ ] Docker and CI

## Disclaimer

This is an educational portfolio project. It does not provide official financial advice or access to real banking systems.