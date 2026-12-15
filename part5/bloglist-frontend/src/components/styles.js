import styled from "styled-components"

export const Page = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 0 1em 2em;
  font-family: sans-serif;
`

export const Navigation = styled.nav`
  display: flex;
  align-items: center;
  gap: 1em;
  padding: 1em;
  margin-bottom: 1em;
  background: #1976d2;
  color: white;

  a {
    color: white;
    text-decoration: none;
    text-transform: uppercase;
  }
`

export const Button = styled.button`
  padding: 0.4em 1em;
  border: 1px solid #1976d2;
  border-radius: 4px;
  background: white;
  color: #1976d2;
  cursor: pointer;
  text-transform: uppercase;

  &[type="submit"] {
    background: #1976d2;
    color: white;
  }
`

export const Input = styled.input`
  display: block;
  width: 100%;
  max-width: 400px;
  box-sizing: border-box;
  margin: 0.25em 0 0.75em;
  padding: 0.6em;
  border: 1px solid #bbb;
  border-radius: 4px;
`
