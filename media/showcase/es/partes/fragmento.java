package ejemplo;

public final class Fragmento {
    // tag::principal[]
    public static int sumar(int a, int b) {
        return a + b; // solo este método entra en el documento (tag=principal)
    }
    // end::principal[]

    public static void main(String[] args) {
        System.out.println(sumar(2, 3));
    }
}
